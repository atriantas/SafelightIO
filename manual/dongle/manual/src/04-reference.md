# 13. Messages and troubleshooting

## 13.1 The top bar

| What you see | What it means | What to do |
|---|---|---|
| **No meter** | App: no dongle, or Android has not granted access. Page: the phone is not on the dongle's Wi-Fi | App: check the cable and USB permission. Page: join the dongle's Wi-Fi and tap the link chip |
| **Linking** | The port is open; the screen is waiting for `HELLO` | Wait a moment; then **Setup → Connection & Wi-Fi → Reconnect** (app) or tap the link chip (page) |
| **Ready · fw …** | The dongle answered | Normal |
| **In use by app** | Page only: the Android app holds the USB link | Close the app or unplug USB, then tap the link chip |
| **No reply** / a short error | The link opened but the dongle did not answer | Unplug, replug, reconnect |
| **Firmware too old** | The dongle cannot list papers | Update the firmware (chapter 14) |
| **Wi-Fi is off** | Shown on the Wi-Fi card; the radio is off | Turn it on from the Android app over USB or the update page |

## 13.2 The common refusals

The app quotes the dongle's own sentence. The words are the firmware's, not a
summary.

| Sentence | Meaning | Route |
|---|---|---|
| **select paper** | No paper is in force | Tap the selection bar and choose a paper |
| **calibrate** | The paper has no calibration | Calibrate the paper (chapter 10) |
| **no paper** | The dongle has no paper selected | Choose a paper |
| **no_data** | The paper and brand have no table row for that grade | Choose another grade or brand |
| **bad_arg** | A token the firmware does not accept | Check the value; use the in-app control |
| **measure the highlight and the shadow first** | Contrast/Split needs both readings | Measure both tiles |
| **select a measured cell** | Set V Zone has no valid selected cell | Tap a measured cell |
| **scan already running** | A proof scan is in progress | Wait or Stop |
| **zone must be I..IX** | Zones 0 and X have no single printing time | Choose a zone from I to IX |
| **not restored** | The dongle refused a settings block before applying it | Nothing changed; check the sentence under the box |
| **reply too large** (page only) | The answer does not fit the page's HTTP buffer | Use a smaller proof grid (25 × 25 or less), or the Android app for larger grids |

The **Help & messages** page in the app explains the current sentence and the
route to the fix.

## 13.3 Troubleshooting

### The app never leaves No meter

- Use a data cable, not a charge-only cable.
- Accept the Android USB permission.
- Close any other app that holds the USB port.
- Try another USB-C port or OTG adapter.
- Open **Setup → Connection & Wi-Fi → Reconnect**.

### The page says No meter or In use by app

- **No meter:** the phone is not on the dongle's Wi-Fi, or the network name was
  changed. Join the network (default **DarkroomMeter**, password **darkroommeter**)
  and tap the link chip at the top.
- **In use by app:** the Android app holds the USB link. Close the app or unplug
  the USB cable; then tap the link chip.
- If the **Wi-Fi network** card says **Wi-Fi is off**, turn the radio back on
  from the Android app over USB or from the update page on a computer. The page
  itself cannot turn it back on, because it is served over that Wi-Fi.

### The top bar says Ready but there is no paper

- The dongle may have no paper selected; open **Paper & filter**.
- The catalogue read may still be in flight; wait a moment.
- Use **Setup → Connection & Wi-Fi** to see the firmware and the catalogue state.

### The times are consistently wrong

- Check the sensor calibration: dark and enlarger light.
- Check the paper calibration pair — made and metered in white light, with no
  filter and a colour head at zero.
- Check that the calibration and the print use the same enlarger, bulb and light
  source: one constant is valid for one light source.
- Check that the paper in force is the paper on the easel.
- Check the filter brand and grade; a wrong brand gives a wrong factor.

### Contrast or Split says one spot is missing

- The hint under the tile names the missing spot.
- Meter it; the answer appears when both readings exist.
- A 0.00 lux reading is a real reading, not a missing one.

