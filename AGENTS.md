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

## Shared public footer (mandatory)
- Every canonical public HTML page in RU, EN and KA, including all future SEO landing pages and legal pages, must use the same `footer.kadr-footer` structure and shared `/footer.css?v=3` (or its latest version). The three localized homepages are the canonical markup references. Never create a separate footer layout or local footer CSS.
- Keep the logo and localized slogan only in the brand column, followed by Services and Information, and the copyright/language row. Desktop columns stay open; mobile sections use native details/summary, the same initialization script and touch styles. Basket pages are an intentional visibility exception: hide the footer on desktop (900px and above) and in embedded basket drawers at any iframe width; retain the shared footer on standalone mobile basket pages.
- Preserve static HTML service and legal links for SEO, localized paths, the `privacy-open` cookie settings button, and page-equivalent language links with the current language marked. New service links must be added to every canonical footer in all three languages in the same commit. When updating footer.css, update its cache version on all canonical pages. Do not add footer markup to redirect-only aliases.
- Before committing a footer change or a new public page, compare all canonical HTML footers with the localized homepage reference (only current-page state and equivalent language destinations may differ). Check mobile and desktop layout when possible; report unperformed real-device verification explicitly.

## Shared service landing order sequence (mandatory)
- Use the document printing landing as the reference for all future service landing pages in RU/EN/KA. Reuse `landing-desktop.css` and its `.lp-order / .lp-steps / .lp-step` rules: three equal-width, equal-height cards with number (01, 02, 03), title and description stacked and left-aligned, and centered connectors on desktop. No SVG icons or pictograms in these cards. Keep localized concise text and the established mobile layout. Do not duplicate desktop styles or introduce inconsistent local layouts. Update the shared stylesheet cache version on all consuming pages when changed.

## Homepage portfolio
- Keep the localized Our work section after Our services and before Get in touch on all three homepages. Shared files: `works.css`, `works.js`, and `assets/works/manifest.json`. Add only approved real work photos to `assets/works/`; manifest entries use {"src":"/assets/works/name.webp","alt":{"ru":"…","en":"…","ka":"…"}}. Prefer optimized square WebP images. Never present catalog mockups or generated images as completed client work. Keep the section hidden when the manifest is empty; preserve mobile swipe, desktop autoplay left to right, reduced-motion support and accessible image viewing. Update the manifest request version when adding images if needed.

- Portfolio autoplay runs continuously left to right at 25 CSS px/sec, pauses only during direct pointer interaction, image viewing, offscreen/background state or reduced-motion preference; resumes immediately after release. Drag must not select text, trigger native image dragging or open the lightbox accidentally.

## WhatsApp order identifiers
- All selected print and individual-service lines in RU/EN/KA must include a language-independent bracketed code. Use the shared kadrOrderSku helper in products.js, with canonical aliases verified against the live price reconciliation sheet. For services without a confirmed master SKU (currently S0–S22 and seasonal NYFRAME), retain their existing website ID; never invent a master SKU or imply that a decision ID such as D-015 is a product SKU. Update the shared mapping when confirmed master codes become available. Preserve original pricing, quantities, localStorage IDs and localized messages. Bump cache versions for all consumers together.

- Portfolio: touch uses non-passive horizontal touchmove, mouse uses pointer events; hold pauses immediately, vertical gestures remain native, release supports short inertial glide before continuous motion. Keep scroll-behavior auto and test on physical Safari; do not infer device success from source review.

## Business-card pricing (D-022/D-023, mandatory)
- One visible card with material, sides and quantity; four canonical SKU variants in products.js. Their tiers are complete-run prices in tetri, NOT unit prices. Use kadrBusinessTotal; round the interpolated total only. Never apply generic q*price to these variants.
- Minimum 10; quantities above 1000 are custom quote requests with exact quantity and SKU, excluded from fixed sums. Legacy BC and 200-gsm gloss IDs resolve to canonical drafts; canonical key wins if duplicate alias exists. Preserve existing quantity and prompt review; old drafts below 10 block checkout until corrected or removed. Never modify previously agreed orders.
- Keep all three locales, static catalog card, shared business-cards-ui.js/business-cards.css, storage normalization, cart/WhatsApp, navigation drawer cache and tests synchronized. No public internal costing. Design separately; straight cutting included; do not promise unverified processing or availability. Verify live tariff sheet before price edits.

2026-12-08 UI refinement: compact standard catalog tile with Calculate button; native responsive dialog, radio choices for 240/300 g/m² and one/two sides, compact quantity presets, closes after cart update. Preserve D-023 pricing and SKU logic. 12,000 pricing/cart checks and 36 mock UI event checks passed. No visual device verification yet.

- 2026-12-08: business-card preview uses the minimum rounded per-piece equivalent (0.24 GEL at 1000 glossy single-sided, exact 0.243); actual run totals unchanged. Remove design reminder from basket only. Quantity input keeps ordinary border on pointer focus, keyboard outline retained.

