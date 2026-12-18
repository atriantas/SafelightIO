# SEO notes — DarkroomMeter landing page

The page's canonical home is https://www.darkroommeter.com/ (served from this repo,
hosted on Hostinger). The absolute URLs live in four places and must be changed
together.

## What the page targets

| Priority | Query | US/mo | Where it lives |
| --- | --- | --- | --- |
| Money page | `darkroom printing` | 720 | `<title>`, `<h1>`, lead, OG card |
| Best asset | `darkroom test strips`, `test strip darkroom`, `darkroom test strip` | 110–140 each | “Test strips, and what the ladder costs” section |
| Top of funnel | `what is a test strip`, `test strips photography` | 110–140 | first note of that section |
| Supporting | `darkroom setup`, `darkroom paper`, `ilford multigrade filters`, `darkroom enlarger` | 140–1900 | compatibility ledger, setup steps, paper list, filter editor |

Deliberately **not** in titles: `darkroom light meter` (no Ads volume),
`enlarger light meter` (1/mo), `darkroom exposure meter` (10/mo), `split grade
printing` (1/mo). They describe the product perfectly and nobody types them —
they belong in body copy, which is where they are.

## Changed in the SEO pass

- **Canonical fixed.** It pointed at `https://www.cyanowood.com/lightmeter`,
  which returns 404. Now self-referential, with `og:url` and `Product.url`
  agreeing. This was the bug that could keep the page out of the index entirely.
- **Title and description** now lead with `darkroom printing` + `test strips`
  (51 / 144 characters).
- **H1** is `Darkroom printing, one reading.` — keyword first, same voice.
- **New section** `#test-strips`: one H2 and three H3s on what a test strip is,
  why one is rarely enough, and the one-reading alternative. ~230 words.
- **Compatibility H2** now names the enlarger as well as the darkroom.
- **Product schema** gained `image` (required for product rich results), `sku`,
  `itemCondition`, and a self URL. Organization gained a `logo`.
- **Social cards**: 1200×630 `assets/og-darkroommeter.jpg`, `summary_large_image`,
  dimensions and alt text declared.
- **Favicon** + apple-touch-icon.
- **Images**: WebP (3.89 MB of PNG → ~0.29 MB), `loading="lazy"` below the fold,
  hero preloaded with `fetchpriority="high"`. Width/height kept, so no CLS.
- **Firmware links fixed**: they pointed at `assets/…uf2`, which 404s; the file
  is at the repo root.
- **sitemap.xml** and **robots.txt** added; they now sit at the domain root,
  where robots.txt takes effect.
- **Footer** links to the Shopify product page, so the two pages stop competing
  silently.

## The domain (www.darkroommeter.com)

The canonical home is `https://www.darkroommeter.com/`. These absolute URLs all
point there and must stay in agreement:

1. `<link rel="canonical">`
2. `og:url`
3. `og:image` and `twitter:image`
4. `Product.url` and every entry in `Product.image[]`
5. `sitemap.xml` → `<loc>` and `<lastmod>`
6. `robots.txt` → `Sitemap:` line

The old `atriantas.github.io/DarkroomMeter/` URLs were the previous home. If they
are still live, keep them redirecting (301) to the new domain; otherwise fix any
links that still point at them. Hosting-side rules (https + www, `/index.html` →
`/`) live in the root `.htaccess`; `CNAME` is gone because the domain is on
Hostinger.

## Two products, dongle first

The page sells two forms of the same meter and the USB-C dongle is the lead
product: it opens the hero copy and the hero CTA, it is the first card in the
pair band, the primary button in the phone buy bar and in the closing block, and
it comes first in the specs caption, the manual menu, the firmware menu and the
`@graph` order. The 7-inch touchscreen is the standalone alternative.

Each form has its own Ko-fi link and its own `Product` node with its own price
(€120 dongle, €260 touchscreen) — one Offer carrying two prices would not be
valid. The title stays device-neutral (`darkroom printing`); the meta and social
descriptions name the dongle first, then the 7-inch.

Downloads are live: the header **Firmware** menu now lists both UF2s and links
the update guide, the footer lists both firmware files and the APK, and the FAQ
answer about the phone links the Android app (`DarkroomMeter.apk`, 13 MB). The
dongle manual still says firmware 0.11 while the file is named v1.0, so the
download is labelled without a version until the two agree.

## Still missing

- **Search Console.** Verify `https://www.darkroommeter.com/` with the
  HTML-file method (the prefix works), submit `sitemap.xml`, and check coverage
  after a week. Without it there is no way to see which queries the page earns.
- **Analytics.** The page loads Google Analytics (`G-GDYVRYCJWP`) and, on top of
  the pageview, `assets/analytics.js` reports `scroll_depth` (25/50/75/90/100),
  `section_view` and `section_dwell` (which of the twelve sections were read, in
  what order, for how long), `buy_click` (with `product: dongle | seven-inch`),
  `download_click`, `manual_open`, `outbound_click`, `jump_click`, `faq_open`,
  `reel_play` / `reel_complete` and `ui_toggle` (the safelight lamp). Each event
  carries the `data-od-id` of the element that fired it. The parameters are only
  visible in reports once registered as custom dimensions in GA4 → Admin →
  Custom definitions; until then use Realtime and DebugView. Search Console still
  carries the query data that matters.
- **No backlinks.** One link from each Ko-fi product page to this page (and the
  one added here in the footer) is the cheapest first citation.
- **Hosting (Hostinger).** The domain root is ours now: `robots.txt` and
  `sitemap.xml` sit at the root and `.htaccess` sets the canonical https/www
  host, caching, compression, security headers and the 404 page. Confirm the SSL
  certificate covers both `www.darkroommeter.com` and `darkroommeter.com`, and
  that the bare domain redirects to `www`. Verify the new domain in Search
  Console and add a GA4 data stream for it.
- **Thin product pages.** The Ko-fi listings carry a short description; if they
  are meant to rank too, they need the manual's detail, not a summary.
