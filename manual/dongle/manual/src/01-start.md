# DarkroomMeter Dongle — User Manual

**USB / Wi-Fi darkroom exposure meter · Android app and web app · Firmware 1.1 and later · Second edition, December 2026**

> [!IDEA] The one idea
> The meter measures the light on your easel and turns it into a printing time:
> **light × your paper's constant = seconds**. Every tool is built on that one
> number. Once your paper is calibrated, any new reading becomes a time
> immediately.

![The Exposure screen in the DarkroomMeter Android app](manual/figures/hero-app.png)

*The phone is the dongle's screen — the Android app over USB, or the page in
your phone's browser over the dongle's Wi-Fi. The screenshots show the Android
app with the screen turned down low; the controls are the same on both, and
the labels match firmware 1.1.*

## How to use this manual

There are three ways in:

| If you want to… | Start at |
|---|---|
| Connect the dongle and make a first print | **1. Start here** |
| Use the dongle from an iPhone or any browser | **1.4 Two ways to use the dongle** |
| Look up one control you can see on screen | **15. Reference → Index of controls** |
| Fix a problem | **13. Messages and troubleshooting** |

The manual follows the product: first the dongle and its screens, then the five
tools, then Setup and the jobs that need several steps (paper calibration,
files, firmware updates).

**Words in this manual.** A **control** is something you tap, drag or type into.
A **readout** is a number or message the screen shows you. Names printed in
**bold** match the labels on screen. The dongle has no display: the **app** is
the Android app over USB, and the **page** is the dongle's web page in a phone
browser over Wi-Fi. Both show the same tools and the same words.

> [!TIP] Reading in the darkroom
> The HTML edition (open `MANUAL.html` in a browser) has a **Darkroom** button
> that switches to red-on-black. Use it on a phone or tablet beside the
> enlarger.

> [!NOTE] The dongle owns the data
> The paper catalogue, the calibration, the filter brand and grade, the trims
> and the session settings live on the dongle. Both screens read them on every
> connection. There is no bundled paper list in the app or the page, and no
> file is loaded at launch. If the app says **Connect the meter to list
> papers**, the paper list is simply not available until the dongle answers.
> The Wi-Fi network name and password live on the dongle as well; custom
> papers you add live on the phone or in the browser (chapter 8.2).

## Contents

1. **Start here** — what the dongle does, the first session, the five tools
2. **The screen at a glance** — Android app and web page, top bar, selection bar, sheet, Setup, connection, Wi-Fi
3. **Exposure** — zone, measure, time, grade and burn
4. **Contrast** — two readings, one time and a suggested grade
5. **Split Grade** — a soft leg and a hard leg, added together
6. **Virtual Proof** — preview the print and check the enlarger's evenness
7. **Setup** — the index; Connection & Wi-Fi, sensor calibration and settings, paper calibration
8. **Filter factors, custom papers and backups** — the paper editor, your own papers and files
9. **Saving, loading and storage** — settings, sessions, phone files and dongle memory
10. **Calibrating a paper** — the one-time job that makes the times accurate
11. **The paper and filter database** — what the dongle holds, editing a paper, and adding your own
12. **Filter factors** — why a filter costs time, and how to measure yours
13. **Messages and troubleshooting** — what the screen is telling you
14. **Firmware updates** — the USB update page, sealed units and what to do if it fails
15. **Reference** — ranges, defaults, glossary, index and cheat sheet

---

# 1. Start here

## 1.1 What the dongle does

The DarkroomMeter dongle is a small USB-C and Wi-Fi light meter. One end carries
the light sensor. It measures the light on the easel and works out how long to
expose the paper. The current board is the **ESP32-S3 Zero** (8 MB flash,
2 MB PSRAM).

It is the same metering engine as the 7-inch DarkroomMeter, without the screen.
The dongle has:

- the TSL2591 light sensor and its dark/light calibration;
- the ESP32-S3 processor running the same exposure, contrast, split-grade and
  proof arithmetic;
- the paper catalogue, the filter brands and grades, the paper constants and
  the per-paper overrides;
- the per-paper trims and burn records;
- USB-C, carrying power, the Android app's link and firmware updates;
- a Wi-Fi access point with a built-in web page: the same tools in any phone's
  browser, iPhone included.

