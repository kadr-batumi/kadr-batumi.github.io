# KADR Design Guidelines

Status: mandatory for all future visual/UI changes. Owner-approved first-stage visual normalization, 2026-12-24.

## Purpose and scope
Preserve KADR's established paper-and-burgundy identity. Apply editorial typography, Swiss composition (clear grid, deliberate alignment, visual hierarchy, restrained ornament), and consistent interaction patterns. This document is a review standard, **not authorization for a redesign or bulk CSS migration**.

## Existing identity
- Keep the existing Georgia serif display headings and the current system-ui body typography unless a separate visual comparison and owner approval authorize a change.
- Existing colors already present in the source: primary ink/burgundy `#521c20` (legacy `#481819`, `#551e20`), paper `#f5eddf`, light surface `#fcf8ef`, borders `#cdbba5`; existing contextual colors remain until individually reviewed. These are **reference tokens**, not a mandate to replace all legacy values.
- Do not introduce colors without checking the actual existing palette and contrast. Avoid neon glow and gratuitous glassmorphism, gradients, or shadow effects. Brand-justified seasonal decorations may remain.
- Use authentic KADR projects, actual UI and printed work. No invented client logos, testimonials, performance figures, business metrics, or outcomes.

## Proposed design tokens (for new or individually approved components)
```css
:root {
  --kadr-ink: #521c20;
  --kadr-paper: #f5eddf;
  --kadr-surface: #fcf8ef;
  --kadr-border: #cdbba5;
  --kadr-radius-xs: 4px;
  --kadr-radius-sm: 8px;
  --kadr-radius-md: 12px;
  --kadr-space-1: 4px;
  --kadr-space-2: 8px;
  --kadr-space-3: 12px;
  --kadr-space-4: 16px;
  --kadr-space-6: 24px;
  --kadr-space-8: 32px;
  --kadr-space-12: 48px;
  --kadr-space-16: 64px;
  --kadr-border-subtle: 1px solid var(--kadr-border);
  --kadr-shadow-overlay: 0 8px 24px #48181920;
  --kadr-motion-fast: 150ms;
  --kadr-motion-base: 200ms;
  --kadr-motion-slow: 250ms;
}
```
These values document approved candidates. Do **not** inject the block globally or replace existing CSS mechanically. Validate contrast and computed styles first.

## Typography and layout
- Display: Georgia serif; body and controls: existing system-ui. Preserve current brand hierarchy.
- Define component roles before implementing: display/H1, H2, H3, body, lead, label, caption, price. Prefer responsive `clamp()` for large headings, comfortable line height, readable text measures, and intentional letter spacing.
- Align elements to an explicit responsive grid, consistent baselines and spacing scale. Prefer purposeful asymmetry over arbitrary decorative balance.
- Avoid nesting cards inside cards, excessive badges and redundant icons. Icons should communicate an action or category, not fill empty space.
- Radius guidance: 4px for small controls, 8px for secondary surfaces, 12px for larger surfaces. Exceptions (circular icon controls, pill chips, existing product images) require a documented functional or brand reason.
- Prefer borders and spacing to shadows. Use a restrained overlay shadow only where depth clarifies layering.

## Interaction and accessibility
- Distinct hover, active, focus-visible and disabled states. Hover should not be the only affordance; disabled states must remain legible.
- Keyboard focus must be clearly visible via `:focus-visible`, with sufficient contrast; do not indiscriminately suppress outlines. Avoid focus rings after normal pointer clicks.
- Target mobile touch areas of at least 44 × 44 CSS px without enlarging icons unnecessarily. Keep sufficient spacing between adjacent targets.
- Respect `prefers-reduced-motion` for CSS and JavaScript animation. Use 150–250ms for routine transitions; any continuous decorative animation must be justified and pausable or reduced.
- Mobile-first; validate Safari on iPhone, keyboard interaction, dialogs, dropdowns, safe areas and reduced motion. Static inspection alone is not browser QA.

## Localization and release safety
- RU, EN and KA must remain visually and functionally consistent; test long translations and Georgian text wrapping.
- Keep URLs, canonical/hreflang, sitemap, metadata, legal pages, calculators, tariffs, commerce behavior and seasonal expiry dates unchanged unless separately authorized.
- Do not bulk-delete CSS overrides. Determine computed cascade, reason for the override, and effect on each language and breakpoint first.
- Before changing UI: capture current state, scope the smallest change, check keyboard/mobile/reduced motion and all three languages, and report limitations honestly.
- Stage 1 authorization is limited to this standard, opaque non-blurred header with identical geometry/sticky/menu/garland, and confirmed accessibility corrections. Stop for owner acceptance before broader visual normalization.


