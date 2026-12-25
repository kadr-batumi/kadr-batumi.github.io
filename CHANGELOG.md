## 2026-12-25 — Final Anti-Slop technical handoff (documentation only)
- Owner accepted Stage 4; cancelled Stage 5 copy editing. Existing texts, translations and approved UI are frozen as the maintenance baseline.
- Updated existing maintenance documents without modifying HTML, CSS, JavaScript, prices, legal text, SEO, assets or seasonal behavior.
- Final browser/device regression, live deployment verification and Lighthouse are not represented as completed; owner acceptance remains pending.

## 2026-12-20 — Primary domain migration

- Switch public absolute URLs to https://kadr.services across localized HTML, sitemap, robots and llms. Preserve paths, prices, design and functionality. Legacy GitHub Pages remains available; HTTP redirects and search console migration require separate verification.

## 2026-12-20 — Localized portfolio navigation and footer

- Matched EN/KA portfolio footer accordion initialization to RU (collapsed on mobile, expanded on desktop).
- Added localized portfolio links to mobile and desktop catalog navigation in RU/EN/KA.

## 2026-12-20 — Portfolio logo fix

- Corrected shared logo paths in English and Georgian portfolio headers and footers.

## 2026-12-20 — English and Georgian portfolio

- Localized all 17 cases, filters, modal controls and order messages; added localized portfolio pages, home navigation and sitemap alternates. Shared CSS and images retained.

## 2026-12-20 — Portfolio modal polish

- Removed close-control focus halos, separated photo zoom toolbar from image, reduced stacked backdrop opacity.

## 2026-12-20 — Development portfolio

- Added five Russian development cases with uploaded covers, no external project links or status labels. Existing carousel and other locales unchanged.

## 2026-12-19 — Portfolio catalog visual consistency

- Matched catalog dialog palette, backdrop, close button geometry, typography and control radii. Browser visual QA pending.

## 2026-12-19 — Portfolio control icon alignment

- Replaced glyph and grid-dependent alignment with absolutely positioned geometric icons for gallery and both close controls.

## 2026-12-19 — Portfolio gallery arrow alignment

- Centered gallery chevron geometrically using CSS rather than font glyph metrics.

## 2026-12-19 — Cognitioverum portfolio case

- Added five-image design and print case with confirmed quantities; sign production attributed to external contractor. Homepage carousel unchanged.

## 2026-12-19 — Kimbap design case

- Added two-image Russian design-only case. Homepage carousel respects featured=false; existing ten featured photos retained.

## 2026-12-19 — Approved RU portfolio content

- Filled ten existing projects with approved titles, descriptions, tags and features; preserved image paths and IDs. EFIRALE consent confirmed; HALISI link withheld pending verification. EN/KA unchanged.

## 2026-12-19 — Portfolio modal focus styling

- Removed native outlines, shadows and tap highlights on modal chrome; retained subtle keyboard focus background on close controls.

## 2026-12-19 — Portfolio scroll lock

- Lock background scrolling while project dialog is open, preserve page position, keep lock during nested photo zoom, restore on close. Browser QA pending.

## 2026-12-19 — Portfolio visual refinement

- Reduced dialog dimensions, separated close control from gallery, compacted typography and tags, full-width mobile CTA, removed redundant descriptions. Visual recheck pending.

## 2026-12-19 — RU portfolio

- Added Russian portfolio, category filters, project dialogs, image galleries, deep links and WhatsApp CTA. Existing photos reused; unconfirmed specifications omitted. EN/KA pages unchanged. Browser QA pending.

# Changelog

## 2026-12-19 — international starting prices (maintenance)

Owner approved fixed GEL/RUB/USD prices for S0–S22, with base GEL tariffs unchanged. Public international rates are in `currency.js`; the approved master workbook tab is «Валютный прайс». Existing print product and calculator tariffs remain in GEL. Selection is stored independently of locale in `kadr-currency-v1`; print temporarily locks the control to GEL without overwriting the remote choice. Direct links accept `?currency=GEL|RUB|USD` alongside existing product query/hash. Category switching uses the full current URL (fixes locale/base-href navigation); catalog contact links carry the selected remote currency. Changing currency in a drawer updates an explicit currency query in the parent so reload cannot restore the old selection. Cart and WhatsApp retain separate fixed print sums and individual quote requests; the latter use chosen currency, ISO codes in messages, and no artificial total or payment guarantee. Checkout analytics reports GEL print value only and quote_currency separately. Design/web/QR pages share the control and retain GEL static HTML/JSON-LD, canonical links, hreflang and sitemap. Six approved SKUs retain exact 20% promotion until 2027-01-01 00:00 Tbilisi. Terms clause 3 and corresponding legal Markdown synchronized; currency/payment method agreed with client before work.

Tests: all eight existing native Node regression suites passed, with expected WhatsApp print suffix updated from ₾ to GEL; new tests/currency.test.cjs (1002 checks) passed. Physical Safari and live WhatsApp delivery not verified; no messages sent. Keep manual pricing updates in the master workbook and currency.js synchronized. No external exchange API, backend, or ongoing refactor.


## 2026-12-19 — simplify New Year homepage section (maintenance)

