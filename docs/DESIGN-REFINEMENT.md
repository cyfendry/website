# Cyfendry website: design refinement, de-AI simplification and hardening

This mirrors the audit-and-implement pass done on the Revoya site, adapted to Cyfendry's
government contracting audience. Brand identity, copy, positioning and functionality are unchanged.

## 1. Audit findings

| Area | Issue |
| --- | --- |
| Labels | 77 uppercase eyebrow labels across 25 files; most repeated the breadcrumb or the heading below them |
| Composition | Every interior hero identical (navy, grid texture, decorative side panel); every page ended in the same textured CTA |
| Redundancy | UEI / CAGE / NAICS shown three times on the home page; the hero "snapshot" card made the mobile hero ~1.5 screens tall |
| Ornament | Decorative 01–04 numbering on unordered content; boxed `gap-px` tile grids; left-border callouts |
| Layout bugs | Empty grey cell in Contracting resources (5 items, 3 columns); grey side bars on About's sub-links |
| Typography | Fixed breakpoint sizes, no `text-wrap: balance`, awkward heading breaks |
| Interaction | Colour-only hover; no pressed, loading or success feedback beyond text; no motion tokens |
| Mobile | Drawer trapped inside the blurred sticky header, so page content covered it and blocked taps |
| Accessibility | Form field borders below 3:1; several text/background pairs below 4.5:1 (teal on mist, slate-500 on navy and mist) |
| Security | Inquiry API accepted cross-site posts, any content type and unbounded bodies; reply-to used unvalidated input; no CSP; Next.js had a critical advisory |

## 2. What changed

**Simplification.** Eyebrows kept only for article topics. Textures removed except one faded brand facet in the home hero.
Numbering kept only where order matters (process steps). Tiles and callouts replaced with hairline editorial lists.

**Visual.** Fluid type (`type-display`, `type-h1`, `type-h2` via `clamp()`), balanced headings, pretty paragraphs,
alpha borders (`navy/10–15`), layered shadow tokens (`shadow-float`, `shadow-raise`) used only on floating surfaces.

**Motion.** One decelerating curve, 140 / 180 / 240 ms. Pressed state on buttons, arrow nudge on hover,
dropdown fade, mobile accordion via `grid-template-rows`, icon crossfades. All disabled under `prefers-reduced-motion`.

**Forms.** Stable-width loading spinner and `aria-busy`, animated success confirmation, error and email-fallback states;
focus moves to the outcome; `:user-invalid` styling; privacy notice linking to the policy.

**Mobile menu.** Panel under the nav with a backdrop; closes by backdrop tap, Esc (focus returns to the toggle) or route change.
Collapsed groups are `inert`.

**Privacy.** Policy states that the site uses no analytics or tracking cookies (verified: none are loaded).

**Security.**
- `/api/inquiry`: same-origin required (403), JSON only (415), 32 KB cap (413), line breaks stripped from header values,
  reply-to set only for a valid address, upstream error details no longer echoed, 10 s delivery timeout.
- Headers: scoped `Content-Security-Policy` (frame-ancestors, base-uri, object-src, form-action), wider `Permissions-Policy`.
- Dependencies: `npm audit fix` (non-breaking); Next.js 16.2.4 → 16.5.0; 0 production vulnerabilities.

## 3. Validation (local production build, Chromium)

- `tsc` and `next build` pass
- 32 internal URLs crawled, 0 broken
- axe-core WCAG 2.0/2.1/2.2 A and AA: 0 violations on 32 pages
- No horizontal overflow at 375, 390, 768, 1024, 1440 and 1920 px
- CLS 0.0000 on home, capabilities, government contracting, contact and about
- Form success, 422 and failure states with network mocked (nothing sent); focus lands on each outcome
- API probes: cross-origin 403, missing origin 403, form-encoded 415, oversized 413
- Mobile menu: backdrop and Esc close it; focus returns to the toggle

Not tested: Safari, Firefox, real devices, screen readers, live email delivery.