It has **no display and no battery**. The phone supplies the screen, the
keyboard and the touch input; the dongle supplies the measurement. A computer is
not needed to use the meter; a computer is needed only for a firmware update.
A shipped unit is **sealed** (it runs only signed firmware and its flash cannot
be read out) and carries its own **identity**, which the Android app checks.

![The dongle is the meter; the phone is the screen](manual/figures/fig-device-map.svg)

## 1.2 The one thing that makes it accurate

A light reading on its own is not a printing time. The meter needs to know what
your paper and developer do with that light. The **paper calibration** is the
bridge: one test strip gives the dongle two numbers, and it multiplies them
to get the paper's constant.

After that, the answer is just multiplication. The dongle does it; the screen
shows it. The phone never does the metering arithmetic, and the dongle never
needs an internet connection.

## 1.3 What you need

You need the DarkroomMeter dongle, your paper and filter brand, and a test strip
for the paper calibration. Then choose one or both ways to show the screen:

**The Android app (USB-C)**

- an Android phone with USB-C and USB host (OTG) support;
- the DarkroomMeter Android app installed on the phone;
- a USB-C cable or USB-C OTG adapter that passes data, not just power.

**The web page (Wi-Fi)**

- any phone or tablet with a browser — iPhone, iPad or Android;
- a USB charger or power bank to power the dongle (it has no battery);
- the dongle's Wi-Fi network: by default **DarkroomMeter**, password
  **darkroommeter**;
- the page at `http://safelight.local` or `http://192.168.4.1`.

- Your paper, your filter brand and a test strip for the paper calibration.
- Optional: a computer and a USB cable for firmware updates.

> [!IMPORTANT] The cable matters
> Use a data cable. A charge-only cable can power the dongle but the app will
> never see it. If the phone offers a USB permission dialog, choose **Allow**.

> [!NOTE] No internet is needed
> The dongle makes its own Wi-Fi network and serves the page itself. Joining it
> takes a phone off its home Wi-Fi (and the internet) until you leave the
> network again. Nothing leaves your darkroom.

## 1.4 Two ways to use the dongle

Both screens read the same dongle: the same paper catalogue, calibrations,
trims, settings and answers. Use whichever is in reach; swap between them
without redoing a calibration.

### A. The Android app, over the USB-C cable

1. Plug the dongle into the phone's USB-C port with a data cable (or an OTG
   adapter).
2. Android asks whether to allow the app to access the USB device; choose
   **Allow**.
3. The top bar moves from **No meter** to **Linking**, then to
   **Ready · fw 1.1.0** (your version may be newer).

The phone powers the dongle. On some phones the USB mode must be set to
**File transfer / MTP** or **USB controlled by this device**; the app shows the
permission dialog either way. **Setup → Connection & Wi-Fi → Reconnect** reopens
the link.

### B. The web page, over the dongle's Wi-Fi

1. Power the dongle from a USB charger or power bank.
2. On the phone, open the Wi-Fi settings and join the network **DarkroomMeter**
   with the password **darkroommeter** (the defaults; you can change both in the
   Wi-Fi card, chapter 7.2).
3. Open `http://safelight.local` or `http://192.168.4.1` in the browser. The
   link chip at the top goes to **Ready · fw …**.
4. On an iPhone or iPad, tap **Share → Add to Home Screen** to keep the page
   as an icon. iOS runs it full screen from there.

No app is needed for the web page, and nothing is installed. The dongle is its
own web server.

> [!NOTE] The USB host has priority
> While the Android app holds the USB link (or raised it in the last minute),
> the page answers **In use by app** and waits: close the app, or unplug the
> USB cable, then tap the link chip. Pages and assets still load while the page
> is refused. The Android app keeps working while the page is in use.

## 1.5 Your first session

![First session: six steps](manual/figures/fig-first-session.svg)

| Step | What you do | Where |
|---|---|---|
| 1 | Connect: USB-C to the phone, or join the dongle's Wi-Fi and open its page | **1.4** |
| 2 | Choose the filter brand and the paper | **Paper & filter** sheet |
| 3 | Choose the zone: **V** is the usual start | **Exposure** |
| 4 | Calibrate the sensor: dark, then enlarger light | **Setup → Sensor calibration** |
| 5 | Calibrate the paper with one test strip | **Setup → Paper calibration** |
| 6 | Measure the easel and print | **Exposure** |

