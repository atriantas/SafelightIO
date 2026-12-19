// The dongle's USB CDC port (TinyUSB): vendor 303a, product 8452 — "DarkroomMeter -
// Dongle", allocated by Espressif (espressif/usb-pids). Set by
// `CONFIG_TINYUSB_DESC_CUSTOM_PID`.
//
// LEGACY_PIDS are what bench units built before the allocation enumerate as: the
// self-chosen 0x5346 and Espressif's default 0x4001. The page still offers them,
// because the update that moves a unit to 0x8452 is delivered over this port and
// nothing else can reach it. No customer unit ever carried either.
const VID = 0x303a, PID = 0x8452, LEGACY_PIDS = [0x5346, 0x4001];

function isDonglePort(info) {
  return info.usbVendorId === VID &&
    (info.usbProductId === PID || LEGACY_PIDS.includes(info.usbProductId));
}
const INFO_TIMEOUT = 4000;
const CHUNK = 1024;

// The .sfw layout. The 192-byte header is the device's authority for how long
// the body is, so the page reads the lengths from it rather than from the
// manifest: if the two ever disagree, the device is the one that decides.
const HEADER_LEN = 192;
const HEADER_BOARD_AT = 8;      // 8 bytes, NUL-padded
const HEADER_LAYOUT_AT = 16;    // 8 bytes, NUL-padded
const HEADER_VERSION_AT = 24;   // 16 bytes, NUL-padded
const HEADER_APP_LEN_AT = 40;   // uint32, little-endian
const HEADER_APP_SHA_AT = 44;   // 32 bytes
const HEADER_FS_LEN_AT = 76;    // uint32, little-endian
const HEADER_FS_SHA_AT = 80;    // 32 bytes

const statusEl = document.getElementById("status");
const metaEl = document.getElementById("meta");
const deviceEl = document.getElementById("device");
const bar = document.getElementById("bar");
const versionEl = document.getElementById("version");
const connectBtn = document.getElementById("connect");
const updateBtn = document.getElementById("update");
const wifiBtn = document.getElementById("wifiReset");
const wifiOnBtn = document.getElementById("wifiOn");
const wifiOffBtn = document.getElementById("wifiOff");
const wifiStatusEl = document.getElementById("wifiStatus");
let installing = false;
let wifiBusy = false;

let port = null, reader = null, writer = null;
// What the dongle's OTA INFO said: the layout it runs, so a package for another
// flash layout is refused here, before anything is sent (plan U5).
let deviceInfo = null;
let releases = null, release = null, sfw = null;
let lineBuffer = "";
// Lines arrive in bursts: the dongle prints `OTA READY` and then `DATA`
// microseconds apart, and one browser read can carry both. They are queued, not
// handed to a single waiting call — a line that arrives with no waiter must not
// be dropped, because losing one desynchronises the whole exchange.
const lineQueue = [];
let lineWaiter = null;
// The digests of the exact bytes this page transmitted, so the dongle's own
// digest can be compared against them if it ever disagrees.
let sentAppSha = null, sentFsSha = null;

function say(text, cls) {
  statusEl.textContent = text;
  statusEl.className = "status" + (cls ? " " + cls : "");
}

