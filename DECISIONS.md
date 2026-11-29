# Plans, comparison, navigation, and favicon update

## Outcome

English, Arabic, and French now share the corrected plan/comparison content, localized FAQ/metadata, RTL-safe caption styling, Products-menu dismissal behavior, and official Helixium favicon artwork.

## Decisions to evaluate

D1 Workflow automation is Elysium-only while Elysium remains the higher tier and inherits Olympus. Why: removing it from Olympus and adding it to Elysium preserves the superset wording. If overruled: update plan cards, matrix, FAQ, and structured data consistently. Supersedes: leaving Workflow unchanged pending tier clarification, because the tier decision is now explicit.
D2 Payroll is included in Elysium with no Coming soon label. Why: the latest product decision makes the enterprise bundle available while keeping Payroll out of Olympus and the trial FAQ. If overruled: update localized cards, matrix, module coverage, and structured data consistently.
D3 Keep Odoo Standard as the only price comparison. Why: it is the only competitor with a cited published price in PRICING-SOURCES.md. If overruled: restore only a competitor with a comparable published source in every locale and surface.
D4 Use the official black-outline icon on a white rounded backing and remove the unfaithful SVG entry. Why: the existing SVG was a redraw and the source artwork is otherwise invisible on dark tabs. If overruled: provide a faithfully traced SVG and restore its metadata entry.

## Open questions

- None.

## Gate facts

- Publish settings: local commit only; no push, DNS, Cloudflare, Wix, deploy config, secrets, CRUX, or ERP edits.
- Payroll: Olympus no longer lists it; Elysium lists it as included in every locale; module coverage uses the included cell.
- Trial FAQ: Payroll removed in en/ar/fr; FAQ JSON-LD derives from the same localized data.
- Onboarding and Excel/QuickBooks/Odoo migration are quoted with setup on every plan and cycle; annual two-month billing discount remains.
- Products menu: shared SiteHeader closes on outside pointer/touch, Escape, focus-out, and selection; localized labels and aria state remain intact.
- Product-like controls found: Products and language menus, native market/interest selects, billing buttons, and FAQ details. Only Products needed this fix.
- Favicon: generated 16/32/48 ICO and 32/180 PNG assets from the official icon; metadata uses ICO/PNG/Apple icons; no manifest exists.
- Unrelated payroll mentions remain by request: `components/HomePage.tsx:17,23,44,50,71,77`; `components/MarketingPages.tsx:18,32,44,118,126,131,144,154,164,171`; `public/llms.txt:7`; `lib/content.ts:66`.
- ERP origin/WIP audit still assigns Payroll and Workflow automation to Olympus, with Elysium inheriting Olympus; this disagrees with the website's Elysium-only placement.
- Build/test lanes: corrected build and translation/product-language checks use `build-payroll-included.log` and `translations-payroll-included.log`; lint uses `lint-payroll-included.log`; UX proof uses the final locale captures.
- Adversarial review: two independent rounds plus targeted rechecks; all findings were fixed and the tier correction was independently verified.

## Evidence

- `product-menu-red-first.log`, `ux-proof.log`, the corrected build/lint/translation logs, `free-wording-scan-final.txt`, `erp-catalog-audit.txt`, and `code-review.md`.
- Plans captures: `plans-payroll-included-en-after.png`, `plans-payroll-included-ar-after.png`, `plans-payroll-included-fr-after.png`, plus the three mobile captures with the same prefix.
- Favicon captures: `favicon-before-light.png`, `favicon-before-dark.png`, `favicon-after-light.png`, `favicon-after-dark.png`, and `apple-touch-after.png`.

## Residuals

The deployed preview origin was not allow-listed, so UX evidence uses the matching local production build. Other repositories in the shared workspace have unrelated user changes; this branch's worktree is clean.
