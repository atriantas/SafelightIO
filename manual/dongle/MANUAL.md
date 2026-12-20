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
- the paper calibrations — for its own papers and for your custom papers (from
  firmware 1.1.3, kept by the paper's id, so a custom paper comes back
  calibrated when the phone sends it again);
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

# 4. Contrast

## 4.1 What the two readings mean

Contrast uses two readings:

- the **highlight**: the dim spot under the enlarger, where you want detail in
  the print;
- the **shadow**: the bright spot, where you want the dark areas to separate.

The dongle compares them and answers with a time and a suggested grade. The two
readings are stored on the dongle; changing paper or grade asks the dongle to
re-price the same two readings, so you do not have to go back to the easel.

Take the contrast filter out of the light path before measuring (or set a
colour head to zero filtration). The meter adds the filter for the grade it
recommends; a filter left in the light path would be counted twice.

## 4.2 The screen

![Contrast: Time and Grade, the two spots, and the trims](manual/figures/screen-contrast.png)

- **Time** and **Grade** share the answer well. Both values use the same font
  size; if one has to shrink to fit, the other shrinks with it.
- **Highlights** and **Shadows** are capture tiles. Each shows the physical
  hint, the lux and its **Measure** action.
- **Fine tune** holds the four trims and the burn. It is collapsed until you
  open it.
- **Dodge & Burn** is the same symmetric burn slider as Exposure.

The line under the two values carries the midpoint lux, the range, the grade
label, the match and the burn. It is limited to two lines; if it would need a
third, it shrinks just enough instead of pushing the rest of the screen down.

## 4.3 Step by step

![Contrast: two readings produce a time and a grade](manual/figures/fig-contrast-flow.svg)

1. Confirm the paper and filter brand, and take the contrast filter out of the
   light path (colour head at zero).
2. Tap **Measure** on **Highlights** and meter the dim spot.
3. Tap **Measure** on **Shadows** and meter the bright spot.
4. Read **Time** and **Grade** in the answer well.
5. Open **Fine tune** if the print needs adjustment; use the trims for
   highlights, shadows, exposure and contrast, and the burn for a global shift.
6. **Reset** puts every trim and the burn back to neutral. It does not clear
   the two readings.

## 4.4 How the recommendation works, without the maths

The dongle turns the two lux values into a density range, compares that range
with the paper's response and chooses the grade whose contrast fits. The time is
the exposure that places the highlight and shadow where the paper can hold
them. You do not need the formula; you need the two readings and a calibrated
paper.

## 4.5 Fixed-grade papers

A fixed-grade paper has no variable-contrast ladder. The grade rail shows the
paper's fixed grade, and **Contrast** still gives a time from the two readings.
Changing to another grade is not offered because the paper cannot use one.

## 4.6 A worked example

Meter the brightest area you want to keep detail in as **Highlights**; meter the
darkest area you want to keep separation in as **Shadows**. The answer might be
**8.4 s** at **grade 2xM1**. Set the enlarger to 8.4 seconds and the filter to
2xM1.

If the print is too contrasty, move the **Contrast** trim toward **−** in
**Fine tune**. If the highlights are too bright, move **Highlights** toward
**−**. The trims are per paper and per tool, so they survive a session change.

## 4.7 Common questions

**The answer says No time.** At least one spot has no reading. The hints under
the tiles tell you which one is missing.

**The time did not change when I changed the paper.** The app re-asks the dongle
when the paper change is confirmed; if the dongle is not ready, the old answer
stays. Check the top bar and **Setup → Connection & Wi-Fi**.

**The values have different sizes.** They should not: the two columns share one
fitted size. If you see a difference, the app is not the current build.

---

# 5. Split Grade

## 5.1 The idea

A split-grade print uses two exposures through two filters: a **soft** leg for
the highlights and a **hard** leg for the shadows. The dongle measures the same
two spots as Contrast and answers with a soft time and a hard time. Measure
with no filter in the light path (colour head at zero): the meter adds each
leg's filter factor itself.

