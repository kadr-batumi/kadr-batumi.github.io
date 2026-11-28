# KADR — maintenance guide

The main branch is the canonical source. Static HTML/CSS/JS on GitHub Pages; no build step.

- index.html: homepage
- catalog.html: catalog and cart interface
- products.js: product data; verify prices against https://docs.google.com/spreadsheets/d/1nSzupuFxqx2JImjR7eXQmKTP2uWS6wok9hXCI23-n4k/edit before changing
- cart.js: cart, quantities, discounts, WhatsApp checkout
- style.css: shared design
- consent.js: privacy preferences; analytics must remain disabled until configured and consented
- legal.css and terms*, privacy*, personal-data*: legal pages in RU, EN, KA
- legal/*.md: corresponding legal source texts; keep synchronized
- assets/: brand images; root icons and manifest: site identity

Before edits, fetch current files and their SHAs. Preserve existing functionality and data. Use commits with descriptive messages; never force push. Check local links, JS syntax, mobile Safari layout, cart totals and WhatsApp checkout after relevant changes. Do not claim tests not performed. Do not add paid services or publish customer data. Legal translations require professional review. Google Analytics configuration and real-device QA remain pending at baseline v0.8.

Site: https://kadr-batumi.github.io/