Removed the New Year collection heading and three consumer cards (gift box, postcards, framed photo) from the RU/EN/KA homepage markup. Preserved the divider, corporate New Year card and its existing dialog, date gating and analytics. The 20% web/QR offer, catalog, pricing and other homepage sections are unchanged.

## 2026-12-19 — customer reviews (maintenance)

Added the homepage customer reviews block after portfolio on RU/EN/KA. `/reviews.json` is the single manually maintained data source: `id`, `author`, `rating` (1–5), `month` (YYYY-MM), `lang`, `text` (empty for rating-only). Original text is shown unchanged; month precision is intentional because supplied screenshots had relative dates. Add/edit/remove entries in this file and deploy; no Google API, third-party widget, avatar downloads or aggregate rating structured data. Google profile: https://maps.app.goo.gl/otsNgVLXDfnFTNmD6?g_st=ic ; review form: https://g.page/r/Cbt5QA9vPduWECE/review. Links always remain available if JSON fails. No changes to commercial data or landing pages.

## Current status — owner acceptance, 2026-12-11

**Main technical refactoring: COMPLETE. Price reconciliation: ACCEPTED AND CLOSED. Operating mode: maintenance.**

The owner explicitly accepted the independent reconciliation of the 2026-12-09 tariff revision (18,685 comparisons, zero discrepancies in tested scope). Acceptance includes the documented limitations; it is not a claim that every combination or physical browser behavior was tested. The owner will perform remaining manual checks. Commercial offers remain valid through December 31, 2026 inclusive (Tbilisi UTC+04; end exclusive January 1, 2027 00:00). No tariff changes.

This status supersedes historical stage-open, next-stage and acceptance-blocking instructions below. Preserve historical results as records, not active work orders. Do not restart the refactor or repeat audits. Do not modify source code, prices, design or business logic without an explicit owner assignment. Future work is task-specific, based on actual operation and reported issues. Work directly in main when authorized; document and verify only the relevant change.

### Remaining manual checks (owner; not refactor blockers)
- iPhone/Safari: RU/EN/KA layout, navigation, dialogs, language switching with basket, direct links, keyboard and VoiceOver, audio and performance.
- All calculators, boundary quantities, technical material descriptions and native Georgian wording; remaining straight-sticker cutting combinations (full independent formula unavailable in exported tariff text).
- Mixed basket totals, storage/reload, legacy drafts and WhatsApp preview without sending; untested combinations and packaging/design additions.
- Regular web prices after promotion expiry, live-session expiry, cached clients and seasonal visuals/decorations lifecycle.
- Cookie reject/accept/revoke, actual GA4 delivery and reporting/key-event configuration; external links and real browser runtime. Checkout clicks are intent, not confirmed leads.
- Native Node execution was previously blocked by DNS; historical mock tests are not physical browser evidence.

### Separate technical backlog — GPS metadata cleanup (open, not authorized for execution)
Earlier inspection reported GPS fields in Amedeo QR and Ninias portfolio images; 10 of 72 images inspected, 62 outstanding at that checkpoint. Findings not independently reverified; no image bytes changed. On explicit assignment, inspect current binary inventory, remove GPS/location metadata safely, verify removal and preserve ICC/color profiles, authorship, licensing and provenance. Check visual integrity and image references; assess historical Git exposure separately, without rewriting history or force pushing unless separately authorized. Never emit image Base64 or coordinates into model context or public documentation. Image compression and visual review remain separate pending checks, not authorization to alter assets.

Canonical tariff source remains the approved price workbook. Do not publish internal costs or private commercial data. For a new chat, start with this status and the specific new assignment; read only relevant files. No automatic follow-on task.


## 2026-12-09 — print price reconciliation
- Verified published photo, document, business-card, polygraphy and sticker calculations against approved D-022–D-033 tariffs. No client tariff or formula changed.
- Clarified in all three catalog languages that paper availability is confirmed with the order. Updated the shared configurator cache on catalog and basket pages.
- The price workbook reconciliation and internal order calculator were updated separately; archived fixed polygraphy tariffs are not offered for new orders.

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

## D-024 configurable print products (2026-12-08)
- Approved source: Прайс КАДР / Полиграфия — тарифы, gid 1400000014; D-024. New POLY-CERT, POLY-FLY, POLY-CARD cards; old CERT6/CERT5/CERT4/POST6 retained only for legacy draft compatibility, not offered at old fixed prices. Drafts are quote requests until reconfigured; previously agreed orders outside the website are untouched.
- print-tariff.js: versioned public client config, thousandths of GEL; print-engine.js: pure geometry and integer/rational total calculator; print-ui.js: shared order adapter and RU/EN/KA configurator, print-ui.css: isolated styles. Actual fixed print totals are integer tetri; displayed approximate unit price never multiplied back into total. Order objects in kadr-poly-v1 store SKU, dimensions, material, sides, quantity, coverage, artwork, version, total/unit. Same snapshot powers cart and WhatsApp. Reuse engine when adding other print products; do NOT replace D-023 business-card tariffs or sticker tariffs. Commercial tariff data is inspectable; server migration needed for stronger confidentiality. Before changing tariff version, implement explicit draft migration/review rather than silently repricing agreed orders.
- Corrected A4 layout: 20×20 = 77; 40×40 = 24; 90×50 = 10. A4 whole sheet with margins, no cut. 4R 102×152, NARSURN 240; archived P10 and adhesive sheets excluded. Model retains unverified materials with disabled selection; only JoJo A4 200 front-side printing is tested. Stock unknown, explicitly confirm with order. No unverified duplex. Rectangular cuts only; design without ready artwork remains a separate quote, no invented fixed price. Client quantity 1–9999 (technical limit).
- Tests: node tests/print-engine.test.cjs; node tests/print-cart.test.cjs; node tests/business-cards.test.cjs; node tests/business-cards-ui.test.cjs. Live spreadsheet example 50 A6 flyers on GL135 = 41.50 GEL verified in internal mode (material disabled in customer UI); same configuration JoJo = 52 GEL. Mock DOM tests cover mixed cart, legacy drafts, WhatsApp, storage and removal. Actual Safari/desktop visual QA and real WhatsApp transmission not performed; verify after publication. Do not claim physical stock or print guarantees.

