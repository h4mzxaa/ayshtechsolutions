---
published: false
---

# AyshTech Solutions website optimization report

Completed 10 December 2026. The ZIP opens at the publishable root, with `index.html`, `projects.json`, `robots.txt` and `sitemap.xml` together. All testing used a local static HTTP server.

## Local Lighthouse results

| Profile | Performance | Accessibility | Best practices | SEO | LCP | CLS | Total blocking time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | 90 | 96 | 100 | 100 | 2.6 s | 0.002 | 310 ms |
| Desktop | 100 | 96 | 100 | 100 | 0.7 s | 0.001 | 30 ms |

Lighthouse 12.8.2 ran in headless Chromium 140 with a fresh profile, using standard simulated mobile throttling and the desktop preset. Scores describe one run per profile of the delivered homepage. Total blocking time is a lab measurement. Field INP and real-user Core Web Vitals require traffic measurements. The local server's compression and cache headers differ from those supplied by a hosting service.

## Search and sharing

- The homepage title and description identify the developer, responsive web design, landing pages, website redesign and the target audience. The document declares English, the brand author, the original navy theme color and a single HTTPS, non-www canonical. The favicon set, viewport and UTF-8 declaration are present.
- The homepage, its explicit `index.html` URL and all navigation fragments describe the same document. Only the canonical homepage is in the sitemap. Its last-modified date is the source revision date. The CV PDFs and JSON catalogue are resources, and the four project demos belong to external websites.
- The separate `/portfolio/` directory contains the Daniel Rhodes demo template. It remains reachable and crawlable with `noindex, follow`. Its sample project and profile destinations are labelled unavailable. The sitemap and social metadata use the canonical origin. HTTP and www redirect behaviour depends on the public host.
- Organization, WebSite and Service JSON-LD use linked IDs, published brand details and the supplied target markets. No personal credentials, office locations, ratings or testimonials were added to the schema.
- The JPG at `images/social/ayshtech-og-image.jpg` is 1200 × 630. It uses the supplied logo, a blue glass browser illustration and the tagline “Responsive web design & development.” Open Graph and X card metadata are in the initial HTML, including absolute image URLs and alternative text. The JPG was decoded, inspected and checked against both sets of tags.

## Assets and performance

| Requested image set | Original bytes | Optimized bytes | Reduction |
| --- | ---: | ---: | ---: |
| Hero, full width | 822,326 | 163,932 | 80.1% |
| Hero, portrait crop | 822,326 | 90,712 | 89.0% |
| Four project previews, 1440 px | 5,201,793 | 374,696 | 92.8% |
| Four project previews, 720 px | 5,201,793 | 140,626 | 97.3% |

The table compares image payloads. Each browser selects one candidate per image. The original PNGs and JPEG remain in their existing locations as backups. The current homepage requests the WebP assets.

The hero and header logo receive high priority. The project template lazy-loads screenshots with dimensions from the JSON records. The footer logo remains lazy. Locally served Inter and Space Grotesk, together with the Font Awesome glyphs used by the supplied pages, replace external font and icon stylesheets. The shared font assets can be reused from the browser cache. Licenses are included in `fonts/`. No runtime package installation is needed.

Scroll navigation reuses element references. Scroll and pointer work is scheduled at most once per animation frame. The original typing, parallax, hover and reveal effects remain available. Reduced-motion preferences suppress nonessential motion.

## Accessibility and design

The homepage has one H1, a main landmark, a keyboard skip link, labelled navigation, visible keyboard focus and a stable accessible name for the animated subtitle. Project links include the project name for screen readers. Informative screenshots have specific alternative text. Decorative icons and the hero background are excluded from screen-reader narration. Contact fields retain their labels, validation and feedback, with autocomplete added to name and email.

The existing horizontal CV layout clipped its controls on narrow screens. At widths up to 660 CSS pixels the controls now stack inside the same card. At 390 px the card width stayed at 342 px and the height increased to show both controls. The checked desktop and tablet components retained their layout, original color palette, font families and CSS type sizes. In the local visual comparison the desktop hero title measured approximately 3 px narrower with the bundled font than with the source page's local font fallback.

