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

## D-024 configurable print products (2026-12-08)
- Approved source: Прайс КАДР / Полиграфия — тарифы, gid 1400000014; D-024. New POLY-CERT, POLY-FLY, POLY-CARD cards; old CERT6/CERT5/CERT4/POST6 retained only for legacy draft compatibility, not offered at old fixed prices. Drafts are quote requests until reconfigured; previously agreed orders outside the website are untouched.
- print-tariff.js: versioned public client config, thousandths of GEL; print-engine.js: pure geometry and integer/rational total calculator; print-ui.js: shared order adapter and RU/EN/KA configurator, print-ui.css: isolated styles. Actual fixed print totals are integer tetri; displayed approximate unit price never multiplied back into total. Order objects in kadr-poly-v1 store SKU, dimensions, material, sides, quantity, coverage, artwork, version, total/unit. Same snapshot powers cart and WhatsApp. Reuse engine when adding other print products; do NOT replace D-023 business-card tariffs or sticker tariffs. Client tariff data is inspectable; server migration needed for confidentiality. Before changing tariff version, implement explicit draft migration/review rather than silently repricing agreed orders.
- Corrected A4 layout: 20×20 = 77; 40×40 = 24; 90×50 = 10. A4 whole sheet with margins, no cut. 4R 102×152, NARSURN 240, 0.075 GEL; archived P10 and adhesive sheets excluded. Model retains unverified materials with disabled selection; only JoJo A4 200 front-side printing is tested. Stock unknown, explicitly confirm with order. No unverified duplex. Rectangular cuts only; design without ready artwork remains a separate quote, no invented fixed price. Client quantity 1–9999 (technical limit).
- Tests: node tests/print-engine.test.cjs; node tests/print-cart.test.cjs; node tests/business-cards.test.cjs; node tests/business-cards-ui.test.cjs. Live spreadsheet example 50 A6 flyers on GL135 = 41.50 GEL verified in internal mode (material disabled in customer UI); same configuration JoJo = 52 GEL. Mock DOM tests cover mixed cart, legacy drafts, WhatsApp, storage and removal. Actual Safari/desktop visual QA and real WhatsApp transmission not performed; verify after publication. Do not claim physical stock or print guarantees.

D-026 (2026-12-09): standard A4/A5/A6 yield 1/2/4 with white margins; custom conservative layout unchanged. Print excludes cutting; optional direct cut uses common flyer reference, minimum 3 GEL, labor floor 0; whole A4 no cut. Custom shape cutting quote from 5 GEL. Above 500 quote via WhatsApp. Store printTotal, cutTotal, designTotal (null when quote), tariff version. D-025 matrix unchanged. Legacy D-024 drafts retain recorded totals and require review. Physical layout and labor tests pending.

D-027 (2026-12-09): direct cutting = round up to 0.50 GEL of max(3 GEL, D-026 reference percentage floor, labor floor, 2 GEL setup + unreserved sheets × commercial lines × material line rate). Rates 0.08/0.10/0.12 by material. Standard A4/A5/A6 lines 0/1/2; custom 2×(cols+rows), first orientation wins ties. layoutDetails returns geometry, layout retains numeric API. Print D-026 and D-025 matrix unchanged. Legacy D-024/D-026 snapshots preserved for review; new orders D-027. Commercial lines not physical passes. Labor floor zero pending tests.

D-028 (2026-12-09): PH10 progressive 50 tetri first 49, 45 thereafter; PHA4 progressive 300 first 9, 270 thereafter; POL all-unit tier 200 for one, 150 each from two; MINI6 250 per six-photo set. Shared kadrLineTotal in products.js; do not multiply marginal tier price by full quantity. Catalog progressive cards retain base price and explicit marginal note; cart and WhatsApp use same totals. POL/MINI6 cutting included; POL size approx 72×87 mm pending sample. PH10 NARSURN 240; PHA4 NARSURN 240 or JoJo 200 depending on stock, single-sided borderless per approved specification. No new selectors. NYFRAME and strips unchanged. Existing agreed orders external to draft cart untouched. Tests: node tests/photo-d028.test.cjs (120150 assertions), business-cards.test.cjs (12000), print-cart.test.cjs (54). Browser/device QA not performed.

D-029 (2026-12-09): STR-CLASSIC 200 tetri/set (2 strips × 4 frames, approx. 50×150 mm); STR-MINI 250 tetri/set (3 strips × 3 frames, approx. 50×100 mm). One NARSURN 240 10×15 sheet per set, single-sided, standard photo preparation and cutting included, no volume discounts; no D-027 cutting surcharge. Dimensions pending physical sample. Use existing kadrLineTotal and quantity controls. Other tariffs and agreed orders unchanged. Tests: node tests/strips-d029.test.cjs. Browser and physical sample not tested.

D-030 (2026-12-09): DOC-BW1/BW2/C1/C2 use existing progressive kadrLineTotal: first 99 physical A4 sheets at base 30/50/100/180 tetri, 100th onward 25/40/80/140. Separate SKU quantities, office paper 80 g/m², no cutting or extra options. Catalog and document landing wording RU/EN/KA clarified. Existing agreed orders unchanged. Regression: node tests/documents-d030.test.cjs. Browser QA pending.

## Global touch feedback (2026-12-11)
All public pages and future interactive elements must inherit the shared style.css rule disabling the native WebKit tap highlight. Keep :focus-visible keyboard outlines and intentional active states; never globally remove outlines. Bump shared CSS cache versions on all canonical pages when changing this rule. Real-device Safari verification remains required.