2026-12-09: Scope each calculator to its own dialog, never shared .bc-dialog selector. Business cards remain reference UI. Poly previews show lowest rounded actual unit rate among enabled A6/A5/A4 configurations and permitted quantities (not arbitrary micro-sizes), stable regardless of cart. Correct certificate/flyer images. Desktop calculator uses two-column layout and compact preset row; keep overflow fallback for small-height windows and preserve mobile styles.

2026-12-09: Owner approved product-specific material selection for customer calculations; certificate/postcard matte 200/300 and gloss 200/240; flyer gloss 120/135 and matte 200. Duplex permitted except gloss 135 and JoJo gloss 200. Preserve actual stock/test metadata; commercial permission is not a production test. Use compact radio tiles instead of native dropdowns, localized finish/weight only. Actual stock confirmed at order. Price master synchronization requested separately.
- Poly calculators: custom dimensions inside format group; desktop reserved area prevents rearranging other controls. Suppress pointer focus halo while retaining keyboard focus. Show only validation and pending design price note; stock and A4 margins remain order conditions. Cutting tariff changes await owner approval.

D-026 (2026-12-09): standard A4/A5/A6 yield 1/2/4 with white margins; custom conservative layout unchanged. Print excludes cutting; optional direct cut uses common flyer reference, minimum 3 GEL, labor floor 0; whole A4 no cut. Custom shape cutting quote from 5 GEL. Above 500 quote via WhatsApp. Store printTotal, cutTotal, designTotal (null when quote), tariff version. D-025 matrix unchanged. Legacy D-024 drafts retain recorded totals and require review. Physical layout and labor tests pending.

D-027 (2026-12-09): direct cutting = round up to 0.50 GEL of max(3 GEL, D-026 reference percentage floor, labor floor, 2 GEL setup + unreserved sheets × commercial lines × material line rate). Rates 0.08/0.10/0.12 by material. Standard A4/A5/A6 lines 0/1/2; custom 2×(cols+rows), first orientation wins ties. layoutDetails returns geometry, layout retains numeric API. Print D-026 and D-025 matrix unchanged. Legacy D-024/D-026 snapshots preserved for review; new orders D-027. Commercial lines not physical passes. Labor floor zero pending tests.

D-028 (2026-12-09): PH10 progressive 50 tetri first 49, 45 thereafter; PHA4 progressive 300 first 9, 270 thereafter; POL all-unit tier 200 for one, 150 each from two; MINI6 250 per six-photo set. Shared kadrLineTotal in products.js; do not multiply marginal tier price by full quantity. Catalog progressive cards retain base price and explicit marginal note; cart and WhatsApp use same totals. POL/MINI6 cutting included; POL size approx 72×87 mm pending sample. PH10 NARSURN 240; PHA4 NARSURN 240 or JoJo 200 depending on stock, single-sided borderless per approved specification. No new selectors. NYFRAME and strips unchanged. Existing agreed orders external to draft cart untouched. Tests: node tests/photo-d028.test.cjs (120150 assertions), business-cards.test.cjs (12000), print-cart.test.cjs (54). Browser/device QA not performed.

D-029 (2026-12-09): STR-CLASSIC 200 tetri/set (2 strips × 4 frames, approx. 50×150 mm); STR-MINI 250 tetri/set (3 strips × 3 frames, approx. 50×100 mm). One NARSURN 240 10×15 sheet per set, single-sided, standard photo preparation and cutting included, no volume discounts; no D-027 cutting surcharge. Dimensions pending physical sample. Use existing kadrLineTotal and quantity controls. Other tariffs and agreed orders unchanged. Tests: node tests/strips-d029.test.cjs. Browser and physical sample not tested.

D-030 (2026-12-09): DOC-BW1/BW2/C1/C2 use existing progressive kadrLineTotal: first 99 physical A4 sheets at base 30/50/100/180 tetri, 100th onward 25/40/80/140. Separate SKU quantities, office paper 80 g/m², no cutting or extra options. Catalog and document landing wording RU/EN/KA clarified. Existing agreed orders unchanged. Regression: node tests/documents-d030.test.cjs. Browser QA pending.