Default muted footer text measured about 3.7:1 against its background. WCAG AA calls for 4.5:1 for normal-sized text. The original default palette is preserved, and a higher-contrast operating-system preference is supported. The automated high-contrast check reported no color-contrast violations in its tested state. The default theme still has a contrast finding.

## Verification

| Area | Observed result |
| --- | --- |
| Static entry points | Homepage, legacy page and repository-style subdirectory served successfully. All active local HTML paths, anchors and CSS resource paths resolved. |
| Catalogue | Four supplied cards appeared in JSON order. Screenshots decoded, navigation targets matched the catalogue and the pre-existing 220 px image area was retained. Empty and malformed data showed their fallback states. An additional record without the new optional image fields still rendered. |
| Navigation and interaction | Keyboard skip, Escape, mobile menu, section links, hero typing and parallax, scroll reveals, skill bars, back-to-top, CV viewing path and PDF download passed. The archive's initialization-order error was repaired. |
| Responsive layout | Chromium tested at 320, 375, 390, 768, 820, 1024 and 1440 CSS pixels. Page width matched the viewport and the inspected form, navigation and CV controls fitted. |
| Form | Source comparison verified the original Web3Forms key and submission handler. Required-field focus, payload, rejection, draft retention, retry, success and reset were exercised with intercepted responses. No test email was sent. The separate archive form identifies itself as a demo. |
| Metadata | XML parsed with the sitemap namespace. The robots parser found the sitemap and allowed the archive crawl. JSON-LD parsed. Open Graph and X card tags referenced the correct JPG, and the canonical matched the sitemap and sharing URL. |
| Links | Twelve of thirteen unique external homepage and project destinations returned HTTP 200, including all four live demos and all four repository pages. LinkedIn returned HTTP 999 to the automated request. Social account ownership and signed-in behaviour were outside the HTTP check. |
| Browser quality | Both JavaScript files passed syntax checks. No application console or uncaught JavaScript errors occurred during the final functional checks. |

## Remaining manual checks

1. Open the LinkedIn profile in a regular browser to verify its destination. Review the existing bracketed education and location text before publishing. These supplied personal details were left as written.
2. Once you manually publish, confirm the public homepage, public JPG and sitemap are reachable on the intended domain. Check the HTTP and www variants in a browser. Use the public URL to inspect social previews and Search Console coverage.
3. Send a real contact message and confirm receipt in the intended inbox. The local tests cover the client request and response handling. Inbox delivery requires a real submission.
4. If full default-theme AA contrast is required, authorize a change to the muted-text color and retest. Field performance can be assessed once sufficient real-user data exists.

## File manifest

### Created files

- `css/fonts.css`
- `fonts/FontAwesome-LICENSE.txt`
- `fonts/Inter-OFL.txt`
- `fonts/SpaceGrotesk-OFL.txt`
- `fonts/fa-brands.woff2`
- `fonts/fa-solid.woff2`
- `fonts/inter.woff2`
- `fonts/space-grotesk.woff2`
- `images/banner/hero-banner-1376.webp`
- `images/banner/hero-banner-896.webp`
- `images/banner/hero-banner-portrait.webp`
- `images/logo/ayshtech-logo-360.webp`
- `images/logo/ayshtech-logo-720.webp`
- `images/projects/aurelia-hair-atelier-1440.webp`
- `images/projects/aurelia-hair-atelier-720.webp`
- `images/projects/health-care-1440.webp`
- `images/projects/health-care-720.webp`
- `images/projects/nexora-properties-1440.webp`
- `images/projects/nexora-properties-720.webp`
- `images/projects/oceangate-1440.webp`
- `images/projects/oceangate-720.webp`
- `images/social/ayshtech-og-image.jpg`
- `portfolio/images/banner/hero-banner.webp`
- `robots.txt`
- `sitemap.xml`

### Modified files

- `IMPLEMENTATION-REPORT.md`
- `css/style.css`
- `cv/README.txt`
- `index.html`
- `js/script.js`
- `portfolio/css/style.css`
- `portfolio/index.html`
- `portfolio/js/script.js`
- `projects.json`

The original project subdirectories and source-image backups are included. No deployment, repository, DNS, workflow or hosting configuration was changed.
