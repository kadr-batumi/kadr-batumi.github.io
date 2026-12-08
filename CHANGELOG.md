# Changelog

## 2026-12-08 — business-card configurator (D-022 / D-023)
- Replaced old per-piece business card with four canonical configurations and approved full-run tariff points. Interpolate total prices between points, block runs below 10, quote above 1000.
- Added shared localized configuration UI, basket details, canonical SKU WhatsApp lines, legacy draft/link compatibility and versioned resources.
- Preserved all 41 unrelated product records, existing catalog/checkout architecture and previous client agreements.
- Pricing/cart regression tests: 12,000 assertions; configurator event tests: 30 assertions. Live price source verified. Browser and physical device QA remain pending.

Previous repository history is preserved in Git commits; this changelog starts with the D-023 release.
