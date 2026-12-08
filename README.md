# kadr-batumi.github.io

## KADR public website
Static HTML/CSS/JS on GitHub Pages, RU/EN/KA. Production branch: main. See AGENTS.md for maintenance rules and HANDOFF.md for current state.

### Business cards (D-022 / D-023, 2026-12-08)
One visible catalog card, four canonical variants in products.js, shared business-cards-ui.js and business-cards.css. Quantity 10–1000 uses piecewise linear interpolation of complete-run prices in integer tetri; over 1000 is a quote request, below 10 is blocked. Canonical SKUs: BUS, BUS-MAT-300-2S, BUS-GLS-240-1S, BUS-GLS-240-2S. Historical BC and 200-gsm gloss IDs are accepted for draft carts/deep links only. Existing agreed orders are not modified.
Source: https://docs.google.com/spreadsheets/d/1nSzupuFxqx2JImjR7eXQmKTP2uWS6wok9hXCI23-n4k/edit#gid=1400000013

Tests (Node, no dependencies):
```sh
node tests/business-cards.test.cjs
node tests/business-cards-ui.test.cjs
```
Tests cover actual pricing and cart scripts in a stub DOM, plus configurator events. Physical Safari and browser visual tests are separate.

2026-12-08 UI refinement: compact standard catalog tile with Calculate button; native responsive dialog, radio choices for 240/300 g/m² and one/two sides, compact quantity presets, closes after cart update. Preserve D-023 pricing and SKU logic. 12,000 pricing/cart checks and 36 mock UI event checks passed. No visual device verification yet.