// Turn the dongle's terse protocol error into something a customer can act on.
function describeErr(text) {
  // A hash mismatch carries the digest the dongle computed. Comparing it with
  // our own hash of the bytes we sent decides between a bad package and a bad
  // cable, which are otherwise the same message.
  const got = /got=([0-9a-f]{64})/.exec(text);
  if (got) {
    const isFs = text.startsWith("OTA ERR fs");
    const mine = isFs ? sentFsSha : sentAppSha;
    const what = isFs ? "web-UI image" : "firmware image";
    if (mine && got[1] === mine) {
      return "this browser and the dongle hashed the exact same " + what
        + ", but the package's own header says a third value — the package is "
        + "internally inconsistent. Rebuild it with tools/release.py.";
    }
    if (mine) {
      return "the " + what + " reached the dongle changed: this page sent "
        + mine.slice(0, 16) + "… and the dongle received " + got[1].slice(0, 16)
        + "… . The bytes were altered on the way — try another cable or USB port.";
    }
    return "the dongle hashed the " + what + " as " + got[1]
      + ", and this browser could not compute a value to compare (it needs "
      + "https or localhost).";
  }
  if (text === "OTA ERR verifying") {
    return "the dongle is still checking the firmware it just booted — wait a few seconds and click Install again";
  }
  // The dongle may print a detail line first (`OTA ERR sig st=… keys=…`), and the
  // page stops at the first OTA ERR it sees, so match on the word, not the line.
  if (text.startsWith("OTA ERR sig")) {
    return "the package is not signed with a key this dongle accepts. Nothing was changed";
  }
  if (text === "OTA ERR board") {
    return "this package is for a different dongle or a different flash layout. Nothing was changed";
  }
  if (text === "OTA ERR magic") {
    return "this is not an update package for this dongle (or an old, unencrypted one). "
      + "Nothing was changed";
  }
  // Since packages are encrypted (format 2), a package made for other dongles
  // decrypts to bytes that are not a firmware image: the first chunk is refused
  // (`write`), or the finished image is (`end`, which is also the answer to a
  // firmware this dongle's Secure Boot does not accept).
  if (text === "OTA ERR write" || text === "OTA ERR end") {
    return "the dongle refused the firmware inside this package — it was made for other "
      + "dongles or is not signed for this one. Nothing was changed; it keeps its current firmware";
  }
  if (text === "OTA ERR key" || text === "OTA ERR decrypt") {
    return "the dongle could not decrypt this package. Nothing was changed";
  }
  if (text === "OTA ERR fs align") {
    return "the package's filesystem image is not a whole number of sectors";
  }
  if (text === "OTA ERR size") {
    return "the package's image is larger than the dongle's update slot";
  }
  if (text === "OTA ERR noota") {
    return "this dongle runs a bench build without updates over USB (4 MB, one slot) — it is flashed with idf.py instead";
  }
  if (text === "OTA ERR busy") {
    return "the dongle is already in the middle of an update";
  }
  // The web-UI phase is the one failure that costs something even though the
  // app is untouched: the dongle erases the UI partition before it can check
  // what it received, so a failed check leaves the dongle's own page missing
  // until the update is repeated. Say so, and say that repeating it works.
  if (text.startsWith("OTA ERR fs")) {
    return "the dongle did not accept the web-UI image (" + text + "). "
      + "The firmware it runs is unchanged, but its own web page may be missing "
      + "until this update succeeds.";
  }
  return text;
}

function deliverLine(line) {
  if (lineWaiter) {
    const waiter = lineWaiter;
    lineWaiter = null;
    clearTimeout(waiter.timer);
    waiter.resolve(line);
  } else {
    lineQueue.push(line);
  }
}

function nextLine(timeoutMs) {
  if (lineQueue.length > 0) {
    return Promise.resolve(lineQueue.shift());
  }
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      if (lineWaiter !== null) lineWaiter = null;
      reject(new Error("timeout"));
    }, timeoutMs);
    lineWaiter = { resolve, timer };
  });
}

// Wait for a line that satisfies `match`, tolerating quiet spells instead of
// failing on the first one — the dongle can be silent for seconds while it erases
// a slot. An `OTA ERR` line ends the wait immediately.
async function waitFor(match, timeoutMs, quietMs = 10000) {
  const end = Date.now() + timeoutMs;
  while (Date.now() < end) {
    let line;
    try {
      line = await nextLine(Math.min(quietMs, Math.max(1, end - Date.now())));
    } catch {
      continue;
    }
    say("Dongle: " + line);
    if (match(line)) return line;
    if (line.startsWith("OTA ERR")) throw new Error(describeErr(line));
  }
  return "";
}

async function pump() {
  const decoder = new TextDecoder();
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    lineBuffer += decoder.decode(value, { stream: true });
    let idx;
    while ((idx = lineBuffer.indexOf("\n")) >= 0) {
      const line = lineBuffer.slice(0, idx).replace(/\r$/, "");
      lineBuffer = lineBuffer.slice(idx + 1);
      deliverLine(line);
    }
  }
}

async function openPort() {
  if (port) return;
  try {
    const ports = await navigator.serial.getPorts();
    const allowed = ports.find((p) => isDonglePort(p.getInfo()));
    port = allowed ?? await navigator.serial.requestPort({
      filters: [PID, ...LEGACY_PIDS].map((pid) => ({ usbVendorId: VID, usbProductId: pid })),
    });
    await port.open({ baudRate: 115200 });
    reader = port.readable.getReader();
    writer = port.writable.getWriter();
    pump();
  } catch (err) {
    // A port that failed to open must not stay assigned: the next click retries.
    port = null;
    reader = writer = null;
    throw err;
  }
}