(With the Android app, allowing the USB permission is part of step 1.)
Steps 4 and 5 are one-time jobs per device, paper and light source. Steps 2, 3
and 6 are repeated as you work.

### Step 1 — Connect the dongle

Use **1.4**: the Android app over USB, or the web page over Wi-Fi. Either way
the top bar reaches **Ready · fw …** before you go on. If it stays **No meter**,
chapter 13 has the routes.

### Step 2 — Choose the paper and filter

Tap the selection bar under the top bar: it reads **No paper | No filter** until
something is chosen. The **Paper & filter** sheet opens.

1. Choose the **Filter brand** in the rail at the top.
2. Open the paper brand's row and choose the paper.

The sheet does not ask for a filter grade. The grade is chosen on **Exposure**
because it belongs to the exposure, not to the paper selection.

With no meter connected, the sheet says **Connect the meter to list papers**.
That is not an error: the list is on the dongle.

### Step 3 — Choose the zone

On **Exposure**, the zone rail is already at **Zone V**, the usual starting
point. Swipe the rail or tap a neighbouring zone to change it. The selected
value settles in the centre; the app shows **zone V** in the line under the
answer.

### Step 4 — Calibrate the sensor

Open **Setup → Sensor calibration**. Do **Calibrate Dark** with
the sensor covered, then **Calibrate Enlarger Light** with the enlarger on and
the sensor in the light. This is the sensor's zero and its reference; it is one
of the two calibrations that make the lux numbers trustworthy.

### Step 5 — Calibrate the paper

Open **Setup → Paper calibration** and enter the **Known lux** and **Known
time** from a test strip, or use the **Estimate Calibration** card on the same
page to estimate the pair. Follow the steps in chapter 10. The dongle stores the paper's
constant; the app reads it back on every connection.

### Step 6 — Measure and print

Return to **Exposure**. Put the sensor on the easel, tap **Measure**, and read
the time. Set the enlarger to that time, with the suggested filter grade, and
make the print.

> [!TIP] The first print is a starting point
> The meter predicts; the strip confirms. If the print is consistently too light
> or too dark, check the paper calibration before changing the meter's answer.

## 1.6 The five tools at a glance

| Tool | What it answers | What you do |
|---|---|---|
| **Exposure** | One printing time for the easel reading | Choose a zone, Measure, use the time and grade |
| **Contrast** | A time and a suggested grade from a highlight and a shadow | Measure the dim spot, then the bright spot |
| **Split** | A soft time and a hard time for a two-filter print | Measure the same two spots; use the pair |
| **Proof** | A grid of the print, and optionally the enlarger's evenness | Scan the grid, tap cells, read the verdict |
| **Setup** | Device, calibration, sensor, files and help | Open the page you need |

Every tool starts with its answer at the top of the screen. If there is no
answer yet, the answer area says so and tells you which measurement is missing.

---

# 2. The screen at a glance

## 2.1 The shell

Every tool uses the same shell:

- **Top bar:** the DarkroomMeter wordmark on the left and the meter state on the
  right. The state is **No meter**, **Linking**, **Ready · fw …** or a short
  error. Tap it to open **Setup → Connection & Wi-Fi**.
- **Selection bar:** the paper on the left and the filter brand on the right.
  Tap it to open **Paper & filter**. This is the only place the paper and brand
  are chosen.
- **Content:** the current tool. The answer, the controls and the reference cards
  live here.
- **Bottom navigation:** **Exposure**, **Contrast**, **Split**, **Proof** and
  **Setup**. The active item has a tonal capsule.

![The app shell: top bar, selection bar, content and bottom navigation](manual/figures/fig-app-map.svg)

The app hides the Android status bar while it is in front. The page background
runs to the top of the screen, so there is no black strip above the interface.

The **app** (Android, over USB) and the **page** (any browser, over Wi-Fi) share
this shell, the same tools and the same words. A few details differ:

- On the page the top-right control is the **link chip**: it reads **Linking**,
  **Ready · fw …**, **No meter** or **In use by app**. Tap it to reconnect.
- The page has a **full screen** button next to the link chip. On an iPhone,
  use **Share → Add to Home Screen** for the full-screen view instead.
- The page follows the phone's browser window; the app follows the Android
  screen. Both are designed for a phone held in one hand.

