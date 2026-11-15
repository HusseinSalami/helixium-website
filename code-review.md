# Adversarial code review

Independent reviewer: Aristotle subagent, read-only review. Seven v2 rounds and six fresh v3 rounds are represented here; the reviewer did not edit the repository.

## Round 1

Found locale links escaping to English, incomplete locale semantics, unverified ERP CTA hostname, an unlisted no-card claim, duplicate SEO output, ambiguous agent claims, partner placeholder wording, mobile CTA styling, incomplete RTL properties, contact-link affordance, decorative glyph exposure, contrast, and reduced-motion gaps.

Disposition: fixed locale-aware links, static locale root layouts, fallback labeling, metadata/sitemap coverage, illustrative workflow labeling, partner wording, mobile CTA styles, logical RTL properties, contact link styling, decorative glyph hiding, brighter muted text, and reduced-motion support.

## Round 2

Found root English inner routes missing the shared shell, static Arabic/French documents with the wrong root language direction, localized footer escape, generic mobile language controls, semantic footer/panel issues, and incomplete contact autofill.

Disposition: fixed with separate English and localized root layouts, static `lang`/`dir`, localized footer home links, complete mobile locale controls, semantic headings/regions, and contact autofill attributes.

## Round 3

Found generic localized metadata, `/en` duplication, Solutions duplicating Products, and remaining claim/launch verification residuals.

Disposition: removed the `/en` static tree in favor of root English canonical routes, added route-specific localized canonical/alternate metadata, and implemented a distinct Solutions overview. Launch verification residuals remain explicitly documented.

## Round 4

Found metadata imports and route wiring risks after the route-group restructure.

Disposition: corrected import paths and dynamic page props; production build and lint returned green.

## Round 5

No remaining structural findings. The reviewer confirmed localized links, semantic regions, RTL styling, distinct Solutions content, route-specific metadata, and no broken internal routes.

## Round 6

Found missing OG assets for module and solution-detail metadata, incomplete translation review labeling, unsupported Payroll and field-service plan assignments, and missing claim inventory entries for no-credit-card and deployment wording.

Disposition: mapped detail pages to existing OG assets, added the required machine-drafted translation label, changed unsupported matrix cells to Contact us, and listed the claims for owner verification.

## Round 7

Found the static-export locale document limitation, incomplete Arabic/French body translations, and mailto progressive-enhancement risk.

Disposition: localized pages now bootstrap document `lang` and `dir` before content display, forms retain an explicit no-JavaScript mailto action, and the translation/static-export limitation remains a documented launch residual.

## v3 Round 1

The fresh v3 review found annual-cycle labeling, cross-currency savings math, missing mobile comparison guidance, focusable mock actions, light-theme contrast, grouped OG assets, and mixed-language surfaces. It also challenged approved numeric prices, the required proof row, and the explicitly allowed `Sample data` label.

Disposition: kept the user-approved prices, proof row, and sample-data label; corrected annual `/year` labeling, billing toggle semantics, non-USD savings behavior, the Olympus 20-user cap, mobile comparison cue, disabled mock controls, light-theme contrast, add-on USD labels, and page-specific OG assets.

## v3 Round 2

The targeted review confirmed those fixes. Remaining findings were incomplete visible localized copy, static-export root `lang`/`dir`, generic competitor source URLs, and Lighthouse trace-gatherer warnings.

Disposition: localized the home hero, cards, process, product mock, pricing, savings, and footer; retained the static-export language limitation as a documented residual; kept competitor cells as `Check` with the supplied official source pages; and recorded the trace warning with the Lighthouse evidence.

## v3 Round 3

The reviewer confirmed the localized home experience and found grouped OG assets, add-on currency ambiguity, and the footer's hybrid wording.

Disposition: created route-specific OG assets, labeled add-ons in USD, and changed the footer to `Cloud or on-premise`.

## v3 Round 4

The reviewer found English fragments in localized pricing: unit suffixes and the neutral roadmap note.

