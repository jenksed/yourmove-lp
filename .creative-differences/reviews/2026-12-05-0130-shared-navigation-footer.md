# Creative Differences assessment — shared navigation and footer
Date: 2026-12-05. Command: treat. Scope: shared announcement, header, footer (homepage-owned, synced to all static pages and journal articles).

## Verdict
The header and footer did their jobs but could have belonged to any software company; now the footer closes the site like YourMove means it, and the header signs its work with the M's own planes.

## Direction
- **Product.** YourMove is independent, local-first, open-source software that carries your application work forward; you review and submit every application yourself.
- **Use.** First-time visitors deciding whether to trust an alpha, and returners finding docs, releases, and source. Desktop, one-thumb mobile, keyboard-only.
- **Character.** Confident, plain-spoken, independent.
- **The bright spot.** The footer: oversized wordmark and one closing line. The header stays quiet so page compositions carry the color.
- **Signature.** The M's forward momentum as a thin carry-forward rule (success green to #AAC5FF) under every header, plus the single line "The next move is yours."

## Scores
- Before: 15/24 (Rework). Task path 3 · Truth 3 · Native fit 3 · States 3 · Access 2 · Specificity 1.
- After: 19/24 (Close). Task path 3 · Truth 3 · Native fit 3 · States 3 · Access 3 · Specificity 3.
- Worst dimension before: Specificity 1 — logo-left/links-right/blue-rectangle header and identity-plus-three-columns footer with no product voice, no M motif, no editorial line.
- What earned after: footer closing chapter, carry-forward rule, 44px footer targets verified in render, menu keyboard flow verified (Enter opens, Tab lands with a solid ring, Escape returns focus).

## Coverage
Seen: homepage, how-it-works, evidence, get-started, journal index, representative article, docs index at 1280 and 390 via Playwright screenshots against the served static build; menu keyboard flow, aria-current, and footer target sizes evaluated in the render.
Estimated (~): largest-text scaling, screen-reader pass, 200% browser zoom.
n/a: loading, empty, error, and offline states — static shared chrome has no behavior that reaches them.
Performance: Not profiled. No console or page errors on 7 routes; no layout overflow at 390/768/1024/1440.

## Checked
- Detector run on public/ before and after (14 findings both runs, zero newly introduced).
- Playwright render matrix: 7 routes x 4 widths, header/footer element captures, mobile menu open/close, focus-ring and target-size assertions, reduced-motion media check.
- Shared-layout sync equality across all static pages; analytics attribute presence; CSS brace balance; npm run check:blog.
- In-app browser tool unavailable (no desktop app attached), so Playwright against the local static server stands in for the browser pass.

## Critical
None in shared chrome.

## Noticeable
- public/index.html (footer): desktop footer links measured 36px tall, below the 44px primary-touch guidance -> raised to min-height 44px (48px on small screens). Fixed.
- public/site-layout.css (announcement): dark full-width promo band stacked a third dark stripe between paper header and dark heroes and wrapped to three lines on mobile -> quiet paper strip with hairline divider; dark planned-release variant still overrides when scheduled. Fixed.
- public/site-layout.css (mobile menu): unstyled collapsed link list -> editorial sheet in Jost 600 with dividers, block CTA, elevation. Fixed.
- public/index.html (footer): support ask was a quiet underline any visitor could miss -> explicit bordered action with "Supporting development is always optional" beside it. Fixed.