## Calculation card reference (2026-12-08)
- Business cards are the approved visual reference for future configurable catalog items: ordinary compact preview, Calculate button, centered responsive native dialog, static heading initial focus without outline, geometric close icon, round radio options, quantity presets/manual input, full-run total and primary add/update action. Existing configuration displays localized green check and short Already in cart status, not a quantity reminder. Preserve keyboard-visible focus on interactive controls, avoid pointer halos, keep localized labels wrapping, and verify small mobile screens and desktop. Reuse the pattern, not business-card-specific tariffs. RU/EN/KA must stay in sync.

- Calculation cart quantity controls: desktop numeric inputs must fit four-digit quantities without clipping; hide redundant native spin buttons when custom +/- controls exist. Preserve mobile sizing and keyboard editing. Check 999, 1000 and larger quote quantities in desktop and embedded basket.
- Calculation dialog total: one compact row with label and total vertically centered, no repeated quantity beneath (quantity is already selected above). Allow long localized quote text to wrap; preserve the total calculation and accessible live output.

## D-024 configurable print products (2026-12-08)
- Approved source: Прайс КАДР / Полиграфия — тарифы, gid 1400000014; D-024. New POLY-CERT, POLY-FLY, POLY-CARD cards; old CERT6/CERT5/CERT4/POST6 retained only for legacy draft compatibility, not offered at old fixed prices. Drafts are quote requests until reconfigured; previously agreed orders outside the website are untouched.
- print-tariff.js: versioned public client config, thousandths of GEL; print-engine.js: pure geometry and integer/rational total calculator; print-ui.js: shared order adapter and RU/EN/KA configurator, print-ui.css: isolated styles. Actual fixed print totals are integer tetri; displayed approximate unit price never multiplied back into total. Order objects in kadr-poly-v1 store SKU, dimensions, material, sides, quantity, coverage, artwork, version, total/unit. Same snapshot powers cart and WhatsApp. Reuse engine when adding other print products; do NOT replace D-023 business-card tariffs or sticker tariffs. Client tariff data is inspectable; server migration needed for confidentiality. Before changing tariff version, implement explicit draft migration/review rather than silently repricing agreed orders.
- Corrected A4 layout: 20×20 = 77; 40×40 = 24; 90×50 = 10. A4 whole sheet with margins, no cut. 4R 102×152, NARSURN 240, 0.075 GEL; archived P10 and adhesive sheets excluded. Model retains unverified materials with disabled selection; only JoJo A4 200 front-side printing is tested. Stock unknown, explicitly confirm with order. No unverified duplex. Rectangular cuts only; design without ready artwork remains a separate quote, no invented fixed price. Client quantity 1–9999 (technical limit).
- Tests: node tests/print-engine.test.cjs; node tests/print-cart.test.cjs; node tests/business-cards.test.cjs; node tests/business-cards-ui.test.cjs. Live spreadsheet example 50 A6 flyers on GL135 = 41.50 GEL verified in internal mode (material disabled in customer UI); same configuration JoJo = 52 GEL. Mock DOM tests cover mixed cart, legacy drafts, WhatsApp, storage and removal. Actual Safari/desktop visual QA and real WhatsApp transmission not performed; verify after publication. Do not claim physical stock or print guarantees.

2026-12-09: Scope each calculator to its own dialog, never shared .bc-dialog selector. Business cards remain reference UI. Poly previews show lowest rounded actual unit rate among enabled A6/A5/A4 configurations and permitted quantities (not arbitrary micro-sizes), stable regardless of cart. Correct certificate/flyer images. Desktop calculator uses two-column layout and compact preset row; keep overflow fallback for small-height windows and preserve mobile styles.

2026-12-09: Owner approved product-specific material selection for customer calculations; certificate/postcard matte 200/300 and gloss 200/240; flyer gloss 120/135 and matte 200. Duplex permitted except gloss 135 and JoJo gloss 200. Preserve underlying cost and actual stock/test metadata; commercial permission is not a production test. Use compact radio tiles instead of native dropdowns, localized finish/weight only. Actual stock confirmed at order. Price master synchronization requested separately.
- Poly calculators: custom dimensions inside format group; desktop reserved area prevents rearranging other controls. Suppress pointer focus halo while retaining keyboard focus. Show only validation and pending design price note; stock and A4 margins remain order conditions. Cutting tariff changes await owner approval.

D-026 (2026-12-09): standard A4/A5/A6 yield 1/2/4 with white margins; custom conservative layout unchanged. Print excludes cutting; optional direct cut uses common flyer reference, minimum 3 GEL, labor floor 0; whole A4 no cut. Custom shape cutting quote from 5 GEL. Above 500 quote via WhatsApp. Store printTotal, cutTotal, designTotal (null when quote), tariff version. D-025 matrix unchanged. Legacy D-024 drafts retain recorded totals and require review. Physical layout and labor tests pending.

D-027 (2026-12-09): direct cutting = round up to 0.50 GEL of max(3 GEL, D-026 reference percentage floor, labor floor, 2 GEL setup + unreserved sheets × commercial lines × material line rate). Rates 0.08/0.10/0.12 by material. Standard A4/A5/A6 lines 0/1/2; custom 2×(cols+rows), first orientation wins ties. layoutDetails returns geometry, layout retains numeric API. Print D-026 and D-025 matrix unchanged. Legacy D-024/D-026 snapshots preserved for review; new orders D-027. Commercial lines not physical passes. Labor floor zero pending tests.