## 2026-12-11 — public commercial tariff refactor
D-027 and D-031/D-033 customer prices and snapshot versions unchanged. Public print tariff now stores exact scaled commercial sheet rates and base charges, with the cutting reference using the same commercial calculation. Material tuple indices are preserved with a null reserved slot. Removed unused sticker internal economics and approximate density; public technical material metadata remains where used. All six RU/EN/KA catalog and basket pages use v5 of the three changed scripts. No backend added. Keep private purchase prices, ink costs and margin parameters in the internal price master; never commit them in public code, docs or tests. Historical Git objects and mathematically inferable commercial pricing remain public. Verification: 34,650 exact integer comparisons across all supported rate combinations and reserved sheet counts; 258,060 print and 924 sticker output comparisons without discrepancies; existing print-engine (468,053 checks), print-cart (54 checks) and sticker regression scripts executed in a JS isolate with an in-memory filesystem/assert adapter, not native Node. Real browser/Safari and production deployment verification are separate. Next: paths, cache consistency and Safari compatibility.


## 2026-12-11 — resource paths, cache and Safari compatibility
- Cookie panel logo uses /assets/logo.png; consent.js v86 on all 21 canonical pages. Existing root base tags retained; 447 local static resource references across 27 HTML files resolved against repository tree, no missing files. Redirect-only aliases unchanged.
- Sticker calculator uses Object.prototype.hasOwnProperty.call instead of Object.hasOwn; print UI clears its choices container with textContent rather than replaceChildren. Versions sticker v6 and print-ui v8 synchronized on six catalog/basket pages; tariff and engine remain v5. Localized navigation v106 refreshes drawer basket URL to v104. Other shared resource versions retained. No price, SKU, or stored-order version changes.
- 360 sticker input comparisons against previous engine and 360 calls with Object.hasOwn disabled; no discrepancies or exceptions. Existing print engine (468,053 checks), print cart (54 checks), and sticker tests passed in JS isolate with in-memory filesystem/assert adapter, not native Node. Native dialog remains a Safari 15.4+ dependency; no older-dialog polyfill added. Physical Safari, browser rendering and actual HTTP cache/deployment remain unverified. Next: RU/EN/KA localization.


## 2026-12-11 — RU/EN/KA localization
- Georgian sticker cards use localized price suffix -დან and comma decimal separator. English catalog, document landing and cart money formatting use decimal points, including calculator and WhatsApp output; prices remain numerically unchanged. Localized sound button labels, title, invitation and greeting; audio activation behavior unchanged (separate later stage). English cart v101 and sound v79 on all consumers. Localized legal-page brand title/alt to KADR. Product translations checked for Cyrillic leakage in EN/KA: none. Print-cart (54 checks) and sticker cart regression scripts executed successfully in JS isolate with in-memory filesystem/assert adapter; native browser and Georgian native-speaker review pending. Next: CSS refactor.


## 2026-12-11 — shared CSS extraction
Extracted identical inline CSS across RU/EN/KA home, catalog, basket and documents pages into 11 versioned root stylesheets. 219 inline blocks removed across 12 pages; two localized catalog mobile overrides retained. Exact expanded stylesheet sequence verified on all 12 pages before commit; net source reduction 155629 characters. Existing selectors, declarations, specificity and stylesheet order preserved. Legal-page CSS and conflicting declarations remain for later visual verification; no blanket !important removal. Browser screenshot comparison and deployment not verified. Do not treat this as complete visual regression testing.


## 2026-12-11 — legal CSS extraction and stage 4 boundary
All nine legal pages now use two versioned shared stylesheets, preserving exact original rule order and the EN/KA overflow-wrap difference. Removed 36 inline blocks. Together with prior extraction, 255 inline blocks removed across 21 canonical pages; two localized catalog overrides retained. No declaration-level conflict removal without visual regression evidence; existing overrides intentionally preserved. Stage 4 structural extraction complete, browser visual regression and deployment pending. Next: shared JavaScript/cart/navigation audit.


## 2026-12-11 — stage 5 navigation consolidation (partial)
Shared navigation-core.js v1 replaces localized navigation references on canonical pages that used v106. Original locale labels, URLs, drawer markup and active-page matching preserved through a language dictionary. Legacy navigation files retained for compatibility. Syntax checked; real browser interaction not verified. Cart consolidation remains pending; do not mark stage 5 complete.


## 2026-12-11 — shared cart core
All six catalog/basket pages now load cart-core.js v1. Locale-specific money, quantity, order text and URLs selected by document language; common calculation, storage and checkout logic retained. Legacy cart scripts retained for cached clients. Regression checks against shared core: print cart 54, sticker D031/D033, business cards 12000, UI 39, documents 120312, photo 120150, strips 60120. Three older suites had stale EN comma expectations, corrected to decimal point. Tests executed with in-memory JS adapter, not browser. Stage 5 shared cart/navigation integration complete; browser and deployment verification pending.


## 2026-12-11 — stage 6 audio and seasonal performance
Sound v80 defaults off unless explicitly saved on; no automatic AudioContext on page load, muted events cannot activate audio, hidden pages suspend audio. Existing user opt-in retained. Seasonal particle counts reduced from 24/40 to 16/32 (mobile/desktop), hero canvas throttled to about 30 fps and hidden/offscreen sweep work skipped. Existing reduced-motion and visibility guards preserved. Syntax checks and nine mocked audio initialization/gesture checks passed. Actual device performance, Safari audio and Pages deployment not measured. Next: public copy and metadata.