### The proof grid is empty

- The paper must be selected and the dongle ready.
- Start scan or measure the next cell; the canvas fills as readings arrive.
- If the scan stops early, the remaining cells stay empty; that is a valid
  partial proof.

### A firmware update fails

- On the ESP32-S3 dongle, the dongle keeps booting the image it already had;
  plug it in again and run the update again. Do not pull the cable until it
  restarts. Chapter 14 has the page's replies and the recovery path.
- On the earlier RP2350 dongle, do not unplug until the `RP2350` drive
  disappears; if the update is interrupted, try the 1200-baud touch again. See
  14.7.

---

# 14. Firmware updates

## 14.1 Check your version

The top bar shows **Ready · fw 1.1.0** (or your version). **Setup → Connection & Wi-Fi** shows
the firmware, protocol, board, serial number and per-unit key state. Write the
version down before an update.

The update method depends on the board:

- **ESP32-S3 Zero** (the current board, 8 MB flash): update over USB from the
  **update page** in Chrome or Edge — 14.2 to 14.6.
- **RP2350 dongle** (earlier boards, firmware 0.11): the 1200-baud touch and a
  UF2 file on an **RP2350** drive — 14.7.

## 14.2 The update page

The dongle updates itself over its USB cable. No buttons, no Wi-Fi and no
flashing tool on the customer's machine are needed. The update page is a small
web page that talks to the dongle over Web Serial; use **Chrome or Edge** on a
computer (Safari cannot do Web Serial).

An update package carries two payloads: the firmware and the dongle's own web
page. Each is **encrypted** and **signed**; a dongle accepts only a package
signed for its key set and built for its board and flash layout. It writes the
inactive slot, verifies both payloads, and only then points the bootloader at
the new slot. A pulled cable or a failed write leaves the dongle booting the
firmware it already had.

![Firmware update: the page, the USB cable and the two verified payloads](manual/figures/fig-firmware-update.svg)

## 14.3 Update an ESP32-S3 dongle

1. Save a **Settings** file if you want a copy of the dongle's persistent
   settings (Data Manager). The update keeps the paper catalogue and
   calibrations, but a backup is cheap.
2. Plug the dongle into the computer with a USB data cable.
3. Open the update page in Chrome or Edge. The page must be served from a
   secure context — `https`, `localhost` or `127.0.0.1`. A browser cannot check
   the package over a plain `http://` LAN address, and the page says so.
4. Click **Connect to dongle**. The page finds the dongle's port and shows the
   current `OTA INFO`: firmware, slot, state and key set.
5. Click **Install update**. Before sending anything, the page checks the
   package against `releases.json` and against the hashes in the package's own
   header; a damaged file or a stale browser cache is refused while nothing is
   at stake.
6. Wait while the bar fills. The dongle writes the inactive slot and the web
   page image, verifies both, switches and restarts.
7. Unplug and replug the dongle; **Connect to dongle** again shows the new
   version.

Do not pull the cable or reset the dongle in the first seconds after it
restarts: a freshly installed image is on probation until the core loop adopts
it (a few seconds with every transport up). A reset inside that window makes the
bootloader return to the previous version.

## 14.4 The dongle's Wi-Fi from the update page

The same page turns the dongle's Wi-Fi on and off over the cable (**Turn Wi-Fi
on** / **Turn Wi-Fi off**) and shows whether the radio is on. **Reset the Wi-Fi
to the default** sends `WIFI RESET` over the cable: the network becomes
**DarkroomMeter**, the password **darkroommeter**, and the radio turns back on.
Settings and calibrations are not touched.

- While Wi-Fi is off, the dongle's web page cannot be reached; the meter keeps
  working over USB and the page can turn the radio back on.
- The Android app's **Setup → Connection & Wi-Fi → Wi-Fi network** card has the same controls
  and also lets you rename the network and change the password (chapter 7.2).