## 2.2 The Paper & filter sheet

The sheet has two sections:

1. **Filter brand** at the top, as a horizontal rail. Choose the brand before
   the paper: the brand determines which paper rows and which grades are valid.
2. **Paper** below it, one collapsible row per manufacturer. The row shows the
   paper count; open it and choose the paper. The paper in force is marked
   **In use**.

![Paper & filter: brand first, then the paper](manual/figures/fig-paper-filter.svg)

There is **no filter grade in this sheet**. The grade is a property of the
exposure and is chosen in **Filter Grade Transform** on the Exposure screen.
This is deliberate: a grade chosen while picking paper would be a second,
competing authority for the same number.

> [!NOTE] What the selection bar shows
> The bar shows the paper and the filter brand — for example
> **Ilford MGT Cooltone | Ilford**. It never shows a grade. If no brand is in
> force it reads **No filter**.

## 2.3 Setup is the index

Tap **Setup** in the bottom navigation. The index has four groups, in the
order you set things up:

| Group | Pages |
|---|---|
| **Meter** | **Connection & Wi-Fi**, **Sensor calibration**, **Sensor settings** |
| **Paper** | **Paper & filter**, **Paper calibration**, **Filter factors & ISO**, **Custom papers** |
| **Data** | **Backup & restore** |
| **Help** | **Help & messages**, **About** |

The index is not a settings dump. Each row opens a page with one job, and its
second line says where that job stands — **Not calibrated**, **Dark done ·
Light good**, **Calibrated** — once the meter has answered. **Connection &
Wi-Fi** reports the connection, firmware and per-unit key, and carries the
**Wi-Fi network** card; **Sensor calibration** is the dark and enlarger-light
calibrations; **Sensor settings** is gain, integration time and averaging;
**Paper & filter** opens the same sheet as the selection bar; **Paper
calibration** is the paper's two numbers and the estimator; **Filter factors &
ISO** is the paper editor; **Custom papers** lists the papers you added on this
phone; **Backup & restore** saves and loads files.

## 2.4 Connecting, reconnecting and the USB permission

The dongle is a USB device. The first connection raises Android's permission
dialog. After that, the app can reopen the port when the dongle is plugged in
again.

| Top bar says | Meaning |
|---|---|
| **No meter** | App: no dongle is attached, or Android has not granted access. Page: the phone is not on the dongle's Wi-Fi, or the page could not reach it |
| **Linking** | The screen is opening the link and waiting for `HELLO` |
| **Ready · fw 1.1.0** | The dongle answered; the screen is reading its catalogue and settings |
| **In use by app** | Page only: the Android app holds the USB link |
| A short error | The link opened but the dongle did not answer, or the firmware refused |

If the app stays on **No meter**, open **Setup → Connection & Wi-Fi** and use **Reconnect**.
If that fails, unplug and replug the dongle. If the phone has a USB mode switch,
set it to allow the connected device.

If the page says **No meter**, check that the phone is still joined to the
dongle's Wi-Fi network (its name may have been changed), then tap the link chip
at the top. If it says **In use by app**, close the Android app or unplug the
USB cable, then tap the link chip again. If the Wi-Fi card says **Wi-Fi is
off**, turn the radio back on from the Android app over USB (chapter 7.2).

> [!IMPORTANT] One app, one dongle
> Close any other app that is holding the USB port. Android gives the port to
> one app at a time. The DarkroomMeter app will show **No meter** if another app
> owns it. The dongle can still serve its web page while another USB app holds
> the port; only the app's own link is taken.

## 2.5 What the dongle keeps and what the phone keeps

The dongle keeps the things that belong to the meter:

- the paper and filter catalogue, and the per-paper overrides;
- the paper calibrations;
- the filter brand and grade in force;
- the sensor gain, integration time and averaging;
- the per-paper trims and burn;
- the trims and burn the screen writes back while you work;
- the Wi-Fi network name, password and radio state (in their own store, not in
  a Settings file);
- its per-unit identity (in the chip, not in any file).

The phone keeps:

- the app itself, or the browser and its current view of the page;
- the saved settings and session files in the Data Manager;
- the **custom papers** you added — in the app's storage, or in this browser's
  storage on the page — and the reads they need.