## 2026-12-11 — stage 7 copy audit (partial)
Replaced five generic copy patterns with concrete service descriptions in RU/EN/KA home/catalog and products.js dictionaries. No price or product changes; AI product photography retained. Image inventory: 72 PNG/JPEG/WebP/GIF/SVG files, 16,086,275 bytes total; largest hero-winter.png 3,012,242 bytes. EXIF/GPS and image compression not verified; binary inspection and visual review still pending. Georgian native review pending. Stage 7 remains partial.


## 2026-12-11 — stage 7 documentation checkpoint
Current production architecture: shared cart-core.js and navigation-core.js; legacy localized scripts retained for compatibility only. Previous handoff reports GPS fields in Amedeo QR and Ninias portfolio photos (10 of 72 images inspected; 62 outstanding). This finding has not been independently reverified in this pass. No image bytes changed. GPS removal and remaining metadata audit are deferred until safe binary processing is available; preserve ICC, authorship, licensing and provenance. Never emit image Base64 into model context. Stage 7 remains open; proceed to stage 8 SEO, analytics and accessibility without repeating stages 1–6. Documentation-only change; browser and deployment checks not performed.


## 2026-12-11 — stage 8 SEO and analytics fixes
Static review of 21 canonical RU/EN/KA pages: canonical, reciprocal hreflang on indexable pages, one H1, JSON-LD parsing, basket noindex and static image alt checked. Added nine localized legal meta descriptions. Cookie settings now focus the checkbox when opened from the banner; logo alt localized. GA4 remains consent-gated; checkout uses begin_checkout and whatsapp_checkout_click instead of generate_lead (click intent only, no WhatsApp message confirmation or integration). Cache versions consent v87 and cart core v2. Image metadata deferred as a separate technical task by owner. Browser accessibility, actual GA4 delivery and physical Safari remain unverified. Next: stage 9 seasonal offers. Historical GA4 generate_lead counts are not confirmed messages; update reporting/key event settings separately if needed.


## 2026-12-11 — stage 9 seasonal expiry
Commercial window Dec 4–31 2026 inclusive; decorations Dec 1 2026–Jan 7 2027 inclusive, fixed Tbilisi UTC+04 boundaries, no annual recurrence. Hide holiday collection and guard dialog on expired page load; remove NYFRAME from active product data outside window, so saved draft sanitation excludes it; disable seasonal gift box and restore regular web tariffs on reload. Checkout checks live commercial window against initial state and reloads before sending if changed. Previously agreed external orders untouched. Five commercial date boundary assertions passed; browser, stale cached clients, actual checkout and decoration lifecycle tests remain pending. Static client clock is not authoritative; staff must verify prices for incoming WhatsApp requests. Image metadata separate. Next stage 10 integration audit.


## 2026-12-11 — stage 10 integration audit checkpoint
Audited production commit 22e41fa. GitHub Pages Actions deployment completed successfully. All eight existing regression suites passed in a JavaScript isolate with mocked Node file reads and DOM: 760728 counted checks plus sticker suite. Eleven active JS files and inline scripts on 21 canonical pages parsed; checked static local href/src targets against repository tree, no missing targets found. Shared cache versions products 103, cart core 3, consent 87, navigation core 1. Nine mocked seasonal saved-cart/WhatsApp scenarios across RU/EN/KA passed at Dec 31 23:59:59, Jan 1 00:00 and Dec 2027 Tbilisi time. No real WhatsApp messages sent. Current tariff source independent reconciliation not completed; existing tests validate embedded approved reference points, not live workbook. Native Node clone blocked by DNS. Physical Safari, browser runtime, external links, GA4 delivery, live-session expiry visuals and direct-link UI remain pending. Image metadata separate by owner decision. Manual iPhone QA: language switch with basket, all calculators and quantity boundaries, reload/storage, WhatsApp preview without sending, cookie reject/accept/revoke, keyboard/VoiceOver, mobile layout and dialogs, seasonal visuals and cached reload. Do not mark full acceptance until pending checks complete.


## 2026-12-11 — independent public tariff reconciliation
Live approved tariff workbook revision 2026-12-09 read independently. 12,237 fixed/progressive/request-price and business-card comparisons across RU/EN/KA passed; 5,544 polygraph print/material/side/coverage/boundary comparisons, 660 straight-cut comparisons and 240 sticker sheet/shape comparisons passed. Four sticker reference totals matched. No confirmed implementation price discrepancy in tested scope. Full straight-sticker formula not independently specified in exported tariff text; one reference total checked. Base web prices after expiry, all cart/WhatsApp permutations and every technical description not independently exhaustively checked. No private workbook data or costs copied into repository. No tariff changes. Manual iPhone acceptance pending.