async function closePort() {
  try { if (reader) { await reader.cancel(); reader.releaseLock(); } } catch {}
  try { if (writer) { writer.releaseLock(); } } catch {}
  try { if (port) await port.close(); } catch {}
  reader = writer = port = null;
  lineBuffer = "";
  lineQueue.length = 0;
  lineWaiter = null;
}

async function sendLine(line) {
  await writer.write(new TextEncoder().encode(line + "\n"));
}

// The dongle prints its READY banner when the port opens (DTR), so the first line
// is not necessarily the answer: wait for the OTA INFO line itself (plan U1).
async function readInfo() {
  await sendLine("OTA INFO");
  const line = await waitFor((l) => l.startsWith("OTA INFO"), INFO_TIMEOUT, INFO_TIMEOUT);
  if (!line) throw new Error("the dongle did not answer OTA INFO — is it the Darkroom Meter dongle?");
  const m = line.match(/layout=(\S+) part=(\S+) ver=(\S+)/);
  deviceInfo = m ? { layout: m[1], part: m[2], version: m[3] } : null;
  return line;
}

function headerText(bytes, at, len) {
  const raw = bytes.subarray(at, at + len);
  const end = raw.indexOf(0);
  return new TextDecoder().decode(end >= 0 ? raw.subarray(0, end) : raw);
}

async function connect() {
  connectBtn.disabled = true;
  try {
    await openPort();
    const info = await readInfo();
    // OTA INFO layout=<layout> part=<slot> ver=<version> state=<state>
    const m = info.match(/part=(\S+) ver=(\S+)/);
    deviceEl.textContent = m
      ? `Device: version ${m[2]} — running from ${m[1]}`
      : "Device: " + info;
    say("Connected. " + info, "ok");
    updateBtn.disabled = false;
    await refreshWifi();
  } catch (err) {
    say("Could not connect: " + err.message, "err");
    await closePort();
    connectBtn.disabled = false;
    return;
  }
  try {
    await loadReleases();
    await loadRelease(versionEl.value || undefined);
    say("Package ready: version " + release.version + " — click Install update.", "ok");
  } catch (err) {
    const hint = location.protocol === "file:"
      ? "open this page over http (a local web server or the site), not as a file"
      : "check that releases.json and the .sfw sit beside the page";
    say("Connected, but the update package could not be loaded: " + err.message
        + " — " + hint, "err");
  }
}

function baseUrl() { return new URL(".", location.href); }

async function fetchReleases() {
  // no-store: a cached list or package from an earlier release must never be
  // what gets installed (plan U6).
  const list = await fetch(new URL("releases.json", baseUrl()), { cache: "no-store" }).then((r) => {
    if (!r.ok) throw new Error("no releases.json");
    return r.json();
  });
  if (!Array.isArray(list) || list.length === 0) {
    throw new Error("releases.json lists no versions");
  }
  releases = list;
  return list;
}

async function loadReleases() {
  const list = await fetchReleases();
  versionEl.innerHTML = "";
  for (const entry of list) {
    const opt = document.createElement("option");
    opt.value = entry.version;
    opt.textContent = entry.version;
    versionEl.appendChild(opt);
  }
  versionEl.disabled = false;
  return list;
}

async function loadRelease(version) {
  const list = releases ?? await fetchReleases();
  const wanted = version || versionEl.value || undefined;
  const manifest = list.find((e) => e.version === wanted) || list[0];
  if (versionEl.options.length && versionEl.value !== manifest.version) {
    versionEl.value = manifest.version;
  }
  release = manifest;
  sfw = new Uint8Array(await fetch(new URL(manifest.sfw, baseUrl()), { cache: "no-store" }).then((r) => {
    if (!r.ok) throw new Error("no " + manifest.sfw);
    return r.arrayBuffer();
  }));
  if (sfw.length < HEADER_LEN) {
    throw new Error(manifest.sfw + " is too small to be a package");
  }
  const hdr = parseHeader(sfw);
  metaEl.textContent = `Package ${release.sfw} — version ${release.version}, `
    + `${hdr.app} bytes of app and ${hdr.fs} bytes of web UI`;
}

function parseHeader(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const at = (o) => new Uint8Array(bytes.buffer, bytes.byteOffset + o, 32);
  return {
    app: view.getUint32(HEADER_APP_LEN_AT, true),
    fs: view.getUint32(HEADER_FS_LEN_AT, true),
    appSha: at(HEADER_APP_SHA_AT),
    fsSha: at(HEADER_FS_SHA_AT),
  };
}

function hex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

