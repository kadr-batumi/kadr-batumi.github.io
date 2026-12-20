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
