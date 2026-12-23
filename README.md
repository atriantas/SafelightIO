# DarkroomMeter — single-page site

Open `index.html` in a browser. Images live in `assets/` and are referenced relatively. The **Manual** menu in the header and the footer both open the manual tree under `manual/`: `manual/MANUAL.html` picks between the 7-inch and dongle editions, and each edition carries its own HTML, PDF and Markdown. The root `MANUAL.html` is kept as the legacy 7-inch link and mirrors `manual/7-inch/`.

The canonical home is **https://www.darkroommeter.com/**, hosted on Hostinger — the canonical, OG and twitter URLs, JSON-LD `url`/`image` values, `sitemap.xml` and `robots.txt` all use it. The supplied horizontal lockups are the header logos — `assets/HeaderLogoBlack.webp` on paper and `assets/HeaderLogo.webp` in the safelight room; `favicon.png`, `apple-touch-icon.png` and `logo-512.png` are derived from the same icon set.

## Hosting

The live site is at **https://www.darkroommeter.com/** on Hostinger (shared hosting, `public_html`). Upload the published site, not the repo's working files:

- `index.html`, `404.html`, `.htaccess`, `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, `favicon.ico`
- `assets/` and `manual/`
- `update/` — the USB firmware updater page: `index.html`, `updater.js`, `releases.json` and the signed `.sfw` package it lists
- `app/` — how to install the Android app. It links to the tester group, the Google Play test and `assets/DarkroomMeter-Android.apk`, which must always be the universal APK signed by Google (Play Console › Downloads). Rewrite it when the app is public on Google Play; `.htaccess` sends the retired `assets/DarkroomMeter_Dongle.apk` address here
- `privacy/` — the privacy policy; Google Play and the Android app link to it, so its URL must not change
- `terms/` — the terms of service; linked from the Play trader declaration, so its URL must not change
- the root `MANUAL.html`, `MANUAL.md` and `DarkroomMeter — User Manual.pdf` (legacy 7-inch links)

The root `.htaccess` does the hosting-side work: https + `www` canonical redirects, `/index.html` → `/`, the branded 404, gzip, cache headers, MIME types, a few security headers, and blocking `.git` and working notes. HTML always revalidates, so a new upload goes live at once; images and video cache for 30 days and CSS/JS for 7 days — assets keep their names, so add a query string if you replace one.

Hostinger side: keep the SSL certificate active for both the `www` and bare domain, point `www` at Hostinger, and redirect `darkroommeter.com` to `www.darkroommeter.com`. Then verify the domain in Search Console and add a GA4 data stream for it (the old GitHub Pages URL is not the same site).

## Design rationale

**Sell the reading, not the software.** The page opens with the instrument at the easel, then immediately works a real manual example on the firmware's own model: 2.84 lux at Zone VI → 3.41 lux as a Zone V equivalent (Ilford MG Cooltone, grade 3, ISO R 80) → the 2.5× filter factor → 9.2 s, still under the 30 s reciprocity threshold so no correction is applied. That plate is the argument in miniature, and it gives the headline ("Darkroom meter that ends the test strips") something concrete to stand on. The headline explains the device and the keyword lives where search actually reads it: "digital darkroom exposure meter" in the eyebrow directly above, and "darkroom exposure meter" in the title tag, the meta description and the Product category.

**The dongle is the instrument.** The Android Wired Dongle leads wherever the page has to choose: the hero copy and its call to action, the first card in the pair band, the phone buy bar, the closing block, the specs caption and the manual and firmware menus. The 7″ touchscreen is the standalone alternative — same five tools, its own screen and battery, €260 against the dongle's €120. Keep that order when editing; it is the reason the page opens on €120.

**A darkroom document, not a SaaS landing page.** Warm fiber-base paper surfaces, clean matte white cards, near-black ink, a single Safelight Red accent with warm amber on hover, an editorial serif for headlines, and monospace for every number. The tools chapter flips to dark, the way the room does when printing starts. No gradients-as-decoration, no stock photography, no testimonial theatre.

**Evidence in the order a printer asks for it.** The eight clips → the five tools → one test strip → craft and trust → "will it fit my darkroom?" → calibration → specifications → objections. The tutorials sit first on purpose: watching one clip explains the meter faster than any paragraph, and the tools chapter then explains what was on the screen. Compatibility is a ledger, not a logo wall, and the paper list opens on demand. The pair band closes with a pointer to it, so "will it fit my enlarger" is answerable from the decision rather than 7,000 pixels later. Fixed-grade behaviour and derived filter data are stated plainly, including the `~` convention.

**Conversion without clutter.** The starting price sits in the hero and again, larger, at the buy block, and the buy block names both instruments with their own prices instead of sending a convinced reader back to a shop listing. Each pair card carries the same four comparison rows with the price first, so the two options line up across the gutter. The trust line is factual: handbuilt in Greece, ships in 3–5 working days, 14-day returns, ships to Europe, South America, Canada and Asia, direct support. Checkout is hosted by Ko-fi; the page makes no claim about tax.

**The wedge is the instrument.** Between the hero and the tools sits a live eleven-step wedge — actual paper tones from blocked black to bare base, with a bracket marking the Zones II–VIII where texture survives. A probe can be dragged across it, tapped, or stepped with the arrow keys; the readout below prints the zone and its exposure multiple against Zone V, computed the way the firmware does it: 10^((ISO R/100) × (zone fraction − Zone V fraction)), so the ladder follows the paper's range and is neither linear nor symmetric. Zone V is ×1.00 on every paper and every grade; at MG Cooltone grade 3, zone VIII is ×0.63 and zone 0 is ×3.44. A zone is a place on the print, not a stop of exposure. It is an ARIA radiogroup, so the same control works on a phone and at a keyboard, and the needle is the page's only accent in that viewport. The idea was taken from the current Cyanowood page's zone strip and rebuilt: hard-edged steps, a printable-range bracket, a physical probe, and copy that explains the system instead of decorating around it. The tone swatch beside the readout is painted from the selected zone, so the square really is the zone's tone.

**The room has a safelight.** A small wall fixture with a pull cord hangs in the bottom-left corner. Pull it and the page goes darkroom-dark: paper becomes shadow, photographs take the lamp's tint, and the accent turns into the bulb. It is a real toggle — persisted, keyboard-operable, and reduced-motion aware — and every surface, border, and text token is re-derived in the safelight palette rather than simply inverted. Touch cannot hover, so on a phone the "Pull the cord" pill is always showing, anchored to the lamp's right edge so it never leaves the viewport. The footer mentions it; the cord is the reward.

**One test strip, five tools.** Instead of five stacked articles, the chapter opens on a test strip: five exposed patches running paper-white to near-black, the density order a printer reads at the tray. Each patch is stamped with the tool's name and the number that tool returns — 2.84 lux, ΔEV 3.68, 36.4 s, a 40×30 grid, factor 2.50 — so the whole instrument is legible in one glance, before any scrolling. The patches are ARIA tabs: click, tap, or step with the arrow keys and one tool is exposed at a time, the accent needle sliding to the chosen patch while its plate develops below in a short blur-to-sharp pass and the patch takes a safelight underline. Nothing autoplays; the reader chooses the exposure. The chapter costs a fraction of its former scroll while the strip still holds all five capabilities. On phones the strip becomes a horizontal scroll-snap rail and the chosen patch is centred as it changes. The blur-to-sharp develop pass runs once, on the first reveal; switching tabs after that moves the needle and the underline but does not re-animate the plate the reader just asked for.

**Teach the workflow, not the chrome.** The tool figures are not screenshots or invented device mockups. Each is a dark instrument plate cut into the chapter — same near-black base, hairline grid, and mono labels — with a graphic built for its own calculation rather than one repeated skeleton: a two-stop chain over a Zone V track; a shadow-to-highlight ramp with a graded scale; a split bar that encodes the soft/hard share of light; a live easel grid with clipping bands, a Zone V column, and a ten-zone histogram; and an override scale comparing built-in and measured factors. Numbered steps follow, ending in the value the plate returns. The diagrams are kept deliberately shallow — one glance each — so a single panel reads without a scroll while the detail lives in the steps. The plates were rebuilt from the manual's tool sections, so the sequence matches what a printer does at the easel — and their palette is derived from the chapter's own ink, so they hold together when the safelight goes on. They also reflow to a single column at phone width, where a 1800 px screen photograph would not, and where a drawing still needs more width than the screen has, the drawing pans inside its own box at full label size rather than being shrunk back into illegibility.

**The instrument, moving.** Nine clips sit on the dark chapter's ink, opening with a tour of both devices and the five tools, then the walkthroughs in the order a printer meets them — connect, sensor, paper, then the tools — each framed at 9:16 with a poster frame and a single play control, so the section reads as evidence rather than a video wall. Only one plays at a time, and a finished clip returns its frame to the poster. A counter and a pair of hairline arrows in the ledger bar above the row step through them; the row is a scroll-snap track at every width (three across on desktop, two at tablet, a peeking single column on phones), so more clips can be appended without touching the layout. The footage was shot in a working darkroom and supplied with the project; nothing was staged or re-shot. Each clip runs the whole job, from the first tap to the number it returns, and ends on the print it made.

**The bench as a pile of prints.** Craft is shown the way a printer keeps evidence: seven supplied photographs in a loose stack of instant prints, captioned as numbered frames ("No. 01 The first reading"). Clicking the top print lifts it, swings it aside, and sets it on the back of the pile; a horizontal trackpad swipe or the arrow buttons do the same, so the pile keeps turning without leaving the page — vertical scrolling always belongs to the page, never to the deck. The fourteen image layers are only promoted while the stack is near the viewport. The physics are deliberate — a small rotation per depth step, layered shadows, and a flight path that clears the pile before settling — and the whole deck is a focusable group with arrow-key control, a live frame count, and an instant, non-animated path when reduced motion is requested. No carousel chrome, no dots: the prints are the interface.

**The header is the instrument panel.** A sticky, mostly transparent rail keeps the black DarkroomMeter mark, the section links (the first of which is the two-product decision), the manual, firmware and Instagram utilities, and the buy action within reach. The buy action is the same serif primary button as the hero and the closing block, held at rail scale — one buying action, one treatment. Above 1330px the utility links carry their labels; below that they are icons only, and at 1000px and under the whole rail folds into the menu button, where the phone buy bar takes over. Its ground is only 30% opaque, so the page reads through it until content scrolls beneath the blur; over the dark chapters the rail and every control flip to cream. The mark swaps to its cream file in safelight mode so it never disappears into the dark, and a hairline shadow appears only once the page has moved. On narrow screens the same controls move into the menu sheet with full-size touch targets, and because that leaves the rail without a purchase action on a page that is twenty screens tall, a fixed bar above the safe-area inset carries both products and their prices. The bar hides while the sheet is open, and the safelight lamp lifts clear of it.

**Discipline about facts.** Copy is anchored to the manual. Dimensions, weight, and battery runtime are explicitly not claimed. The page is a single self-contained HTML file with local images, responsive layouts, native `details` disclosures, keyboard focus styles, reduced-motion support, and accurate Product/FAQ structured data.

**Type that travels with the file.** Headlines are set in Fraunces at the 72 pt optical size; the darkroom notes and instant-print captions are Caveat. Both are embedded as base64 data URIs in the stylesheet, because browsers refuse to load local font files over `file://` and a linked `@font-face` silently falls back to Georgia. Body copy and numerals use the host system's own sans and mono stacks: those are the only two families shipped, and a stack that names an unembedded family just produces a silent Arial fallback. Nothing on the page is set below 10px. Numbers stay monospace. The handwritten line is used only where a printer would actually scrawl — a lens note, a pulled test strip, a paper reminder — never for body copy, and the manual itself is the only place a claim can come from.