async function sha256Hex(bytes) {
  // crypto.subtle needs a secure context; on file:// there is none, and the
  // device's own signature check still covers the package in that case.
  if (!globalThis.crypto || !crypto.subtle) return null;
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return hex(new Uint8Array(digest));
}

// The pieces to write, chosen to line up exactly with what the dongle reads.
//
// The dongle consumes the body with fixed 1024-byte reads, so its final app read
// is the short tail (app_len mod 1024) and its first UI read starts at the UI
// payload's own offset 0. A naive flat 1024-byte walk of the whole body instead
// lets one write straddle that boundary, leaving part of it buffered in the USB
// FIFO for the whole duration of the UI-partition erase. Writing the two
// payloads separately means every write is a whole number of dongle reads and
// nothing is ever parked at the boundary.
function chunkPlan(appLen, fsLen) {
  const pieces = [];
  for (let off = 0; off < appLen; off += CHUNK) {
    pieces.push([off, Math.min(CHUNK, appLen - off)]);
  }
  for (let off = 0; off < fsLen; off += CHUNK) {
    pieces.push([appLen + off, Math.min(CHUNK, fsLen - off)]);
  }
  return pieces;
}

async function install() {
  updateBtn.disabled = true;
  // Visible to the catch below: whether the dongle can already have erased its
  // UI partition, which is true from the moment the app image has been sent in
  // full and the package carries a UI image.
  let fsLen = 0;
  let uiPhaseStarted = false;
  sentAppSha = sentFsSha = null;
  try {
    if (!port || !release || !sfw) throw new Error("not ready");
    bar.hidden = false;
    bar.value = 0;
    say("Checking the package…");

    const hdr = parseHeader(sfw);
    const appLen = hdr.app;
    fsLen = hdr.fs;
    if (appLen === 0) throw new Error("the package header says the app image is empty");
    if (HEADER_LEN + appLen + fsLen > sfw.length) {
      throw new Error("the package is truncated: its header promises "
        + (HEADER_LEN + appLen + fsLen) + " bytes but the file holds " + sfw.length);
    }
    const pkgBoard = headerText(sfw, HEADER_BOARD_AT, 8);
    const pkgLayout = headerText(sfw, HEADER_LAYOUT_AT, 8);
    if (deviceInfo && deviceInfo.layout !== pkgLayout) {
      throw new Error("this package is for the " + pkgLayout + " flash layout and the dongle runs "
        + deviceInfo.layout + " — choose a package built for it. Nothing was sent.");
    }
    if (pkgBoard !== "s3-zero") {
      throw new Error("this package is for another board (" + pkgBoard + "). Nothing was sent.");
    }
    if (release.app_len && release.app_len !== appLen) {
      throw new Error("releases.json and the package header disagree about the app size ("
        + release.app_len + " vs " + appLen + ")");
    }
    if (release.sfw_sha256) {
      const got = await sha256Hex(sfw);
      if (got === null) {
        say("Package hash not checked — open this page over https or localhost to enable it.");
      } else if (got !== release.sfw_sha256) {
        throw new Error("the package does not match the hash published in releases.json. "
          + "Reload with ⌘⇧R; nothing was sent to the dongle.");
      }
    }
    // Connect must not be clickable now: it would close the port mid-update.
    connectBtn.disabled = true;
    updateBtn.disabled = true;

    // Build the exact bytes we will transmit and check them against the hashes
    // in the header we will transmit with them. This runs before `OTA BEGIN` on
    // purpose: the dongle erases its target slot on BEGIN, and a package that is
    // damaged in the browser cache should be refused while nothing is at stake.
    // It also splits "the package is wrong" from "the transfer lost bytes",
    // which are otherwise identical from the dongle's `OTA ERR app sha` /
    // `OTA ERR fs sha` alone.
    const app = sfw.slice(HEADER_LEN, HEADER_LEN + appLen);
    const fs = sfw.slice(HEADER_LEN + appLen, HEADER_LEN + appLen + fsLen);
    const total = appLen + fsLen;
    const body = new Uint8Array(total);
    body.set(app, 0);
    body.set(fs, appLen);

    const canHash = Boolean(globalThis.crypto && crypto.subtle);
    if (canHash) {
      const appGot = await sha256Hex(body.subarray(0, appLen));
      sentAppSha = appGot;
      if (appGot !== hex(hdr.appSha)) {        throw new Error("this package does not match its own header (app image). "
          + "The file is damaged on disk or in the browser cache — reload with ⌘⇧R "
          + "and try again. Nothing was sent to the dongle.");
      }
      if (fsLen > 0) {
        const fsGot = await sha256Hex(body.subarray(appLen, total));
        sentFsSha = fsGot;
        if (fsGot !== hex(hdr.fsSha)) {
          throw new Error("this package does not match its own header (web-UI image). "
            + "The file is damaged on disk or in the browser cache — reload with ⌘⇧R "
            + "and try again. Nothing was sent to the dongle.");
        }
      }
    } else {
      say("Browser cannot verify the package (needs https or localhost); "
        + "the dongle will check it instead.");
    }

    lineQueue.length = 0;   // anything still queued predates this header
    say("Sending header…");
    await sendLine("OTA BEGIN " + hex(sfw.slice(0, HEADER_LEN)));
    // esp_ota_begin erases the whole target slot before this line is printed.
    const ready = await waitFor((line) => line.startsWith("OTA READY"), 60000);
    if (!ready) throw new Error("the dongle never answered OTA BEGIN");

    // The body task announces DATA before it reads; waiting for it is what makes
    // the first chunk safe. It can arrive in the same read as OTA READY, which is
    // exactly why lines are queued rather than handed to one waiter.
    const data = await waitFor((line) => line.startsWith("DATA"), 30000);
    if (!data) throw new Error("the dongle never asked for the body");
    lineQueue.length = 0;   // nothing further is expected until we send

    await new Promise((r) => setTimeout(r, 250));  // let the app arm its CDC read
    const plan = chunkPlan(appLen, fsLen);
    for (const [start, len] of plan) {
      if (start + len >= appLen) uiPhaseStarted = true;
      await writer.write(body.subarray(start, start + len));
      const ack = await nextLine(40000);
      // Exactly "+" (plan U2): any other line is the dongle giving up mid-body,
      // and its own words say why.
      if (ack !== "+") {
        throw new Error(ack.startsWith("OTA ERR") ? describeErr(ack)
          : "the dongle did not acknowledge the data at byte " + start + " (" + ack + ")");
      }
      const done = start + len;
      bar.value = Math.min(100, Math.round((done / total) * 100));
      if (done % (CHUNK * 32) < CHUNK) say(`Writing… ${bar.value}%`);
    }

    say("Verifying and restarting…");
    bar.value = 100;
    // The dongle hashes the app, erases and writes the UI, hashes that, then
    // switches and restarts; a stray "+" from the last chunk may still arrive.
    const done = await waitFor((line) => line.startsWith("OTA OK"), 120000, 20000);
    if (!done) throw new Error("no OTA OK from the dongle; the update did not finish");

    const installed = headerText(sfw, HEADER_VERSION_AT, 16);
    await closePort();
    say("Update installed. Waiting for the dongle to restart…");
    const confirmed = await reconnectAndConfirm();
    if (confirmed && confirmed.version === installed) {
      deviceEl.textContent = `Device: version ${confirmed.version} — running from ${confirmed.part}`;
      say("Update installed and confirmed: the dongle now runs version " + installed + ".", "ok");
    } else if (confirmed) {
      say("The dongle restarted with version " + confirmed.version + ", not " + installed
        + ". It may have rolled back; run the update again.", "err");
    } else {
      say("Update installed. The dongle has not come back on this port yet — unplug it, plug it in "
        + "again and click Connect to confirm the version.", "ok");
    }
    connectBtn.disabled = false;
    updateBtn.disabled = true;
  } catch (err) {
    // Once the app has been sent in full the dongle may already have erased its
    // UI partition, so "nothing changed" would be a lie in that case.
    const uiAtRisk = uiPhaseStarted && fsLen > 0;
    say("Update failed: " + err.message
      + (uiAtRisk
        ? " — run the update again to restore the dongle's web page."
        : " — the dongle still runs the firmware it had."), "err");
    await closePort();
    connectBtn.disabled = false;
    updateBtn.disabled = true;
  }
}

