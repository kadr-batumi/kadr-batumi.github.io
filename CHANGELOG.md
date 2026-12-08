# Changelog

## 2026-12-08 — business-card configurator (D-022 / D-023)
- Replaced old per-piece business card with four canonical configurations and approved full-run tariff points. Interpolate total prices between points, block runs below 10, quote above 1000.
- Added shared localized configuration UI, basket details, canonical SKU WhatsApp lines, legacy draft/link compatibility and versioned resources.
- Preserved all 41 unrelated product records, existing catalog/checkout architecture and previous client agreements.
- Pricing/cart regression tests: 12,000 assertions; configurator event tests: 30 assertions. Live price source verified. Browser and physical device QA remain pending.

Previous repository history is preserved in Git commits; this changelog starts with the D-023 release.

2026-12-08 UI refinement: compact standard catalog tile with Calculate button; native responsive dialog, radio choices for 240/300 g/m² and one/two sides, compact quantity presets, closes after cart update. Preserve D-023 pricing and SKU logic. 12,000 pricing/cart checks and 36 mock UI event checks passed. No visual device verification yet.

- 2026-12-08: business-card preview uses the minimum rounded per-piece equivalent (0.24 GEL at 1000 glossy single-sided, exact 0.243); actual run totals unchanged. Remove design reminder from basket only. Quantity input keeps ordinary border on pointer focus, keyboard outline retained.

## Calculation card reference (2026-12-08)
- Business cards are the approved visual reference for future configurable catalog items: ordinary compact preview, Calculate button, centered responsive native dialog, static heading initial focus without outline, geometric close icon, round radio options, quantity presets/manual input, full-run total and primary add/update action. Existing configuration displays localized green check and short Already in cart status, not a quantity reminder. Preserve keyboard-visible focus on interactive controls, avoid pointer halos, keep localized labels wrapping, and verify small mobile screens and desktop. Reuse the pattern, not business-card-specific tariffs. RU/EN/KA must stay in sync.

- Calculation cart quantity controls: desktop numeric inputs must fit four-digit quantities without clipping; hide redundant native spin buttons when custom +/- controls exist. Preserve mobile sizing and keyboard editing. Check 999, 1000 and larger quote quantities in desktop and embedded basket.
- Calculation dialog total: one compact row with label and total vertically centered, no repeated quantity beneath (quantity is already selected above). Allow long localized quote text to wrap; preserve the total calculation and accessible live output.