## Colour tokens

The palette lives in `:root` in `index.html`; the safelight room re-derives every token in `html.safelight`.

| Token | Light | Role |
| --- | --- | --- |
| `--bg` | `#F7F6F2` | Primary background — Warm Fiber-Base Paper |
| `--surface` | `#FFFFFF` | Surface / cards — Clean Matte White |
| `--border` | `#DCD9D0` | Borders / dividers — Subtle Paper Edge |
| `--fg` | `#141414` | Primary text — Dmax Rich Black |
| `--muted` | `#5C5C57` | Muted text — Midtone Grey |
| `--accent` | `#C92A2A` | Safelight Red — buttons, active states, badges |
| `--accent-hover` | `#F59E0B` | Warm Amber — hover borders, washes and fills |

`--surface-warm`, `--border-soft`, `--fg-2`, `--meta`, `--accent-hover-on` and `--accent-hover-ink` are supporting derivatives of the same palette; the contrast notes sit beside the tokens.

## Video files

The page plays `assets/video/*.mp4`: H.264 High profile, 720 × 1280, 30 fps, 4:2:0, AAC 48 kHz, `+faststart`, 1.7–6.7 MB each. The supplied exports were HEVC Main 10, which Safari decodes but Chrome, Firefox and most Android browsers do not, so each was re-encoded once; the poster frames are JPEG stills from the same clips, except the opening tour, whose poster is the supplied title card. The source exports stay out of the repository — only `assets/video/` is served.