// After OTA OK the dongle restarts and its USB port goes away and comes back.
// Wait for it, reopen it and read OTA INFO, so the page can say which version is
// now running instead of asking the owner to check (plan U4). Opening the port
// cannot disturb the new image's probation; only a reset could.
async function reconnectAndConfirm() {
  const deadline = Date.now() + 60000;
  await new Promise((r) => setTimeout(r, 4000));
  while (Date.now() < deadline) {
    try {
      const ports = await navigator.serial.getPorts();
      const again = ports.find((p) => isDonglePort(p.getInfo()));
      if (again) {
        port = again;
        await port.open({ baudRate: 115200 });
        reader = port.readable.getReader();
        writer = port.writable.getWriter();
        pump();
        await readInfo();
        const info = deviceInfo;
        await closePort();
        return info;
      }
    } catch {
      await closePort();
    }
    await new Promise((r) => setTimeout(r, 2000));
  }
  return null;
}

versionEl.addEventListener("change", async () => {
  try {
    await loadRelease(versionEl.value);
    say("Package ready: version " + release.version + " — click Install update.", "ok");
  } catch (err) {
    say("Could not load that version: " + err.message, "err");
  }
});
// The dongle's Wi-Fi over USB. WIFI GET names the network and the radio's state,
// WIFI ON/OFF switch it, and WIFI RESET is the way back from a forgotten password
// for an owner with a computer. All of them reach the dongle over the cable even
// when its radio is off. Settings and calibrations are not part of any of them.
function setWifiButtons() {
  const off = installing || wifiBusy;
  wifiBtn.disabled = off;
  wifiOnBtn.disabled = off;
  wifiOffBtn.disabled = off;
}