## 2026-12-11 — SEO/GEO task, initial source review
Separate maintenance assignment; refactor remains closed. Sitemap has 18 canonical URLs including all three document landings; baskets excluded, sampled legacy legal redirects noindex. Existing catalog HTML already contains 41 service cards and public headline prices; detailed configurable tiers/SKUs and expiry-safe pricing need a generated public projection, pending owner approval. Static seasonal frame and web promotion prices can become stale without JS; do not publish timeless promo offers. Proposed generated HTML/JSON from approved public tariff inputs with validation and no private fields; no new landing pages or generator yet. Homepage Organization schema now includes country and alternate brand name. Existing robots wildcard allows search and training crawlers; no permission expansion or policy change made pending owner decision. Official crawler references: https://developers.openai.com/api/docs/bots ; https://support.claude.com/en/articles/8896518 ; https://docs.perplexity.ai/docs/resources/perplexity-crawlers ; https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers . llms.txt optional, not a Google ranking signal. Public HTTP fetch unavailable in web tool and GitHub fetch rejects non-GitHub host; live HTTP, actual indexing, webmaster accounts and rich-result validation remain unverified. Proposed landing priorities: photo printing, stickers, business cards, print collateral, web development, graphic design, QR menus. No prices, calculators, visual design or business logic changed.


## 2026-12-11 — simplified SEO/GEO plan (owner approved)
Cancel Google Sheets automation, service accounts, Secrets, tariff generators and catalog.json. Existing static catalog is sufficient; retain calculators and tariff core. Search/user crawlers allowed; GPTBot, ClaudeBot and Google-Extended disallowed in robots.txt. Sitemap currently retains 18 canonical URLs; baskets remain noindex. Next: localized schema, llms.txt, seven service landings in three languages, internal links and sitemap expansion. Static seasonal content must state expiry through Dec 31 inclusive and be manually updated after expiry. No additional services. This supersedes the earlier automation proposal.


## 2026-12-11 — simplified SEO/GEO: catalog schema and llms.txt
Added localized OfferCatalog service identifiers and names from static catalog cards, without fixed price claims; excluded seasonal frame from schema. Added frame expiry text and navigation-only llms.txt. No calculator or tariff changes. Remaining: seven localized landings, reciprocal links, sitemap and live verification; homepage seasonal wording still to check.


## 2026-12-11 — document landing reference candidate
Owner approved progressive tariff wording and 100-sheet example (29.95 GEL). Three localized document landings clarify pricing, order parameters and FAQ; add BreadcrumbList and scoped responsive wrapping. Live tariff workbook reconciliation and 48 boundary calculations previously passed. No prices, calculators or shared components changed. Await owner iPhone approval before creating any new landing. Live deployment and native Georgian review remain to be verified.


## 2026-12-11 — reference landing SEO acceptance candidate
Owner approved visual, content and prices. Nine RU/EN/KA home/catalog/document pages receive localized title, description and matching OG; document title uses base 0.30 GEL, Service offers identify four standard sheet rates for quantities 1–99. Organization geography and alternate name aligned, WebSite and CollectionPage descriptions updated; hero catalog CTA targets docs. Inline JS syntax and JSON parsing passed. Existing canonical/hreflang and static prices preserved. No calculator or visual changes. No tel links found in nine source pages; WhatsApp remains existing contact channel; confirm voice availability before adding visible call CTA. Public HTTP/browser runtime, Safari, external account verification and native Georgian review not confirmed. New landings remain blocked pending owner confirmation. Search snippets and business actions are platform-controlled, not guaranteed.

Follow-up: added missing static docs fragment target to all three catalogs; source link targets and four FAQ elements per landing checked. Browser scrolling and runtime remain unverified.


## 2026-12-11 — photo printing landing candidate
Document reference approved. Added RU/EN/KA photo-printing landings using existing shared styles and service-photo.webp. Six permanent SKUs checked against live approved workbook; 126 independent calculator comparisons passed (seven quantities per SKU per locale). Progressive PH10/PHA4 and whole-order POL discount explained; seasonal frame excluded. Static table, five FAQs, Service/Offer/BreadcrumbList, reciprocal language links, catalog photo/strips anchors, footer links, sitemap and llms updated. No tariff/core changes. Browser/Safari, native Georgian review, live HTTP and deployment pending. Await owner approval before next landing; external webmaster setup deferred.


## 2026-12-11 — shared mobile landing tariff tables
Owner screenshots confirmed clipped discount text on photo landings. Shared CSS v2 (max-width 700px): 40/25/35 columns, wrapping discount conditions, nonbreaking currency spans, visible overflow and consistent cell padding. Applied to all six existing landings; desktop CSS, tariffs, metadata and business logic unchanged. Static syntax checked; browser/device acceptance pending. Do not create next landing until owner approval.


## 2026-12-11 — sticker printing landing candidate
Owner accepted document/photo landings and mobile tariff table v2. Added three sticker-printing locales using shared CSS and existing service-stickers.webp; live workbook D-031/D-033 checked. Uncut sheet rates and cut order minima distinguished; cut offers omit fixed price. 36 engine comparisons of print tiers and minimum/total composition passed; not a full independent cutting formula audit. Catalog anchors verified in three locales; footer links, sitemap and llms updated. JSON-LD and inline JS parsed. No calculator, tariff or shared CSS changes. Browser/device, native Georgian and live HTTP checks pending. Await owner acceptance before next landing.


## 2026-12-11 — business card landing candidate
Owner accepted stickers. Added RU/EN/KA business-cards landings with two compact three-column tables, shared mobile CSS v2, service-cards.webp. Live workbook D-022/D-023: 84 calculator anchor comparisons passed (4 SKUs × 7 quantities × 3 locales). Visible totals for 10/50/100, cutting included, design from 30 GEL separately, availability and production confirmed per order. Added missing cards catalog anchors and footer links, sitemap 27 URLs, llms. JSON-LD and inline JS parsed. No tariff/core changes. Browser, Safari, live HTTP and native Georgian review pending. Await owner approval before next landing.