## 14.5 What the dongle says about an update

| Reply | Meaning |
|---|---|
| `OTA INFO layout=… part=… ver=… state=… keys=dev\|ship` | What is running, from which slot, and with which key set (`dev` = the bench key set, never a shipped unit) |
| `OTA READY app=… fs=… part=…` | Header accepted, slot erased, body may be sent |
| `DATA` | The body reader is armed; the first chunk may be sent |
| `+` | One chunk written |
| `OTA OK` | Both payloads verified, boot switched, restarting |
| `OTA ERR magic` | Not a `.sfw`, or a format-1 (unencrypted) package: every package must be encrypted |
| `OTA ERR sig` | Not signed with a release key this dongle accepts |
| `OTA ERR write` on the first chunk | The payload does not decrypt to an app image: packaged with another key set's package key |
| `OTA ERR key` / `decrypt` | The dongle could not load its package key or decrypt the stream; nothing was switched |
| `OTA ERR board` | The package was built for another board or flash layout |
| `OTA ERR fs align` | The web page image is not a whole number of 4 KiB sectors |
| `OTA ERR sha got=…` | The app image received does not hash to the signed value; nothing was switched |
| `OTA ERR fs sha got=…` | The same for the web page image; the app is still untouched, but the page may be missing until the update is repeated |
| `OTA ERR fs erase` / `fs write` | The web page partition would not erase or take the bytes; run the update again |
| `OTA ERR end` | The written app is not a loadable image; nothing was switched |
| `OTA ERR size` | The app image does not fit the update slot |
| `OTA ERR verifying` | The dongle booted moments ago and has not adopted the running image yet — wait a few seconds and retry |
| `OTA ERR timeout` | The host stopped sending; nothing was switched |
| `OTA ERR busy` | An update is already in progress on this connection |
| `OTA ERR noota` | This build has no OTA (the 4 MB bench build); flash it over USB instead |

> [!NOTE] The page says it in words
> The page translates these refusals. When it says the dongle rejected the
> package's signature, the package was not signed with a key this dongle
> accepts; when it says the package does not decrypt to an application image,
> it was packaged with another key set's package key.

## 14.6 If an update fails or does not start

- **A failed or interrupted update:** the dongle keeps booting its previous
  image. Plug it in again and run the update again. If it was interrupted while
  writing the web page image, the dongle's own page may be missing until the
  update is repeated — the meter keeps working, and the update page runs over
  USB, so it can still repair the dongle. Re-sending a package whose app image
  is identical to the running one is allowed on purpose: that is the
  interrupted-page case.
- **Both app slots unusable:** the bootloader boots the factory recovery image
  (512 KiB at `0x780000`), which is USB-only, skips slots the bootloader marked
  invalid, and hands the chip back to a usable image. The owner never presses a
  button; a sealed unit has no user-accessible buttons.
- **The page cannot find the dongle:** use a data cable, close any app that
  holds the port, and use Chrome or Edge. On a sealed unit BOOT + RESET no
  longer repairs it; the update page and the recovery image are the way back.
- **`OTA ERR verifying`:** the dongle booted moments ago; wait a few seconds
  and connect again.
- **A sealed unit** — the state every shipped unit is in — has Secure Boot v2
  and flash encryption on. It runs only firmware signed with the production
  key and its flash cannot be read out. `SECURITY` over USB answers
  `secure_boot=1 flash_enc=release dl_mode=secure jtag=off identity=ready
  genuine=1 keys=ship` on a good unit. The USB update page is the one supported
  update path.

## 14.7 The earlier RP2350 dongle

The earlier RP2350 dongle (firmware 0.11) has no update page and no Wi-Fi. Its
updates use the 1200-baud touch and a UF2 file on an **RP2350** USB drive.

1. Save any Session file you need. The update does not change the paper
   catalogue or the calibrations, but a backup is cheap.