## 5.2 The screen

![Split Grade: Soft and Hard, the two spots and the Midtones pair](manual/figures/screen-split.png)

The answer well shows **Soft** and **Hard** side by side. The two values share a
font size, so the pair stays symmetrical. Under them are the conditions and the
midpoint.

The two capture tiles are the same highlight/shadow pair as Contrast.
**Fine tune** adds one control that Contrast does not have: the **Midtones**
pair. The pair is the meter's own soft/hard ladder position; **Reset** resets it
to the ladder's centre together with the four trims.

## 5.3 Step by step

1. Choose the paper and brand, and take the contrast filter out of the light
   path (colour head at zero).
2. Meter the dim spot as **Highlights**.
3. Meter the bright spot as **Shadows**.
4. Read **Soft** and **Hard**.
5. Expose the print in two steps: the soft time through the soft filter, then
   the hard time through the hard filter. Cover the paper between the two.
6. If the print needs a different split, adjust **Midtones** in **Fine tune**;
   the dongle recalculates the pair from the stored readings.

## 5.4 How the split is chosen, without the maths

The dongle divides the tonal range between the two filters. The soft leg holds
the highlight and the hard leg builds the shadow. The **Midtones** control moves
the balance between the legs; it is not an exposure compensation and not a
contrast trim.

## 5.5 A worked example

The answer might be **Soft 5.2 s** and **Hard 3.1 s** at grade 2. Expose 5.2
seconds through the soft filter, then 3.1 seconds through the hard filter. If
the midtones are too heavy, move **Midtones** toward the hard side and make
another print; the dongle keeps the same two readings.

## 5.6 Common questions

**One time is missing.** The pair is computed only when both spots exist. The
hint under the missing tile says which spot to meter.

**Reset did not change the times.** Reset clears the trims and the Midtones
pair; the times are recomputed from the same two readings. If the paper has no
pair table, the Midtones row is inert.

**The two times look different in size.** They share one fitted size by design.
If they do not, update the app.

---

# 6. Virtual Proof

## 6.1 What it does

Virtual Proof turns a grid of easel readings into a picture of the print. In
normal (negative) mode, the cells show the meter's grayscale proof: where the
print will be light, where it will be dark, and which cells are clipped.

In **Enlarger Mode**, the same grid measures the enlarger's evenness: the cells
show deviation from the reference, and the answer is a uniformity verdict.

## 6.2 The screen

![Virtual Proof: the cell canvas and its controls](manual/figures/screen-proof.png)

- The **cell canvas** is the main surface. The controls that move it are at the
  bottom of the same card: **Start scan**, **Set V Zone** (or **Set Reference**
  in Enlarger Mode), **Clear Grid**, the status line, and the **Columns** /
  **Rows** steppers.
- **Selected sample** shows the tapped cell's readouts.
- **Result** shows the measured count, range, mean, min, max and range fit. In
  normal mode it does **not** show Uniformity, Min/max spread or Worst cell;
  those belong to Enlarger Mode.
- **Filter grade** shows the proof grade rail. It is the grid's own grade, not
  the Exposure grade.
- **Histogram** is a disclosure card.
- **Settings** is a disclosure card below the histogram.

The explaining legend below the canvas is not permanent. It appears as a
dismissible banner only after a completed scan.

## 6.3 The grid frames

![The proof grid: selected, next, Zone V and clipping frames](manual/figures/fig-proof-grid.svg)

- **Red frame:** the selected cell; its values are in **Selected sample**.
- **Muted red / orange frame:** the next cell the scan will write.
- **Dark red frame:** the Zone V reference cell.
- **Bright or dim edge:** the cell is clipped at the highlight or shadow end.
- **Gray fill:** the meter's proof tone, 0 black to 255 white.

The legend is a reminder, not a second control list. The same information is in
this chapter.