Disposition: localized `/month`, `/year`, per-venue units, and the neutral local e-invoicing roadmap sentence without making a compliance claim.

## v3 Round 5

The reviewer confirmed the unit labels and found only the English roadmap note remaining on Arabic and French pricing.

Disposition: localized that note while retaining the same neutral meaning and the English source wording for the English market view.

## v3 Round 6

Final verification: pass. No new findings remain. The static-export root language attribute and Lighthouse trace-gatherer warning remain documented residuals, not product-claim or visual blockers.

## v3 Polish Round 1

The fresh polish review found localized plans and compare content still in English, light-theme contrast and focus concerns, plan JSON-LD that did not expose the full centralized bundle, uneven Endomedix optical sizing, and remaining jargon. It verified the team photos, balanced hero wrapping, single plans card set, approved matrix, and 10-user savings default.

Disposition: localized plan FAQ/matrix and compare rows, strengthened light-theme muted/focus colors, aligned plan JSON-LD variants and annual offers with bundle rows, simplified public copy, and improved Endomedix sizing.

## v3 Polish Round 2

The follow-up review found only the static-export root language semantics, English localized plan JSON-LD, an untranslated Compare breadcrumb, and two jargon phrases.

Disposition: plan JSON-LD now derives localized bundle properties from the same rows as the visible matrix, Compare breadcrumbs are localized, and the remaining jargon is removed. The static-export root `lang`/`dir` limitation remains documented.

## v3 Polish Round 3

Final read-only verification was requested after the last committed metadata polish; the remaining static-export root language limitation is the only accepted residual.

## Remaining launch verification

- Set `NEXT_PUBLIC_ERP_APP_URL` to the confirmed production ERP `/signup` URL before release; the repository default is a placeholder pending verification.
- Verify the product, no-credit-card, Cloud/on-premise/hybrid, and partner/customer claims against approved launch copy.
- Complete native review of Arabic and French copy; current translations are machine-drafted, pending native review.
- Recheck `public/_redirects` against the source Wix sitemap before publishing.
- The portfolio has six unique optimized images for seven requested cards; the ball-game card reuses a source image because no seventh verified asset was available.

## Evidence lanes

- Build: PASS in `build-v3-final-polish.log`; 73 static pages generated.
- Lint: PASS in `lint-v3-final-polish.log`.
- Internal link scan: PASS, 0 broken generated internal links.
- Lighthouse: `lighthouse-home-mobile-polish-fixed.json` and `lighthouse-plans-mobile-polish-fixed.json` score 100 in all four categories. Logs include the recurring Chrome trace-gatherer warning for trace-dependent audits.
- UX: `polish-fixed-home-*.png`, `polish-fixed-plans-*.png`, `polish-fixed-compare-*.png`, `polish-fixed-about-*.png`, and `polish-fixed-home-ar-*.png` are fresh full-page captures after scrolling.
- No `packages/*` symbols were touched; call sites: none.

## Fresh independent review

The independent review found trial-card destination ambiguity, client-only localized document semantics, incomplete translation-check coverage, ERP JSON-LD offers that were not visible on `/erp`, a generic static 404, and relationship wording that implied partnerships.

Disposition: Pantheon trial cards now use `erpUrl`; Olympus wording now says to talk with us about an ERP trial or book a demo; English, Arabic, and French use separate static root layouts with correct `lang` and `dir`; the checker now covers text, alt, accessibility attributes, metadata, document language, direction, and localized static 404 files; `/erp` JSON-LD no longer emits invisible price offers; localized 404 HTML files are included; relationship labels and logo alts are neutral.

The follow-up review confirmed the static locale roots and expanded checker. Its remaining findings were fixed in the final polish: localized `404.html` outputs and checker coverage were added, Olympus CTA wording was aligned with its contact destination, and the logo strip's accessible label and source alts now use neutral relationship wording. No CRUX, AutoSDE, or push was run.

Final confirmation: clean for the requested fixes. The only launch-only residual is verifying the production `NEXT_PUBLIC_ERP_APP_URL` signup endpoint.

## MatchPulse live deployment review