Neither screen is a copy of the dongle. If you connect the same dongle to
another phone — the app on USB or the page over Wi-Fi — the catalogue,
calibrations and settings are still there; the custom papers and saved files
that live on the old phone are not.

## 2.6 The web page in detail

The page is served by the dongle and has the same five tabs — **Exposure**,
**Contrast**, **Split**, **Proof**, **Setup** — the same **Paper & filter** sheet
and the same Setup pages as the Android app, including **Backup & restore**,
**Custom papers**, **Help & messages** and **About**.

- **No install needed.** Open the address; on iOS add the page to the Home
  Screen for a full-screen icon.
- **Custom papers and saved files** belong to the browser that made them. The
  page keeps its custom papers in the browser's local storage and downloads
  settings and sessions as files. The Android app keeps its own copies on the
  phone. Both send the same content to the dongle, and a settings file saved by
  one loads in the other.
- **The proof grid on the page is capped at 25 × 25 cells.** An HTTP reply must
  fit the server's buffer; the Android app over USB can scan up to 40 × 30.
- **Save Settings** also saves the Paper & Filter Editor values still pending
  in the editor. **Load Settings** and **Load Session** show a preview and ask
  before anything is written to the dongle.
- **About** shows the firmware and the DarkroomMeter ID, and links to this manual
  and the app download.
- **The page is plain HTTP on the dongle's own network.** That is what lets an
  iPhone open it with no certificate and no app. Treat the dongle's Wi-Fi
  password as the key to the page; anyone who joins the network can use the
  meter.

---

# 3. Exposure

## 3.1 The screen

![Exposure: the answer, the zone rule and the controls](manual/figures/screen-exposure.png)

From top to bottom:

1. **No reading** (or the time) in the answer well. Under it, one line of
   conditions: **burn**, **grade**, **zone**.
2. A **zone rule** with a dot at the selected zone. It is a picture of where the
   reading sits on the tone scale, not a second control.
3. **Measure** — the one action. It is disabled when the dongle is not ready.
4. **Exposure Calculator** — the zone rail, the **Lux reading** and the
   **Calibration constant**.
5. **Filter Grade Transform** — the grade rail, or the reason there is no
   grade.
6. **Dodge & Burn** — the burn slider.

The answer well keeps the same height even when a long time shrinks to fit, or
when the conditions line wraps to two lines. The controls below do not jump.

## 3.2 Every control and readout

### Zone rail

**Zone of measurement** is a horizontal snap rail from **I** to **IX**. The
selected zone sits in the centre; the neighbouring zones peek in at the edges.
Swipe the rail or tap a neighbour. The rail snaps to a whole zone, the dongle
saves it, and the screen recomputes the answer from the stored reading.

Zones 0 (paper black) and X (paper white) are plateaus with no single printing
time, so the meter refuses them and the rail does not offer them. A stored zone
or an old session value of 0 or X is moved to I or IX when it is loaded.

### Lux reading

The illuminance the dongle measured, in lux. It is the number the time is
computed from. When no reading has been taken, it shows **—**.

### Calibration constant

The paper's constant, as the dongle holds it. It is the "known lux × known
time" product of the paper calibration, not a value you type here.

### Measure

One tap starts a `SENSOR` read, stores it as the exposure reading, and asks the
dongle to compute. While the dongle is working, the last answer stays on screen
and the button is disabled.

### Filter Grade Transform

The grade rail shows the grade tokens the dongle's table holds for the selected
paper and filter brand. A grade is a request, not a local choice: the app sends
`FILTER brand= grade=` and the meter answers. The line below the rail explains
the current state:

- **No filter grade — the time is the unfiltered one**;
- **No filtration — the time is the unfiltered one**;
- **Grade 2xM1 — the factor is the meter's**.

If there is no table for the paper and brand, the card says
**No grade table for this paper and filter brand** instead of drawing an empty
rail.

#### Which grades you will see

The ladder is the paper's and the brand's, never a fixed list. The rail offers
only rows the dongle actually holds, because a token its table does not have is
priced at **1.0 with nothing on screen to say so** — the time would come out as
if no filter were fitted.