| Slot | Page file | Source export | Poster at |
|---|---|---|---|
| 01 Devices and features | `assets/video/features` | `DarkroomMeter_Features.mp4` | supplied thumbnail |
| 02 Connect | `assets/video/connect-android` | `DarkroomMeter_Omni_Connect_Android.mp4` | 6.0 s |
| 03 Sensor calibration | `assets/video/sensor-calibration` | `DarkroomMeter_Omni_Calibration.mp4` | 34.0 s |
| 04 Paper calibration | `assets/video/calibrate-paper` | `DarkroomMeter_Omni_Calibrate_Paper.mp4` | 40.0 s |
| 05 Exposure | `assets/video/exposure` | `DarkroomMeter_Exposure_Analyser.mp4` | 31.3 s |
| 06 Contrast | `assets/video/contrast` | `DarkroomMeter_Contrast_Analyser.mp4` | 45.6 s |
| 07 Split Grade | `assets/video/split-grade` | `DarkroomMeter_SplitGrade_Analyser.mp4` | 58.8 s |
| 08 Virtual Proof | `assets/video/virtual-proof` | `DarkroomMeter_Virtual_Proof.mp4` | 45.6 s |
| 09 Enlarger mode | `assets/video/enlarger-mode` | `DarkroomMeter_Virtual_Proof_Enlarger.mp4` | 28.8 s |

To add a clip, export H.264 (not HEVC, not 10-bit) and run:

```
ffmpeg -i export.mp4 -map 0:v:0 -map 0:a:0 \
  -c:v libx264 -preset slow -crf 23 -profile:v high -level 4.0 -pix_fmt yuv420p \
  -c:a aac -b:a 128k -ac 2 -movflags +faststart assets/video/name.mp4
ffmpeg -i export.mp4 -ss <seconds> -frames:v 1 -vf scale=720:1280 -q:v 4 assets/video/name.jpg
```

Then add one `<figure class="reel">` to `#reel-track` in `index.html` with the new title, subtitle, duration badge and poster. The counter picks up the new total by itself.
