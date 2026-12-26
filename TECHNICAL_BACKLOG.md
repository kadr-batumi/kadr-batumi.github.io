## Final canonical URL alignment (2026-12-26)

Owner manually verified HTTP redirects from all remaining 10 published .html URLs to extensionless final URLs: /en/catalog, /ka/catalog, /en/terms, /ka/terms, /privacy, /en/privacy, /ka/privacy, /personal-data, /en/personal-data and /ka/personal-data. The root /catalog and /terms redirects were previously owner-confirmed. Technical URL references in HTML head metadata and JSON-LD, sitemap.xml and llms.txt were normalized to these 12 extensionless URLs. HTML filenames, visible HTML body, UI, legal content, prices, scripts, navigation, robots and analytics were not changed. Reserved GitHub Pages files remain .html; the clean URLs are Cloudflare canonical targets, and GitHub Pages fallback compatibility is not independently HTTP-tested. No live HTTP or deployment status was independently verified during this change.

## Canonical URL correction (2026-12-26)

Owner confirmed Cloudflare redirects `/catalog.html` to `/catalog` and `/terms.html` to `/terms`. Updated only confirmed root canonical references in sitemap, llms.txt and technical head metadata/JSON-LD. Other .html paths, including EN/KA, were not independently HTTP-verified and remain unchanged. Source files retain .html filenames for GitHub Pages compatibility. No visible content, UI, legal body, analytics, robots or navigation changed. Live HTTP status, alternate-language redirects and deployment still require verification.

## SEO / GEO technical normalization (2026-12-26)

Scope approved by owner: metadata-only and public llms.txt changes; no visible copy, design, prices, cart, legal pages, analytics, robots or seasonal changes.

- llms.txt: concise RU/EN/KA links for existing home, catalog, eight commercial service landings and portfolio; separates Batumi printing from remote digital work. No price duplication. Public Instagram and WhatsApp retained; Threads and Google Maps ownership/redirect verification pending, so they were not asserted as verified identities.
- Home and catalog JSON-LD (RU/EN/KA): stable Organization @id https://kadr.services/#organization; removed misleading city-only areaServed from mixed local/digital organization; added contactPoint, description, knowsAbout and hasOfferCatalog reference. Catalog OfferCatalog uses a shared @id.
- Web development, graphic design and QR-menu JSON-LD (RU/EN/KA): unique localized Service @id; provider references the single Organization; removed Batumi-only areaServed. No unverified country-level areaServed claims were added. Print Service areas remain Batumi.
- Canonical, hreflang, x-default, sitemap, og:url, robots and .html URLs unchanged: live HTTP and Cloudflare redirect verification unavailable. Do not normalize URL formats until actual redirect targets and backup GitHub Pages behavior are verified.
- Metadata titles/descriptions for digital pages remain Batumi-oriented and match current visible page positioning. Revising them to international-only claims without visible copy alignment could be misleading; requires owner decision under no-visible-copy constraint.
- Portfolio/review JS delivery remains unchanged pending owner approval for architecture work.
- Deployment, live HTTP status/Content-Type, real crawler access, full binary/EXIF scan, and Rich Results Test require independent checks. Git source validation is not live verification.

## Final Anti-Slop acceptance checks (2026-12-25)
Status: Stage 4 accepted; Stage 5 cancelled; final project sign-off pending. This is a testing backlog, not authorization to redesign or edit copy.
- P1 verification gap: on real iPhone Safari test portfolio dialog → photo zoom → close → return focus; verify no double close rings, blue dialog outline, size jump, clipped technical tags or background scroll leak.
- P1 verification gap: on RU/EN/KA test catalog calculator, quantities, cart persistence, totals and WhatsApp checkout preview without sending; consent accept/reject/revoke and GA4 consent gating.
- P2 verification gap: browser widths 320/375/390/430/768/1024/1440/1920; overflow, table readability, navigation, keyboard focus-visible, contrast, reduced motion and modal geometry.
- P2 verification gap: published CSS/JS cache consistency, internal links, canonical/hreflang, sitemap, robots, llms, JSON-LD, analytics and noindex basket; verify live Cloudflare deployment separately from main commits.
- P2 verification gap: run Lighthouse in a browser for mobile/desktop, record actual scores and LCP/CLS/INP only if measured. Inspect missing images, lazy loading and network failures.
- P2 seasonal check: confirm promotions expire at 2027-01-01 00:00 Asia/Tbilisi and decorative expiry remains unchanged; do not disable early.
- Pre-existing separate issue: image GPS metadata review requires its own authorization; do not modify assets in this audit.

# Technical backlog

## Legal documents follow-up, 2026-12-20

1. **Canonical URLs and Cloudflare Pages redirects**
   - Audit the site-wide relationship between `.html` URLs, redirect targets, canonical tags, hreflang and `sitemap.xml`.
   - Do not change the URL architecture until there is one approved canonical URL policy.

2. **Manual iPhone and Safari acceptance**
   - Test the legal pages at mobile widths, including long Russian, English and Georgian text, language switcher, footer, Cookie settings and contact links.
   - Test core site flows separately: home, catalog and basket.

3. **Professional review limitations**
   - Obtain professional legal review of the published documents, including personal-data, cross-border processing, Russian and Georgian compliance, tax and migration implications.
   - Obtain Georgian translation review by a native speaker or professional translator.

## Hosting architecture

- Primary public host: Cloudflare Pages.
- Active backup host: GitHub Pages.
- Cloudflare Email Obfuscation remains enabled and must not be disabled as part of this backlog.

## Stage 2 manual iPhone acceptance (2026-12-24)

After CDN refresh, test RU/EN/KA at 320/390/430px and, where possible, tablet 768px and desktop 1440px:
1. `/`, `/en/`, `/ka/`: opaque sticky header, language switcher, mobile menu, seasonal garland, no overflow or unexpected focus ring after tap.
2. `/catalog.html`, `/en/catalog.html`, `/ka/catalog.html`: calculator dialog close button, format/material/side choices, quantity presets and price; confirm cart add still works.
3. `/basket.html`, `/en/basket.html`, `/ka/basket.html`: quantities, totals, drawer/modal close, disabled buttons and checkout flow.
4. `/portfolio/`, `/en/portfolio/`, `/ka/portfolio/`: filters, case modal, photo zoom, close cross (one circle), touch targets and scrolling.
5. `/web-development/`, `/en/web-development/`, `/ka/web-development/`: CTA, pricing presentation, typography and no horizontal scroll.
6. `/terms.html`, `/en/terms.html`, `/ka/terms.html`: language links, cookie consent controls, long-text wrapping, footer.
7. Enable iOS Reduce Motion; verify seasonal motion and navigation. If a hardware keyboard is available, Tab through modal controls and verify a visible focus state.

The web tool could not fetch `https://kadr.services/` or `/style.css?v=36`; this is an inspection limitation, not evidence of a production outage. Do not mark live CSS or Safari as tested until independently confirmed.

## Stage 3 home visual acceptance (2026-12-24)

Check `/`, `/en/`, `/ka/` at 320, 390, 430, 768 and 1440px: hero H1 wrapping, image balance, copy measure, seasonal garland/snow, icon focus, section spacing, six print links in the first group, two digital links in the second group, image crops, 2-column mobile grids, CTA and footer. Verify Georgian wrapping and no horizontal scroll. Use keyboard Tab and iOS Reduce Motion when possible. Live publication and browser rendering remain unverified.