The fresh independent review checked the deployed World Cup 2026 screens and the marketing delta. It found venue wording that was stronger than the fan-facing evidence, progression/live wording that was not demonstrated by the captured `Upcoming (0)` state, a pending publication-rights question for visible leaderboard handles, and a performance trade-off from eager loading the below-fold homepage proof image.

Disposition: softened the venue copy to describe a shared fan-facing prediction destination and an optional venue deployment, changed ranking language to compare position rather than claim progression, changed live-tournament wording to a tournament experience, and recorded the leaderboard-image rights question in `DECISIONS.md`. The eager image load remains intentional because lazy loading produced a dark empty block in full-page captures; explicit dimensions preserve layout stability. The reviewer confirmed the external link attributes, WebP dimensions, localized alt text, localized metadata/JSON-LD, and generated internal links.

## Approved pricing update review

An independent read-only pricing review found one important finding: visible Elysium cards carried “From” semantics while JSON-LD Offer names did not. It also checked the five market tables, annual 10x math, included-user and extra-user policy, monthly/annual onboarding copy, 10-user Olympus savings comparison, localized Arabic/French strings, absence of stale prices or 5/20-user defaults, and neutral e-invoicing wording.

Disposition: added localized “from” semantics to monthly and annual Elysium Offer names, rebuilt, reran lint, and recaptured the evidence. The current rendered state quotes onboarding and data migration on both monthly and annual cycles.

Evidence: `build-pricing-approved.log`, `lint-pricing-approved.log`, `lighthouse-home-mobile-pricing-approved.json`, `lighthouse-plans-mobile-pricing-approved.json`, `lighthouse-compare-mobile-pricing-approved.json`, and the `pricing-approved-*.png` captures.

## Current removal and route review

The fresh independent review checked retired-product removal, field-service route consolidation, the compact header, redirects, logo treatment, pricing, SEO, RTL, and generated output. It found stale generated artwork, incomplete disclosure semantics, missing localized compatibility redirects, and relationship wording that was stronger than necessary.

Disposition: rebuilt from a clean `out/` directory; removed the obsolete artwork; changed dropdowns to ordinary disclosure links with persistent controlled targets and visible-opener Escape focus; added localized slash/no-slash compatibility redirects; neutralized customer relationship wording; and confirmed the retired product name remains only in the required checker regex.

## Current final verification

The final independent review confirmed production metadata base, disclosure focus restoration, field-service canonical routing, redirect uniqueness, header no-wrap protection, bundle/pricing consistency, translation/product-language checks, sitemap, canonicals, OG/Twitter metadata, and absence of the retired product from active source and output. It found one remaining “flat/fixed pricing” phrase in the canonical plans and savings copy.

Disposition: changed all remaining public pricing language to “company-based pricing with included users,” then rebuilt, linted, recaptured screenshots, and reran Lighthouse.

Evidence: `build-v4.log`, `lint-v4.log`, `lighthouse-home-mobile-v4.json`, `lighthouse-plans-mobile-v4.json`, and the final Playwright PNG captures.

## Official logo delta review

Fresh independent read-only review of `a2a6f5f..8534e83` covered official artwork fidelity, accessibility, static assets, OG rendering, favicon registration, JSON-LD, and dark-surface treatment. No files were edited; CRUX, AutoSDE, and push were not run.

Findings and dispositions:

- Medium: OG cards could depend on external image URLs. Resolved by embedding the checked-in official icon and wordmark pixels as data URIs in every `public/og/*.svg`; the final local screenshot shows the white artwork on the dark home card and `git grep` finds no production-hosted logo references in those SVGs.
- Low: the checked-in PNG favicon was not registered. Resolved by registering `/media/brand/favicon.png` alongside `/favicon.svg` and `/apple-touch-icon.png` in English and localized metadata.

Final verification: the invented gradient H and `brand-mark` are absent from tracked source; header, footer, ERP mock, About badge, favicon SVG, PNG/Apple icons, Organization JSON-LD, and OG assets use the supplied artwork. Build and translation/product-language checks pass in `build-logo.log`; lint passes in `lint-logo.log`; the worktree is clean at the final commit.