## 6.4 A proof in ten steps

1. Choose the paper and filter brand.
2. Open **Proof**.
3. Set **Columns** and **Rows**; 3 × 3 is a good first proof. The range is 2–40
   columns by 2–30 rows; the web page caps the grid at 25 × 25 (chapter 2.6).
4. Tap **Start scan**. The dongle measures each cell in turn.
5. If you scan by hand, move the sensor to the next cell and tap the action
   again. The app names the next cell.
6. Let the scan complete. The legend banner appears; read it once, then close
   it if you do not need it.
7. Tap a cell to inspect its **Selected sample**.
8. Read **Result** for the measured count and range.
9. Use **Histogram** if you want the distribution; it is above **Settings**.
10. Use **Settings** for Stability Detection, tolerance and the settle gate.

**Stop** appears while a scan is running. **Clear Grid** starts a new proof; it
does not change the paper or the calibration.

> [!NOTE] Set V Zone
> **Set V Zone** takes the selected measured cell as the grid's reference. In
> Enlarger Mode the same button is called **Set Reference**. It is enabled only
> when the tapped cell can serve as the anchor.

## 6.5 Enlarger Mode

Turn on **Enlarger Mode** in the **Settings** card. The answer well appears at
the top with the uniformity verdict; the result rows include **Uniformity** and
**Worst cell**. Use the grid to find hot spots and falloff in the enlarger's
light.

When **Enlarger Mode** is off, the verdict is not shown; the canvas is the main
theme and the result stays a print result. This is deliberate: a uniformity
percentage is meaningless for a negative proof.

---

# 7. Setup

## 7.1 The index

Tap **Setup**. The index is grouped by what you are setting up, in the order a
new owner does it: the meter, then the paper, then your files. Each row shows
where its job stands — for example **Dark done · Light good** or **Not
calibrated** — once the meter has answered; until then it shows what the page
is for.

| Group | Row | What it opens |
|---|---|---|
| **Meter** | **Connection & Wi-Fi** | Connection, serial, per-unit key and the **Wi-Fi network** card |
| **Meter** | **Sensor calibration** | Calibrate Dark and Calibrate Enlarger Light |
| **Meter** | **Sensor settings** | Gain, integration time and averaging |
| **Paper** | **Paper & filter** | The same sheet as the selection bar |
| **Paper** | **Paper calibration** | The paper's known lux and known time, and Estimate Calibration |
| **Paper** | **Filter factors & ISO** | The Paper & Filter Editor |
| **Paper** | **Custom papers** | The papers you added; kept on this phone or in this browser |
| **Data** | **Backup & restore** | The Data Manager: settings and session files |
| **Help** | **Help & messages** | What a refusal means and where to fix it |
| **Help** | **About** | Version and the data rule |

## 7.2 Connection & Wi-Fi

The **Connection & Wi-Fi** page reports what the dongle said when it
connected: the firmware version, the protocol, the board and the serial number.
The **DarkroomMeter ID**
is shown as `SN: ...`, the chip's uppercase unique board ID, just as the
7-inch device shows it. Use it to tell two dongles apart. **Reconnect** asks the
app to open the port and send `HELLO` again.

Below the ID, **Per-unit key** reports the identity check. On the Android app it
reads one of:

- **genuine** — the dongle proved it holds the key burned in at the factory;
- **not provisioned** — the dongle carries no identity (a bench or development
  board);
- **not checked** — the firmware or client did not run the check;
- **not genuine** — the answer did not prove a genuine unit. Contact the seller
  with the order for this dongle.

The web page shows the line as **not checked**: it does not run the identity
check. A shipped unit always shows **genuine** in the Android app.

Use this page when the top bar is stuck on **No meter** or **Linking**, or after
a firmware update. If the dongle is not attached (app) or the page cannot reach
it, the page says so; it cannot invent a connection.

### Wi-Fi network