## 2026-12-11 — printing services landing candidate
Owner accepted business cards. Added RU/EN/KA printing-services landings using shared mobile CSS v2 and service-certificates.webp. Live workbook D-027 and independent formula compared against engine for three examples: 50 A6 flyers glossy 135 = 27.50 GEL, 10 A5 certificates glossy 200 = 23 GEL, 10 A6 postcards glossy 200 = 18 GEL, single side, normal coverage, artwork supplied, straight cutting included. Offers omit fixed prices. Added poly anchors and footer links; sitemap 30 URLs, llms updated. JSON-LD and inline JS parsed. No tariff/core changes. Local clone blocked by DNS; Chromium installed but complete local copy unavailable. Browser/device, runtime, live HTTP and native Georgian review pending. Await owner approval before next landing.


## 2026-12-11 — web development landing candidate
Owner accepted printing services. Added RU/EN/KA web-development pages, shared CSS v2 and service-web.webp. Live price workbook and products.js agree: S12/S13/S14 regular 250/650/1200 GEL, dated promotion 200/520/960 through 31 Dec 2026 Batumi time; S15/S16 1500/2400. Static dated promotion column, regular minimum prices in schema. Existing catalog anchors web/apps/support added, footer links, sitemap 33 URLs, llms updated. Seven FAQs per locale. Existing works manifest contains print examples only; linked live KADR site as demonstrable example, no fabricated portfolio. Inline JS and JSON-LD parsed; browser/device, runtime and native Georgian checks pending. No tariff/core changes. Await owner acceptance.


## 2026-12-11 — graphic design landing candidate
Owner accepted web development. Added RU/EN/KA graphic-design landings using existing service-design.webp and shared landing/footer styles. Live price workbook S0–S11 previously reconciled with products.js and all three catalog versions (48 comparisons); all are starting prices per project, printing separate. Three tables and six FAQs per locale, Service/Offer and BreadcrumbList JSON-LD parsed, canonical URLs checked. Static DP/brand/digital catalog anchors, homepage design links and shared footer links added; sitemap 36 URLs and llms updated. No pricing/core/CSS changes. Browser/Safari and native Georgian review pending; await owner visual acceptance before QR-menu landing.


## 2026-12-11 — QR menu landing candidate
Owner visually accepted graphic design and authorized landing 8. Added RU/EN/KA qr-menu pages using existing catalog QR image and shared landing/footer components. Live workbook Сверка каталога and Акции agree with products.js and localized catalog: S18/S19/S20 regular starting project prices 300/900/2000 GEL, seasonal 240/720/1600 through 31 December 2026 inclusive Batumi time; regular prices in schema, dated promotion in HTML. S21 improvements from 100 GEL/project and S22 maintenance from 120 GEL/month are separate; no mandatory subscription specified. Package claims limited to editing, ordering, orders/rewards respectively; multilingual scope and integrations agreed in quote. AMEDEO QR card identified only as printed related work, not a verified software project. Static QR catalog anchors, footer links across 42 canonical HTML pages, contextual web-development links, sitemap 39 URLs and llms updated. Local mobile table widths 40/30/30 and currency wrapping; no shared CSS, tariff, calculator or business logic changes. JSON-LD parsed, three table rows per locale and canonical paths checked. Browser/Safari, native Georgian review and live HTTP verification pending. Await owner visual acceptance before final overall audit.


## 2026-12-11 — final acceptance / maintenance
Owner visually accepted all eight service directions (24 localized landings): documents, photos, stickers, business cards, printing services, web development, graphic design, QR menus. Targeted acceptance fixes: clarify ready-to-print artwork FAQ (3 locales), 36 uniquely named graphic design links and existing product deep links, align 12 basket/legal footers with eight service links, add Open Graph to nine legal pages. No changes to calculators, cart storage, global styles or prices. Live price workbook revision 2026-12-09 checked against the localized landing tables; three poly examples executed against current print engine (27.50/23/18 GEL). 39 sitemap URLs; 3 baskets excluded. Existing robots policy retained. Static audit is not live indexing or real device QA. Browser/mobile widths and Safari, actual cart navigation, network assets and consent/event delivery remain to be checked on real devices.

### Seasonal maintenance deadlines (Batumi UTC+4)
Commercial offers end 2027-01-01 00:00: products.js kadrSeasonalActive and S12/S13/S14/S18/S19/S20 discount logic, cart-core.js sendOrder stale-offer guard; retain regular prices. Remove/archive expired offer text and third table column in web-development/index.html and qr-menu/index.html plus en/ and ka/ equivalents (six files); retain regular Service/Offer values, check catalog OfferCatalog for expired offers, remove expired NYFRAME and holiday collection references in index.html/en/index.html/ka/index.html and catalog equivalents if present. Home blocks #web-new-year-offer and #new-year use runtime gating; static offer markup still needs cleanup. Winter decoration ends 2027-01-08 00:00; inspect home/catalog seasonal hero/footer/snow/garland and sound.js; do not remove early. No separate AI price list. Owner to configure search consoles independently; no guaranteed recommendations or indexing.



