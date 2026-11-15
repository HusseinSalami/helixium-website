# Plans, comparison, navigation, and favicon update

## Outcome

English, Arabic, and French now share the corrected plan/comparison content, localized FAQ/metadata, RTL-safe caption styling, Products-menu dismissal behavior, and official Helixium favicon artwork.

## Decisions to evaluate

D1 Keep Workflow automation unchanged pending the tier decision. Why: Elysium currently inherits Olympus while the request says to move Workflow automation to Elysium. If overruled: update cards, matrix, FAQ, structured data, calculator copy, and ERP comparison consistently.
D2 Keep Odoo Standard as the only price comparison. Why: it is the only competitor with a cited published price in PRICING-SOURCES.md. If overruled: restore only a competitor with a comparable published source in every locale and surface.
D3 Use the official black-outline icon on a white rounded backing and remove the unfaithful SVG entry. Why: the existing SVG was a redraw and the source artwork is otherwise invisible on dark tabs. If overruled: provide a faithfully traced SVG and restore its metadata entry.

## Open questions

- Should Elysium remain higher and inherit Olympus, or should Workflow automation become Elysium-only? Default: leave Workflow unchanged and report the conflict.

## Gate facts

- Publish settings: local commit only; no push, DNS, Cloudflare, Wix, deploy config, secrets, CRUX, or ERP edits.
- Payroll: Olympus no longer lists it; Elysium lists it as localized Coming soon; module coverage uses the existing localized Coming soon cell.
- Trial FAQ: Payroll removed in en/ar/fr; FAQ JSON-LD derives from the same localized data.
- Onboarding and Excel/QuickBooks/Odoo migration are quoted with setup on every plan and cycle; annual two-month billing discount remains.
- Products menu: shared SiteHeader closes on outside pointer/touch, Escape, focus leaving the menu, and item selection; labels and aria state remain localized.
- Product-like controls found: SiteHeader Products (desktop/mobile), SiteHeader language menu, native market selects in MarketPricing/SavingsCalculator, native interest select in Forms, billing buttons, and FAQ details. Only the shared custom header menu needed this fix.
- Favicon: generated 16/32/48 ICO and 32/180 PNG assets from `public/media/brand/helixium-icon.png`; both metadata paths use ICO/PNG/Apple icons for every locale; no manifest file exists.
- Unrelated payroll mentions remain by request: `components/HomePage.tsx:17,23,44,50,71,77`; `components/MarketingPages.tsx:18,32,44,118,126,131,144,154,164,171`; `public/llms.txt:7`; `lib/content.ts:66`.
- ERP origin/WIP audit still assigns Payroll and Workflow automation to Olympus, with Elysium inheriting Olympus; this disagrees with an Elysium-only outcome.
- Build/test lanes: final build and translation/product-language checks use `build-final.log`; lint uses `lint-final.log`; UX proof uses `ux-proof.log`.
- Adversarial review: two independent rounds plus a final targeted recheck; the first found two issues, the second found the mobile hamburger edge case, and the final recheck verified all fixes.

## Evidence

- `product-menu-red-first.log`, `ux-proof.log`, `build-final.log`, `lint-final.log`, `free-wording-scan-final.txt`, `erp-catalog-audit.txt`, and `code-review.md`.
- Plans captures: `plans-en-after.png`, `plans-ar-after.png`, `plans-fr-after.png`, `plans-ar-mobile-after.png`.
- Favicon captures: `favicon-before-light.png`, `favicon-before-dark.png`, `favicon-after-light.png`, `favicon-after-dark.png`, and `apple-touch-after.png`.

## Residuals

Workflow bundle placement remains open. The deployed preview origin was not allow-listed, so UX evidence uses the matching local production build. Other repositories in the shared workspace have unrelated user changes; this branch's worktree is clean.