The **Wi-Fi network** card is on the **Connection & Wi-Fi** page, in both the
Android app and the web page.

- The first line names the network in force and whether it uses the **default
  password** or **your password**, or says **Wi-Fi is off.**
- **New network name** — 1 to 32 plain ASCII characters (letters, digits and
  punctuation; no `"` or backslash; no leading or trailing space).
- **New password** — 8 to 63 of the same characters.
- **Change network** — asks for confirmation, then the dongle answers and
  restarts its Wi-Fi with the new name and password a moment later. The phone
  drops off the old network: join the new one and reload the page. The app on
  the USB cable keeps working.
- **Back to the default network** — sets the name **DarkroomMeter**, the password
  **darkroommeter**, and turns the radio back on. This is the way back from a
  forgotten password; over USB it always reaches the dongle.
- **Turn Wi-Fi off / Turn Wi-Fi on** — switches the radio. While it is off, the
  page cannot be reached; turn it back on from the Android app over USB or the
  update page on a computer. The state survives a reset.

The Wi-Fi name, password and radio state live on the dongle in their own store,
separate from its settings record: they are not part of a **Settings** backup
and **RESTORE** does not change them. The password is never shown; the card
only says whether it is the default or one you chose.

## 7.3 Sensor calibration

The **Sensor calibration** page holds the **Sensor Calibration** card:
**Calibrate Dark** and **Calibrate Enlarger Light**, plus **Clear Dark** and
**Clear Light**. Do the dark calibration with the sensor covered and the light
calibration with the enlarger on. This is the one-time job that makes the lux
numbers trustworthy.

> [!IMPORTANT] Do not skip the sensor calibration
> A paper calibration on top of an uncalibrated sensor gives a time, but the lux
> numbers under it are not trustworthy. The sensor calibration is the foundation
> for the paper calibration, not an optional extra.

When the sensor calibration is incomplete, the meter's answer names what is
missing and the page says which calibration to run. A calibration run that is
refused, unsteady or sees light during the dark sweep is not installed; run it
again.

## 7.4 Sensor settings

The **Sensor settings** page has three controls:

- **Gain** — a snap rail: **Auto**, **Low**, **Med**, **High**, **Max**.
- **Integration time (ms)** — a snap rail from 100 to 600 ms.
- **Averaging samples** — a number field, 1–16.

The page also shows:

- **Effective gain** — the rung the meter resolved, or the manual gain it is
  using;
- **A read may take** — the time budget for one reading;
- the provenance line — whether the settings came from the meter or the phone;
- the phone's backup copy, when one exists.

Auto is the normal choice; a manual rung is for a difficult subject or for checking the sensor's behaviour.

## 7.5 Paper calibration

The **Paper calibration** page is the paper's two numbers:

- **Known lux**: the light measured on the test strip;
- **Known time (s)**: the exposure that produced the chosen midtone.

The page shows the paper the dongle has in force, whether it has a calibration,
the meter's constant and the phone's copy when one exists. Enter the pair and
send it; the dongle stores it for that paper. **Known lux** takes 0.01–99.99 and
**Known time (s)** takes 0.01–999.9 seconds, so a long strip on a dense negative
can be entered as it was made. Make the strip and meter it in white light — see
chapter 10.

For a fixed-grade paper, the page still takes the pair; there is no grade
ladder to choose. Use the same midtone procedure.

### Estimate Calibration

Below the calibration card, **Estimate Calibration** gives a starting
calibration when you do not have a test strip. It uses the paper's ISO P and
the reference paper to estimate the pair, and the card above it shows the
result as soon as the dongle has stored it. Treat the result as a starting
point and confirm it with a real strip.

---

# 8. Filter factors, custom papers and backups

## 8.1 Filter factors & ISO