| Paper | Filter brand | Grades |
|---|---|---|
| Ilford | Ilford Multigrade | `00`, `0`, `1/2`, `1`, `1 1/2`, `2`, `2 1/2`, `3`, `3 1/2`, `4`, `4 1/2`, `5` |
| Ilford | colour head — Kodak, Durst, Beseler, Omega/Chromega, De Vere | the same twelve |
| Ilford | colour head — Meopta | the same twelve without `5`; Meopta publishes no grade 5 |
| Foma | Ilford Multigrade | `00`, `0`, `1`, `2`, `3`, `4`, `5` |
| Foma | Foma Variant | `2xY`, `Y`, `None`, `M1`, `2xM1`, `M2`, `2xM2` |
| Foma | colour head | `0`, `1`, `2`, `3`, `4`, `5` |

**Half grades are an Ilford-paper feature.** `1 1/2` is one grade, not two — the
space is part of its name, and the rail shows it whole. Foma papers use whole
grades.

**`None` is the first entry on an Ilford paper**, where no row of the table means
"no filtration"; on a Foma paper it is a real row, so it sits inside the ladder
where that table publishes it rather than at the top.

### Dodge & Burn

A symmetric slider: the lit span runs from the centre to the thumb, and the
default middle position has no fill. The value is in quarter stops. This is the
one trim on Exposure; the four trims live on Contrast and Split.

## 3.3 Step by step

![Exposure: choose a zone, measure, read the time](manual/figures/fig-exposure-flow.svg)

1. Confirm the top bar says **Ready**.
2. Choose the paper and filter brand from the selection bar.
3. Swipe the zone rail to the zone you are metering; **V** is the usual start.
4. Take the contrast filter out of the light path (or set a colour head to
   zero filtration). Put the sensor on the easel and tap **Measure**. The meter
   adds the filter itself when you choose a grade.
5. Read the time. Set the enlarger and the filter grade; the grade is the
   suggested one in the answer line.
6. If the print needs a little more or less, use **Dodge & Burn** and measure
   again, or adjust the trim on Contrast.

## 3.4 The zone list

The rail runs **I to IX**: the tones that have a single printing time on the
paper. Zone 0 (paper black) and Zone X (paper white) are the plateaus beyond
the ends of the paper's range; the meter does not offer them.

| Zone | What it represents |
|---|---|
| **I** | The deepest shadow with texture (near paper black) |
| **II–III** | The low values; the shadow with separation sits around II |
| **IV** | A darker midtone |
| **V** | Middle grey: the standard metering target |
| **VI** | A lighter midtone |
| **VII–VIII** | The high values; the textured highlight sits around VIII |
| **IX** | The brightest highlight with texture (near paper white) |

Meter the tone you want to print as middle grey. If you meter a highlight, the
time will make that highlight middle grey, which is usually not what you want.

## 3.5 What the filter grade does

A variable-contrast filter changes the paper's speed as well as its contrast.
The dongle knows the factor for each grade in its table, so the time already
includes the filter. You do not multiply by a filter factor yourself.

The grade is independent of the zone. The zone chooses which tone becomes
middle grey; the grade chooses the contrast. Changing one does not silently
change the other.

## 3.6 Dodge and burn

The burn slider is a **bias**: it shifts the whole exposure, not a local dodge.
It is measured in quarter stops and is symmetric around zero. Use it when the
print is consistently a little light or dark but the contrast is right.

The four trims on Contrast and Split are the per-print adjustments: exposure,
contrast, highlights and shadows. They are saved per paper and per tool.

## 3.7 A worked example

Suppose the meter says **12.40 s**, **grade 2xM1**, **zone V**. Set the enlarger
to 12.4 seconds and the filter to the 2xM1 grade. Make the print.

If the print is slightly light across the whole image, open **Dodge & Burn** and
move one step toward **+** (a quarter stop). If the contrast is right but the
highlights are blocked, use the **Highlights** trim on Contrast instead. The
trim is the more surgical control; the burn is the global one.

## 3.8 Common questions

**The time is blank.** The dongle has not answered a compute yet. Measure, or
check that the paper has a calibration.

**The time says calibrate.** The paper has no calibration constant. Calibrate
the paper (chapter 10).

**The grade rail is missing.** The paper and brand have no grade table; the
card says so. Try another brand, or edit the paper in the Paper & Filter Editor.

**The app says No meter.** Check the cable and the Android USB permission; open
**Setup → Connection & Wi-Fi → Reconnect**.

---
