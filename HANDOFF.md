# KADR WEB — handoff

## Current architecture
- Static GitHub Pages, main branch, RU/EN/KA. Shared products.js, localized cart.js and navigation.js, shared footer and portfolio components. Public URL https://kadr-batumi.github.io/.
- Canonical price source: https://docs.google.com/spreadsheets/d/1nSzupuFxqx2JImjR7eXQmKTP2uWS6wok9hXCI23-n4k/edit. Business-card tab: gid=1400000013. D-023 verified 2026-12-08 in project decision registry.

## Latest change: business cards D-022/D-023 (2026-12-08)
- Four variants (BUS, BUS-MAT-300-2S, BUS-GLS-240-1S, BUS-GLS-240-2S), 90×50 mm, materials CARD-300 and A4HEAVY, one/two sides. One catalog card in each locale; 45 product records, 42 visible catalog cards. Design separate, straight cutting included. Prices for other product records unchanged.
- kadrBusinessTotal calculates exact control totals and linearly interpolates total tetri for 10–1000. Larger runs are quote-only; smaller runs cannot be created and legacy drafts block checkout until corrected. No auto repricing of agreed external orders.
- kadrReadCart migrates legacy BC and BUS-GLS-200-1S/2S in memory, preserving quantities and showing review notice on legacy drafts; canonical key takes precedence on alias conflict. New writes use canonical IDs. Deep links select appropriate variant. Existing same-variant catalog selection updates its quantity; other variants can coexist.
- Cart displays full configuration and totals, WhatsApp includes canonical SKU/material/sides/quantity; quote-only lines omit price and are excluded from fixed total and packaging eligibility. Navigation drawer cache and dependent HTML updated to v97; new dedicated UI/CSS v1.
- QA: 12,000 pricing/cart assertions in mock DOM across three languages, 30 UI event assertions, JS syntax checks; live tariff grid checked against D-023. Run both tests with Node. No real-device Safari/Android/desktop rendering, actual WhatsApp send or production deploy verification yet.
- Production limitations: verify 300 g/m² feeding, 10-up layout with margins/bleed, back-side print quality and alignment, 500–1000 cutting time and NARSURN stock. No public internal cost values. Do not change other tariffs.

2026-12-08 UI refinement: compact standard catalog tile with Calculate button; native responsive dialog, radio choices for 240/300 g/m² and one/two sides, compact quantity presets, closes after cart update. Preserve D-023 pricing and SKU logic. 12,000 pricing/cart checks and 36 mock UI event checks passed. No visual device verification yet.

## Calculation card reference (2026-12-08)
- Business cards are the approved visual reference for future configurable catalog items: ordinary compact preview, Calculate button, centered responsive native dialog, static heading initial focus without outline, geometric close icon, round radio options, quantity presets/manual input, full-run total and primary add/update action. Existing configuration displays localized green check and short Already in cart status, not a quantity reminder. Preserve keyboard-visible focus on interactive controls, avoid pointer halos, keep localized labels wrapping, and verify small mobile screens and desktop. Reuse the pattern, not business-card-specific tariffs. RU/EN/KA must stay in sync.