Open **Setup → Filter factors & ISO**. The Paper & Filter Editor changes the
paper's coefficients on the dongle. Choose the filter and the paper; the editor
shows the **Lengthening Factor**, the **ISO R Range**
and the **Base ISO P**. For a fixed-grade paper, the factor and ISO R fields are
inert and the fixed grade is shown instead; the Base ISO P is editable.

The dongle stores up to **100 filter-grade overrides** and **22 Base ISO P
overrides**. A save that would go past those is refused rather than dropped.

The editor is an advanced tool. If you only need to choose a paper that is
already in the catalogue, use **Paper & filter** instead. To add a paper the
dongle does not have, use **Custom papers** (8.2).

## 8.2 Custom papers

Open **Setup → Custom papers**. A custom paper is a paper the dongle does not
ship with. Add it from a **PAPERS.CSV** file — the 7-inch's format: `P` rows for
the paper and its `F` rows for the grades — or **Import…** a
`custom-papers.json` from another phone. **Export…** writes that file. An id
that belongs to one of the dongle's own papers is refused.

The definition is kept on the phone: the app keeps the paper with its
calibration, trims, split pair and editor values; the page keeps it in this
browser's storage. It is sent to the meter again on every connection, because
the dongle's custom-paper table lives in RAM only. The dongle keeps each custom
paper's **calibration** itself (from firmware 1.1.3), so the paper comes back
calibrated after a power cycle — on this phone or any other that defines the
same paper. **Delete** forgets the paper on this phone and tells the meter, which
forgets its calibration too.

## 8.3 Backup & restore

Open **Setup → Backup & restore**. The Data Manager saves and loads two kinds
of file on the phone:

- **Settings**: the dongle's persistent settings, including the paper
  catalogue and calibrations;
- **Session**: the current tool's readings, trims and selections.

A load always shows a preview and asks for confirmation before it writes
anything to the dongle. **Save** writes a text file to the phone (on the page,
it downloads one); **Load** opens one after the preview. A settings file saved
by the app loads in the page and the other way round. The app never silently
restores a file at launch, and the page does not either.

A value typed in the Paper & Filter Editor is sent when you leave the field or
the page, so a settings file saved afterwards carries it.

---

# 9. Saving, loading and storage

## 9.1 What is saved automatically

The dongle persists the paper, the filter brand and grade, the paper
calibrations, the sensor settings, the trims and the burn. The app reads them
on every connection. You do not need to press Save to keep the ordinary
working state.

The app's own view is not a file. Switching tools, rotating the phone or
reopening the app does not lose the dongle's settings because they are on the
dongle.

## 9.2 Settings files

A **Settings** file is a backup of the dongle's persistent state. Use it when
you want a copy on the phone, or when you are moving to another dongle. The
file is a text document; the Data Manager preview shows what it contains before
you load it. The page downloads the file and loads one from the phone's files;
the file can be moved between the app and the page.

A settings backup includes the paper calibrations only when it is saved with
them included. When you restore a file it includes, the restore replaces the
whole calibration group; when it does not, the dongle's own calibrations are
left alone. The preview names what the file holds before you confirm.

## 9.3 Session files

A **Session** file stores the current tool's readings, trims and selections. It
is useful when you want to come back to a print after a break, or when you want
to keep the two readings from a Contrast or Split session.

Loading a session restores the readings and the trims; it does not change the
paper calibration or the paper catalogue unless the file contains those groups.
The preview always says what will be written.

## 9.4 What is kept, and what is not

| Data | Lives on |
|---|---|
| Paper catalogue and per-paper overrides | Dongle |
| Paper calibration | Dongle (and in a Settings file when saved) |
| Filter brand and grade | Dongle |
| Sensor gain, integration, averaging | Dongle |
| Trims and burn | Dongle, per paper and per tool |
| Wi-Fi name, password and radio state | Dongle, in their own store; not in a Settings file |
| Per-unit identity | Dongle chip (eFuse); never in a file |
| Custom papers | Phone/browser; sent to the dongle's RAM on every connection |
| Current readings | Screen's session; not on the dongle after a power cycle |
| Settings and Session files | Phone documents (or browser downloads), only when you save them |
| App or web-page code | Phone |