## Stage 2 implementation log (2026-12-24)
Scope: targeted normalization, not a redesign. Approved tokens were defined in `style.css` without replacing legacy component styling globally.
- `style.css`: palette/spacing/radius/motion tokens, catalog tile border/radius and disabled button semantics.
- `business-cards.css`: 44px catalog modal close and quantity preset touch targets; consistent 8px preset radii, quiet hover/active and keyboard focus.
- `portfolio.css`: 8px filter radii, 44px filter targets, controlled hover/active/focus/disabled states; 44px close target with unchanged 14px cross and no double halo.
- `legal.css`: consent panel 12px radius, restrained existing shadow token, 44px consent buttons and language link radius.
- HTML pages updated only to bump CSS cache keys; no content, SEO, links, business logic or seasonal scripts were changed.
- Preserved deliberately: site hero geometry, grid columns, image assets, portfolio data, typography (Georgia/system-ui), seasonal gradients and animation, overlay depth shadows, cart totals and product selection.
- Not yet validated in a real browser: computed cascade at 320/390/430/768/1440px, mobile Safari, contrast and live CDN publication. A manual visual QA pass is required before calling this complete.
- Future work: review other legacy overrides only after inspecting computed styles; do not replace them automatically.

### Stage 2 closing technical check (2026-12-24)

- Inspected the full Git tree (52 HTML files). 27 service/legal pages had stale shared CSS query strings; aligned them to `style.css?v=36` and `legal.css?v=2`. The other 18 styled pages were already current; 7 redirect/verification shells do not load these styles.
- `--kadr-*` tokens are isolated from legacy `--ink`/`--line` and are applied only to reviewed selectors. No new `!important`, generic global selectors, or duplicate rule blocks were introduced by this closing correction.
- No confirmed source-level RU/EN/KA mismatch in the revised catalog dialog, portfolio modal, filters, or legal language controls. The existing RU-only homepage portfolio stylesheet load was already present and does not create a modal on that page; not altered in this limited fix.
- The primary domain and stylesheet were unreachable through the available web tool; publication, Safari, visual comparison and computed cascade remain unverified. Manual iPhone checklist is in `TECHNICAL_BACKLOG.md`.
- Stage 3 remains blocked pending owner approval.

### Stage 3 home editorial treatment (2026-12-24)
- Keep existing hero H1, hero banner, Georgia, paper/burgundy palette and winter decorations. Balance text by measure and spacing; no slogans, badges or invented figures.
- Home services: one heading for all services, followed by two typographic division labels and eight original links: six print, two digital. Use 3-column print and 2-column digital grids on wide screens; both use 2 columns on narrow screens.
- Image-led service links have no additional card border or background; their image crops and text remain intact. Fine horizontal rules divide disciplines. Avoid extra nested containers.
- Stage 3 home CSS versions: `home-shared-2.css?v=2` and `home-shared-5.css?v=2`. Test long Georgian words at 320px and image/card alignment at 390/430/768/1440px.
- No publication or Safari visual verification is claimed. Stop for owner visual acceptance.

## Stage 4 implementation (2026-12-25, pending owner visual acceptance)
- Portfolio: a scoped final layer in `portfolio.css` prioritizes existing square project imagery, removes cover borders, aligns caption spacing and typography, and presents technical tags as quiet inline metadata. All 17 existing projects and image assets remain unchanged; existing filtering, dialogs and `?project=` logic remain untouched. Portfolio pages use `portfolio.css?v=11`.
- Digital landing pages: `stage4-services.css` and localized inline HTML case links to manifest-backed projects on web development, graphic design and QR-menu. The QR-menu example explicitly describes a *printed* menu with QR code, not a delivered digital QR-menu implementation. All links preserve language and project ID.
- Print landing pages: `stage4-print.css` refines the existing hero, editorial headings, spacing and dividers. Prices, tables, images, controls and order sections remain unchanged.
- RU/EN/KA source checks: 17 portfolio cards in each locale; selected digital case IDs exist in the existing manifest; 27 target HTML pages reference the appropriate styles and share the burgundy theme metadata. Live browser visual QA, CSS computed cascade, keyboard/VoiceOver and mobile Safari testing have not been performed.

## Final normalization acceptance and maintenance gate (2026-12-25)
Owner accepted Stage 4. The proposed Stage 5 copy-editing phase is cancelled: retain existing wording and translations. The approved paper/burgundy, Georgia/system-ui editorial composition, portfolio image presentation, service layouts, navigation and interactive geometry are the mandatory baseline for future changes. Do not re-open redesign work or mechanically apply candidate tokens. For any confirmed defect, reproduce first, patch minimally, then verify RU/EN/KA, keyboard focus, iPhone Safari, reduced motion and resource versions. Final Anti-Slop project closure is subject to owner's final technical acceptance; source review alone is not browser sign-off.

## Approved landing-page navigation pattern (2026-12-25)
Across all eight service landings in RU/EN/KA, the bottom navigation is a consistent 'Other KADR services' block: three relevant linked service rows with subtle separators and an arrow, followed by the existing 'All services' and 'Home' actions. Do not list the current service. Digital-service landings use one compact 'View real projects' button linking to the localized portfolio, without a repeated section heading or description. Keep the approved brand colors, existing page sections, prices, SEO and functionality. The implementation uses stage4-services.css?v=3, shared with print pages; avoid divergent local overrides.