2. Plug the dongle into the computer with a data cable.
3. Open the dongle's serial port at **1200 baud** and close it.
   - macOS: `screen /dev/cu.usbmodem* 1200`, then quit.
   - Windows: a terminal program with the COM port set to 1200.
   - Linux: `stty -F /dev/ttyACM0 1200`, then close.
4. Wait for the **RP2350** drive to appear.
5. Copy the new `.uf2` onto that drive.
6. Wait until the drive disappears. Do not unplug during the copy.
7. Reconnect the dongle to the phone; the top bar should return to **Ready**
   with the new version.

> [!WARNING] No button, no easy recovery
> The 1200-baud touch only works while the current firmware runs. If an update
> is interrupted, the app may no longer start and the touch may not respond;
> the unit then needs a service recovery. Keep the cable connected until the
> RP2350 drive disappears, and do not update on a low phone battery or a
> flaky hub.

---

# 15. Reference

## 15.1 Ranges and defaults

| Control | Range | Default |
|---|---|---|
| Zone | I–IX (0 and X refused) | V |
| Filter grade | The paper/brand table | None |
| Burn | ±2.25 stops in ¼-stop steps | 0.00 |
| Contrast/Split trims | ±1.50 stops in ⅙-stop steps | 0.00 |
| Calibration lux | 0.01–99.99 lux | — |
| Calibration time | 0.01–999.9 s | — |
| Sensor gain | Auto, Low, Med, High, Max | Auto |
| Integration time | 100–600 ms | 200 ms |
| Averaging samples | 1–16 | 5 |
| Proof grid | 2–40 columns, 2–30 rows; the page caps at 25 × 25 | 3 × 3 |
| Proof stability | On/off | From the dongle |
| Proof uniformity limit | 5–50% | 15% |
| Paper overrides | 100 filter-grade, 22 Base ISO P | — |
| Wi-Fi network name | 1–32 plain ASCII characters | DarkroomMeter |
| Wi-Fi password | 8–63 plain ASCII characters | darkroommeter |

## 15.2 Glossary

**Calibration constant** — the paper's lux × time product; the number the meter
divides by the light reading.

**Contrast** — the tool that reads a highlight and a shadow and returns a time
and a grade.

**App** — the Android app, connected to the dongle over USB-C.

**Dongle** — the USB-C / Wi-Fi meter: sensor, ESP32-S3, catalogue and records.
It has no screen.

**Page** — the dongle's own web page, opened in a phone browser over the
dongle's Wi-Fi.

**Per-unit key** — the identity burned into a shipped dongle at the factory.
The Android app reports it as **genuine**, **not provisioned**, **not checked**
or **not genuine**.

**Sealed** — a shipped dongle with Secure Boot and flash encryption; it runs
only signed firmware and its flash cannot be read out.

**Wi-Fi network card** — the card on **Setup → Connection & Wi-Fi** that names the network,
changes its name and password, resets it to the default, and turns the radio on
or off.

**Exposure** — the one-spot tool: choose a zone, measure, get a time.

**Filter brand** — the manufacturer of the variable-contrast filter; the brand
selects the grade table.

**Filter grade** — the contrast grade, such as 2xM1; chosen on Exposure, stored
on the dongle.

**Fine tune** — the collapsed Contrast/Split card holding the four trims and the
burn.

**Paper calibration** — the one-time test-strip pair that gives the paper its
constant.

**Proof** — the grid tool that previews the print, or in Enlarger Mode checks
the light's evenness.

**Split** — the two-filter tool: a soft time and a hard time from the same two
spots.

**Trim** — a per-paper, per-tool adjustment to exposure, contrast, highlights
or shadows.

## 15.3 Index of controls

