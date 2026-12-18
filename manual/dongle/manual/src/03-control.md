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
browser's storage with its calibration pair. It is sent to the meter again on
every connection, because the dongle's custom-paper table lives in RAM only.
**Delete** forgets the paper on this phone and tells the meter; the meter's copy
is only ever in RAM.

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
the paper's calibration, trims, split pair and editor values, while the page
keeps the definition and its calibration pair. It is sent to the meter again on
every connection because the dongle's custom-paper table is memory only. A
custom paper is therefore available on another phone only after you export and
import it there.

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