## 2026-12-19 — review translations
Added manually stored EN/KA translations for four existing reviews, localized original/translation controls and language attributes. Original text, ratings, authors, dates and Google links preserved. No external translation service. Georgian wording awaits native review.


## 2026-12-19 — homepage positioning
Updated visible hero heading and copy in RU/EN/KA to distinguish local printing from worldwide design and web development. Metadata, structured data, URLs and styles unchanged.

## 2026-12-20 — legal documents completion
- Updated RU, EN and KA privacy policies to disclose Cloudflare Pages as the primary host and GitHub Pages as the active backup host.
- Recorded completion of the legal-document update and final audit in README and HANDOFF.
- Added `TECHNICAL_BACKLOG.md` for follow-up work intentionally outside this legal-document change.

## 2026-12-24 — stage 2 CSS cache consistency verification

Verified all 52 HTML files in the current Git tree. The 45 substantive pages share `style.css?v=36` and `legal.css?v=2` after repairing 27 previously stale service/legal pages. The other 7 HTML files are redirect/verification shells without these styles. Existing component-specific versions remain `business-cards.css?v=7` and `portfolio.css?v=10` where loaded. No changes to prices, copy, SEO, JavaScript, seasonal expiry or visual layout. Token variables are `--kadr-*` namespaced; existing legacy selectors and `!important` overrides were not mass-refactored. Live `kadr.services` HTML and CSS could not be retrieved by the available web tool, and Safari/computed-style QA remains pending. The third stage is not authorized.

## 2026-12-24 — stage 3 home editorial normalization

Owner accepted stage 2 and authorized stage 3 for home pages only. Updated RU/EN/KA home service presentation into two editorial sections: six print categories and two design/development categories, preserving all eight card images, labels, URLs and descriptions. Cards now use unboxed image-led surfaces and restrained hover underlines; no new marketing claims or dependencies. Refined existing hero headline measure, copy rhythm and icon hover without changing title, banner, SEO or seasonal behavior. Updated home-only CSS versions to `home-shared-2.css?v=2` and `home-shared-5.css?v=2`. Changes are scoped to the three home pages and their shared home CSS; no catalog, basket, portfolio or landing CSS was edited. Browser and Safari visual verification is still pending. Stop for owner visual acceptance before any further redesign.

## 2026-12-24 — mobile browser theme and portfolio navigation

- Added the existing burgundy `theme-color` (`#6A0E0E`) to pages missing it, including portfolio, service landing pages and legal pages, in RU/EN/KA. No SEO URLs or business content changed.
- Added localized Portfolio links to desktop and mobile menus on the eight service landing pages and basket for each language. Existing home/catalog navigation and contact links retained.
- The Safari bottom toolbar is browser-controlled: `theme-color` is a hint and does not guarantee a burgundy or transparent toolbar. Manual testing in Yandex Browser and Safari is pending.

## 2026-12-25 — Stage 4 Anti-Slop Design Normalization

1. Portfolio: `portfolio.css` refined for image-first square covers, typographic captions, quiet tags and restrained dividers; `portfolio/index.html`, `en/portfolio/index.html`, `ka/portfolio/index.html` cache key updated. All 17 project records and images retained. Filtering, lightbox, modal and direct project query handling unchanged.
2. Digital services: `stage4-services.css` added; nine RU/EN/KA web-development, graphic-design and qr-menu landing pages show existing manifest-backed projects and localized direct `?project=` links. Kimbap is identified as a printed menu with QR code, not a digital QR-menu system.
3. Printing: `stage4-print.css` added and linked to fifteen localized print landing pages. Hero imagery and editorial typography normalized; pricing and commercial controls unchanged.
4. Static checks: all 27 affected HTML pages inspected in batches for CSS references, theme metadata and relevant portfolio links. All three portfolio pages retain 17 cards; case IDs match the current manifest. This does not constitute rendered visual QA or functional browser testing.
5. Not performed: physical mobile Safari/Yandex tests, full desktop breakpoint screenshots, keyboard/VoiceOver interactions, JS runtime regression tests, CDN deployment verification.

### 2026-12-25 — Stage 4 owner screenshot corrections
- Portfolio technical tags now wrap as complete metadata tokens, without orphaned separator bullets or broken measurements.
- Modal and zoom close controls use stable border, background and cross geometry across interaction states; keyboard focus remains visible.
- Digital landing case imagery uses explicit dimensions and a compact horizontal thumbnail/text arrangement on mobile. The two existing case images per landing remain unchanged.
- CSS cache versions bumped for all RU/EN/KA portfolio and digital landing pages; two visible case images now load eagerly.
- Source-level verification only. Live Safari visual confirmation is pending owner review.

## 2026-12-25 — Unified commercial landing navigation
- Standardized the related-services section on all 24 landing pages (8 services × RU/EN/KA): consistent heading, three localized linked rows, and preserved catalog/home actions.
- Replaced repeated 'Real projects' heading plus link with a single localized portfolio CTA on nine digital-service pages.
- Added scoped styles in stage4-services.css?v=3 and loaded the stylesheet on print-service pages.
- No changes to pricing, checkout, copy outside these navigation blocks, legal text, SEO metadata, images or analytics.
- Source-level checks confirmed the expected navigation and CSS reference on 24/24 pages; real-device browser and production cache verification remain pending.