function parseWifiLine(line) {
  if (!line.startsWith("WIFI OK")) return null;
  const ssid = /ssid="([^"]*)"/.exec(line);
  const power = /wifi=(on|off)/.exec(line);
  return { ssid: ssid ? ssid[1] : "", on: power ? power[1] === "on" : true };
}

function showWifiState(state) {
  if (!state) return;
  wifiStatusEl.textContent = "Wi-Fi is " + (state.on ? "on" : "off") +
    (state.on ? " \u2014 network \u201C" + state.ssid + "\u201D." : ".");
}

async function wifiExchange(line) {
  if (!port) await openPort();
  lineQueue.length = 0;   // a stale answer must not be read as this command's
  await sendLine(line);
  return waitFor((l) => l.startsWith("WIFI "), 8000, 8000);
}

async function refreshWifi() {
  if (!port) return null;
  const savedText = statusEl.textContent;
  const savedClass = statusEl.className;
  try {
    const line = await wifiExchange("WIFI GET rid=1");
    const state = parseWifiLine(line);
    if (state) showWifiState(state);
    else wifiStatusEl.textContent = "Wi-Fi state not read: " + (line || "no answer from the dongle");
    return state;
  } catch {
    return null;
  } finally {
    statusEl.textContent = savedText;
    statusEl.className = savedClass;
  }
}

async function wifiCommand(line, onDone) {
  if (installing || wifiBusy) return;
  wifiBusy = true;
  setWifiButtons();
  try {
    const answer = await wifiExchange(line);
    const state = parseWifiLine(answer);
    if (state) {
      showWifiState(state);
      say(onDone(state), "ok");
    } else if (answer) {
      say("The dongle refused: " + answer, "err");
    } else {
      say("The dongle did not answer. Update its firmware first, then try again.", "err");
    }
  } catch (err) {
    say("Could not change the Wi-Fi: " + err.message, "err");
  }
  wifiBusy = false;
  setWifiButtons();
}

function setWifiPower(on) {
  return wifiCommand(on ? "WIFI ON rid=1" : "WIFI OFF rid=1", function (state) {
    return on
      ? "Wi-Fi is on. The dongle is broadcasting \u201C" + state.ssid + "\u201D."
      : "Wi-Fi is off. The phone's web page is unreachable; this page can turn it back on over the USB cable.";
  });
}

function resetWifi() {
  return wifiCommand("WIFI RESET rid=1", function () {
    return "Done. The dongle now broadcasts \u201CDarkroomMeter\u201D with the password " +
      "\u201Cdarkroommeter\u201D \u2014 join it from your phone.";
  });
}

connectBtn.addEventListener("click", connect);
updateBtn.addEventListener("click", async () => {
  installing = true;
  setWifiButtons();
  try {
    await install();
  } finally {
    installing = false;
    setWifiButtons();
  }
});
wifiBtn.addEventListener("click", resetWifi);
wifiOnBtn.addEventListener("click", () => setWifiPower(true));
wifiOffBtn.addEventListener("click", () => setWifiPower(false));
if (!navigator.serial) {
  say("This browser cannot update the dongle. Use Chrome or Edge on this computer.", "err");
  connectBtn.disabled = true;
  setWifiButtons();
  wifiBtn.disabled = wifiOnBtn.disabled = wifiOffBtn.disabled = true;
}
