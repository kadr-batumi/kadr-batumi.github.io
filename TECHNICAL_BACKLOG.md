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