## Minor
- Header wordmark 163px carried little authority in a 1550px shell -> 184px desktop, 158–168px mobile. Fixed.
- Header had no signature; every page opened with identical generic chrome -> 3px carry-forward gradient (success green to #AAC5FF, the M's plane colors) under every header. Fixed.

## Ask first
- public/index.html (nav): "Career evidence" is a core product-discovery page but lives only in footer/body links. Adding it to the header would change the navigation structure, so it stays out pending the owner's call.
- Footer keeps the established Product / Help / Open source grouping rather than a regrouped information architecture, for the same reason.

## Open decisions
- Whether the header CTA keeps its rectangular treatment long-term or adopts a rounder voice belongs to the site-wide button system, not to shared chrome alone.

## Findings ledger
- oops-error public/docs/index.html:44 — false positive: the copy gives the cause and the next step ("Something went wrong" with fix paths intact).
- oops-error public/docs/troubleshooting/index.html:26 — false positive: headline pairs the failure with "Here's the next move" and first-check guidance.
- hover-scale x8 (campaign.css, docs.css, focused.css, hero.css, styles.css) — outstanding: legacy page CSS outside shared-chrome scope; this treatment adds no new hover-scale instance.
- glow-shadow x1 (docs.css:37) — outstanding: docs-only, outside scope.
- tracked-caps-label x3 (docs.css:265, hero.css:57, hero.css:151) — outstanding: legacy page CSS; shared chrome already uses sentence case and this treatment adds none.

## Waived
Nothing waived; no chart exists to record waivers in.

## Worth keeping
- Green Signature B wordmarks, Quiet Ink tokens, Jost voice, and the dark footer ground.
- Every destination, analytics attribute, element ID, the menu's Esc/focus behavior, and the shared-layout sync mechanism.
- The truthful release announcement copy and the release-config authority behind it.

## Not checked
- Largest-text scaling, screen-reader pass, 200% browser zoom, and profiling (always, performance included).
- Vercel preview URL: no deployment integration is available in this environment, so verification is local-render only.
- scripts/navigation_checks.py still asserts the stale "Initial release planned for November 6" announcement string; it fails before reaching any chrome assertion on both baseline and this branch. Pre-existing fixture drift, not a regression from this work.

## Revision summary (self-check)
1. Cover the logo: the closing line plus "you review and submit every application yourself" and the always-optional support note could only be YourMove. Yes.
2. Neighbor test: a competitor would not close with applicant-decides language and an optional-support action. Changed the footer voice and the carry-forward rule; kept the four-item nav.
3. Containers: no cards added; one hairline divider separates signoff from link rows. Count did not grow.
4. Colors: dark ground, dark text, muted secondary, cobalt action, one signature gradient. Every color carries meaning.
5. Dots: none added anywhere in this treatment.
6. Task: Get started CTA is in the same header position on every page, reachable by Tab, operable by keyboard, min 44px.
7. Detector: rerun on changed files; zero newly introduced; ledger above explains every kept hit.
8. Fresh look: second pass on the element captures confirmed the footer pair is fair (same element, same viewport, baseline served from git HEAD); the header pair and menu capture corroborate. No further batch needed.
9. Not checked: listed above, performance included.

## Artifacts
- artifacts/nav-footer/comparison.html with before/after footer element frames, header and menu figures, scores, and ledger.
- artifacts/nav-footer/before/* (baseline renders incl. header, announcement, menu-open, per-page headers) and after-* captures.

## Addendum — final styling and polish layered on top
The earlier Superlist-grade polish layer (public/super-polish.css, public/super-polish.js, generator wiring) was restored from the working stash and reconciled with this treatment rather than applied blindly:
- Removed from the polish layer: sticky header positioning, the pill header CTA, and footer padding/heading overrides, so this treatment's shared-chrome decisions stand. Removed one new hover-scale instance (CTA hover lift) so the detector count stays at 14 with zero newly introduced.
- Kept from the polish layer: page-body typography, hero ambience, demo/product-frame elevation, section rhythm, card/accordion/console treatments, one-pass reveals, and focus safety.
- Fixed a malformed homepage script tag the original wiring patch left behind (`analytics.js` tag unclosed, which silently broke both analytics and the polish script on the homepage only). No other page was affected. Verified the script loads and reveals trigger on scroll with no console errors.
- Re-verified: build, check:blog, brace balance, JS syntax, computed styles (header relative, rectangular CTA, 88px footer rhythm, polish hero glows), and element screenshots.