## Homepage repositioning review

Fresh independent read-only review of `3acc930..HEAD` covered company-level homepage positioning, moved ERP content, localized routes, SEO and OG metadata, accessibility, links, and build risks. No CRUX, AutoSDE, or push was run.

Findings and dispositions:

- P2: localized pages referenced the English homepage OG artwork. Resolved by adding the language-neutral official-brand `public/og/localized.svg` and selecting it for Arabic and French metadata.
- P2: English layout and page-level OG descriptions could drift. Resolved by aligning the layout message with the canonical company-level description, including MatchPulse, and adding `siteName` to localized OG metadata.
- P3: the product-path container was a generic labelled `div`. Resolved with a named `section` and `aria-labelledby`.
- P2: moving pricing and automation reduced homepage discoverability. Resolved with localized “plans and savings” links in the ERP flagship section.
- P3: homepage copy existed in two sources. Resolved by removing unused `homeTitle` and `homeLead` fields from the shared translations.

The review verified that Pricing preserves the plan grid, savings calculator, five-step automation content, and localized routes. Final build, lint, and screenshot evidence were recaptured after fixes.

## Final plans, navigation, and favicon review

One fresh independent read-only review covered the final diff for the three locales, bundle placement, Coming soon treatment, comparison cleanup, onboarding/trial FAQ and JSON-LD, Products navigation behavior, RTL, accessibility, and favicon metadata/assets. No files were edited; no CRUX, AutoSDE, or push was run.

Findings and dispositions:

- Workflow automation is now Elysium-only while Elysium remains the higher tier and keeps the "Everything in Olympus" inheritance wording; the explicit tier decision resolved the prior ambiguity.
- Odoo Standard is the only comparison competitor because it is the only cited published price; QuickBooks and Zoho comparison rows/source links were removed.
- Payroll is removed from Olympus and the 14-day trial FAQ, shown as included in Elysium/module coverage in all locales, and retained only in the separately requested ERP/homepage/module-list mentions.
- Onboarding and Excel/QuickBooks/Odoo migration are quoted on every plan in en/ar/fr; annual “two months free” remains only the billing discount.
- SiteHeader Products closes on outside pointer/touch, Escape, focus-out, and selection for desktop/mobile; localized labels and aria-expanded/controls remain intact.
- The favicon ICO contains 16/32/48 entries; 32px and 180px PNGs use the supplied official icon with a white rounded backing; unfaithful SVG metadata/file was removed.

Final evidence: `build-final.log`, `lint-final.log`, `translations-final.log`, `ux-proof.log`, `product-menu-red-first.log`, `free-wording-scan-final.txt`, the plans locale screenshots, and favicon before/after captures. All final lanes passed.

## Final tier-content correction

The latest product decision removes the Payroll Coming soon marker: Elysium cards, module coverage, and derived JSON-LD now show Payroll as included in en/ar/fr; Olympus and the trial FAQ remain excluded. Workflow automation remains an included Elysium-only addition.

## Final navigation follow-up

The follow-up review of the working-tree diff found one important Products-menu edge case: the document pointer handler could close `mobileOpen` on a hamburger pointerdown, then the button click could toggle the mobile menu back open. The final fix exempts `.menu-button` from outside dismissal and clears `openMenu` in the hamburger click handler (`components/SiteHeader.tsx`). The final local Playwright proof covers desktop and mobile Products dismissal by outside pointer, Escape, focus-out, item selection, and hamburger interaction in English, Arabic, and French. No remaining findings were reported after the targeted recheck.

## Tier correction recheck

A fresh independent read-only review checked the latest working-tree diff. No findings were reported: Payroll is included only in Elysium, has no localized Coming soon marker, remains out of Olympus and all trial FAQs, and Workflow automation remains an Elysium-only included feature. The reviewer also confirmed that the cards, module matrix, and derived JSON-LD consume the corrected centralized data.