| Control | Where | What it does |
|---|---|---|
| **Exposure / Contrast / Split / Proof / Setup** | Bottom navigation | Switches tool |
| Paper and brand bar | Under the top bar | Opens **Paper & filter** |
| Meter state | Top right | Opens **Setup → Connection & Wi-Fi** |
| **Measure** | Exposure | One sensor reading and a compute |
| **Highlights / Shadows** | Contrast, Split | Capture the two spots |
| **Measure** in a capture tile | Contrast, Split | Measures that spot |
| **Fine tune** | Contrast, Split | Opens the trims and burn |
| **Reset** | Contrast, Split | Neutralises the trims (and the Midtones pair on Split) |
| **Dodge & Burn** | Exposure, Contrast, Split | Global quarter-stop burn |
| **Start scan / Stop** | Proof | Runs or stops the grid scan |
| **Set V Zone / Set Reference** | Proof | Anchors the selected cell |
| **Clear Grid** | Proof | Clears the grid |
| **Columns / Rows** | Proof | Grid size |
| **Filter brand** | Paper & filter | Chooses the brand rail |
| Paper brand row | Paper & filter | Opens the paper list |
| **Gain / Integration time** | Setup → Sensor settings | Sensor rails |
| **Averaging samples** | Setup → Sensor settings | Number of samples |
| **Known lux / Known time** | Setup → Paper calibration | Paper calibration pair |
| **Calibrate Dark / Calibrate Enlarger Light** | Setup → Sensor calibration | Sensor calibration |
| **Save / Load Settings / Session** | Setup → Backup & restore | Phone files (downloaded/opened on the page) |
| **Reconnect** | Setup → Connection & Wi-Fi | Reopens the USB port |
| **Per-unit key** | Setup → Connection & Wi-Fi | genuine, not provisioned, not checked or not genuine |
| **New network name / New password** | Setup → Connection & Wi-Fi → Wi-Fi network | Changes the dongle's Wi-Fi network |
| **Change network** | Setup → Connection & Wi-Fi → Wi-Fi network | Applies the new name and password (after a confirmation) |
| **Back to the default network** | Setup → Connection & Wi-Fi → Wi-Fi network; update page | Resets to DarkroomMeter / darkroommeter and turns Wi-Fi on |
| **Turn Wi-Fi off / Turn Wi-Fi on** | Setup → Connection & Wi-Fi → Wi-Fi network; update page | Switches the Wi-Fi radio |
| **Link chip** | Top bar of the page | Reconnects; shows Linking, Ready, No meter, In use by app |
| **Full screen** | Top bar of the page | Toggles the browser's full-screen view (iPhone: Add to Home Screen) |
| **Add paper (CSV) / Export… / Import…** | Setup → Custom papers | Adds, exports or imports a custom paper |

## 15.4 One-page cheat sheet

1. **Connect:** Android app — dongle → phone over USB-C; allow USB; wait for
   **Ready**. Or join the dongle's Wi-Fi (default **DarkroomMeter** /
   **darkroommeter**) and open `http://safelight.local` in the browser.
2. **Choose:** selection bar → Filter brand, then paper.
3. **Exposure:** zone rail → V; filter out (colour head at zero); **Measure**;
   use the time and grade.
4. **Contrast:** filter out; meter **Highlights**, then **Shadows**; use
   **Time** and **Grade**.
5. **Split:** the same two spots; use **Soft** and **Hard**; **Midtones** in
   **Fine tune**.
6. **Proof:** set the grid; **Start scan**; tap a cell; read **Result**.
7. **Calibrate:** sensor first, then paper; one test strip in white light sets
   the constant for that paper and light source.
8. **Update:** connect the dongle to the computer; open the update page in
   Chrome or Edge; **Connect to dongle** → **Install update**; wait for
   `OTA OK`; unplug and replug.
9. **Wi-Fi settings:** **Setup → Connection & Wi-Fi → Wi-Fi network** (Android app or page):
   rename the network, change the password, turn the radio on/off or reset to
   the default.

> [!TIP] If in doubt
> The app's **Help & messages** page quotes the dongle's own refusal and the
> route to the fix. The **Setup → Connection & Wi-Fi** page is the first place to look when
> the connection is not **Ready**.