The dongle does not persist the current readings. If you unplug it, the readings
leave with the screen's session; save a Session file if you need them later.

---

# 10. Calibrating a paper

## 10.1 Before you start

You need:

- a calibrated sensor (chapter 7.3);
- the paper you will print with, at the grade you will print at;
- a test strip and the reference print you are matching;
- a way to measure the light on the strip.

**Make the strip and meter it in white light — no contrast filter in the light
path, and a colour head at zero filtration.** The meter adds the filter's
factor for the grade separately; a filter in the light path at calibration time
would be counted twice.

The paper calibration is one-time per paper **and light source**. A calibration
constant is valid for the enlarger, bulb and light source it was made with; redo
it when you change developer, toner, the light source, or the paper's response.

![Paper calibration: one strip, choose the midtone, enter two numbers](manual/figures/fig-calibration.svg)

## 10.2 Procedure

1. Take the contrast filter out of the light path (colour head at zero).
   Make a test strip with a series of exposures, usually in half or third
   stops.
2. Develop it exactly as you will develop the print.
3. Choose the patch that matches the reference midtone. This is the **known
   time**: the exposure that produced that patch.
4. Without moving the enlarger or its settings, measure the light on that
   patch with the meter, still in white light. This is the **known lux**.
5. Open **Setup → Paper calibration** (or its **Estimate Calibration** card).
6. Enter **Known lux** and **Known time (s)**; send the pair.
7. The dongle multiplies the known lux by the known time to get the paper's
constant. The app confirms
   the constant it read back.
8. Make a print at the meter's suggested time. The print should match the
   reference midtone; if it does not, check the sensor calibration before
   repeating the strip.

## 10.3 What "correct midtone" means

The correct patch is the one that matches the tone you want middle grey to be,
not the one that looks "nice" in isolation. Use the same reference print and
the same viewing light each time. A darkroom's safelight can make a print look
darker than it is; judge under the enlarger's white light or a consistent
viewing light.

## 10.4 Redoing a calibration

Redo the paper calibration when:

- you change developer or dilution;
- you change the paper or anything about the paper's response;
- you change the enlarger bulb, its colour or the light source;
- the prints are consistently off in the same direction;
- you have replaced the sensor or the dongle.

You do not need to redo it for every print, every session, or every filter
change. The filter factor is part of the dongle's table, not the paper
calibration.

## 10.5 Fixed-grade papers

A fixed-grade paper has no variable-contrast ladder. The calibration pair is
still lux and time; the grade is fixed by the paper. The editor and the
calibration page show the fixed grade and make the factor/ISO R fields inert.

## 10.6 A calibration checklist

- Sensor dark calibration done.
- Sensor light calibration done with the enlarger at the working height.
- Paper selected; the strip made and metered in white light (no filter, colour
  head at zero).
- Test strip developed exactly like the print.
- Midtone chosen under consistent light.
- Known lux and known time entered for the right paper and light source.
- The dongle answered with a constant; the screen shows it.
- A confirm print matches the reference.

## 10.7 Worked examples

### Example 1 — the first calibration

You expose a strip in one-stop steps and the 8-second patch matches your
reference midtone. You measure 1.20 lux on that patch. Enter **1.20** lux and
**8** seconds. The dongle stores the product; the Exposure answer for a 0.30 lux
reading is then about 32 seconds.

### Example 2 — a developer change

You change from a paper developer to a warmer, slower developer. The prints are
consistently light. Make a new strip with the new developer, choose the new
midtone patch, and enter the new pair. Do not compensate with the burn; the
burn is for a print that is consistently off for a different reason.

### Example 3 — a fixed-grade paper

The fixed-grade paper's calibration page still asks for known lux and known
time. Choose the patch that matches the reference; the fixed grade is already
part of the paper's response.

### Example 4 — no strip looks right

If no patch matches, check the sensor calibration first, then the developer
temperature and the paper's age. A paper calibration cannot repair a sensor
that is reading the wrong lux.

### Example 5 — a second paper from a reference

If you have a calibrated paper and want a starting point for another, use
**Estimate Calibration**, then make a strip to confirm. An estimate is a
starting point, not a calibration.

---

# 11. The paper and filter database

## 11.1 Where the catalogue lives

The built-in paper catalogue is on the dongle. Neither screen ships a copy. On
every connection the screen reads the dongle's `PAPERS` block: the paper brands,
the paper types and the filter brands. That is why the sheet says **Connect the
meter to list papers** when no dongle is attached.

Custom papers you add (8.2) live on the phone or in the browser, not in the
built-in catalogue; they are sent to the dongle on each connection.

The catalogue includes the paper's filter system, its kind (variable or fixed
grade) and its filter table. The app uses those fields to decide which grades
are offered and whether the Midtones pair is available.

## 11.2 Filter brands

The **Filter brand** rail lists the brands the dongle knows. A brand is half of
the selection: `FILTER brand= grade=`. The brand is shown in the selection bar;
the grade is chosen on Exposure.

The rail offers only the grades the paper's table holds for that brand; a grade
the paper does not have is refused (`no_data`), not priced as "no filter".
Colour-head rows are starting estimates except where a manufacturer's datasheet
gives the value; your own measured override always wins.

## 11.3 Editing a built-in paper

Open **Setup → Filter factors & ISO**. Choose the paper and the
filter, then edit the coefficients:

- **Lengthening Factor**: the paper's speed factor;
- **ISO R Range**: the contrast range;
- **Base ISO P**: the paper's ISO speed.

For a fixed-grade paper, the factor and ISO R fields are inert; the Base ISO P
is editable. **Reset** restores the paper's defaults after a confirmation. The
dongle stores up to 100 filter-grade overrides and 22 Base ISO P overrides.

> [!NOTE] The dongle is the source of truth
> The editor writes to the dongle. Another phone will see the edited paper only
> after it reads the dongle's catalogue again. There is no cloud copy and no
> bundled fallback.

## 11.4 Adding your own paper (Custom papers)

Open **Setup → Custom papers**. Add a paper from a **PAPERS.CSV** file (`P` rows
and their `F` rows — the 7-inch's file format) or **Import…** a
`custom-papers.json`. **Export…** writes one. An id that belongs to a built-in
paper is refused.

The definition belongs to the phone or browser that made it; the app also keeps
the paper's calibration, trims, split pair and editor values. It is sent to the
meter again on every connection because the dongle's custom-paper table is
memory only. The paper's calibration is also kept on the dongle (from firmware
1.1.3), so it is back as soon as the paper is. A custom paper is available on
another phone only after you export and import it there.

---

# 12. Filter factors

## 12.1 What a filter factor is

A filter factor is a multiplier on the exposure: a factor of 2 means one stop
more light. Variable-contrast filters have different factors at different
grades, which is why the grade and the time are linked in the dongle's table.

## 12.2 Measuring your own factor, simply

1. Meter a plain, even grey target without the filter and note the time.
2. Meter the same target with the filter and note the time.
3. Divide the filtered time by the unfiltered time. The result is the factor.

Do this at the grade you actually use. The filter's factor is not a constant
across all grades.

## 12.3 Re-measuring

Re-measure the factor when you change the filter brand, the paper, or the light
source. The dongle's table is the starting point; your own measurement is the
confirmation.

## 12.4 Long exposures

Modern papers lose very little sensitivity at long exposures, so the meter
applies **no reciprocity correction** to the built-in papers: for them the time
is the linear formula's. If your paper's data sheet gives a reciprocity
correction, apply it yourself as a deliberate adjustment to the meter's answer
and note it in the session — not in the paper calibration.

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
