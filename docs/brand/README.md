# Cyfendry brand system

The single source for colors, type, motion and approved assets. Use it on the website, in proposals and in AI design tools such as Claude and Muse. One identity covers commercial and public-sector work.

Status: current as of December 2026; matches the live site. The approved logo (`public/brand/cyfendry-logo-*.png`) stays; the concepts in `logo-concepts/` are on hold. A browsable version with voice, messaging and page patterns lives in the Cyfendry brand guidelines design system (Claude artifact).

## Positioning

- Descriptor: **AI, business and technology consulting** (all three, never "AI consulting" alone).
- Tagline: **Intelligence with initiative**. Campaign line: **Business as unusual**.
- Five services: Artificial Intelligence & Data; Technology Consulting & Modernization; Cybersecurity & Resilience; Governance, Risk & Compliance; Professional Education & Workforce Development.

## Color

| Token | Hex | Use |
|---|---|---|
| Carbon | `#111313` | Heroes, editorial bands, header, footer, headline text |
| White | `#FFFFFF` | Reading sections |
| Chalk | `#F4F2ED` | Warm alternate reading sections |
| Signature Teal | `#008D83` | Full-teal CTA band, large type, icons, borders |
| Teal-700 | `#00756C` | Teal text on light grounds, primary buttons, highlight word |
| Luminous Teal (lum) | `#53D5C3` | Accent on dark only: highlight word, links, primary button |
| Graphite | `#2A2F2F` | Body text |

Tonal steps (Tailwind names in `tailwind.config.ts`):

- **Teal:** 900 `#0C2D2A`, 850 `#0A4741`, 800 `#005E57`, 700 `#00756C`, 600 `#008D83`, 400 `#53D5C3`, 300 `#8BE3D6`, 100 `#DDF1EE`
- **Carbon:** 900 `#0B0D0D`, 800 `#161A1A`, 700 `#1E2323`, 600 `#2A3030`
- **Chalk:** 200 `#EAE7E0`, 300 `#DBD7CE`; **Paper** `#FBFAF7`
- **Graphite:** DEFAULT `#2A2F2F`, 600 `#5C6261`, 500 `#5F6564`, 400 `#8F9493`, 300 `#A9AEAD`, 200 `#E3E1DC`

No purple, lime, bright blue or gradients between hues (the logo's swoosh is the only gradient).

### Contrast rules (WCAG 2.2 AA)

| Pair | Ratio | Allowed for |
|---|---|---|
| Teal-700 `#00756C` on white | about 5.6:1 | All text |
| Teal `#008D83` on white | about 4:1 | Large text (24px+), icons and borders only |
| Carbon on teal `#008D83` | about 4.8:1 | Text and buttons on the teal band |
| Lum `#53D5C3` on carbon | about 10:1 | All text on dark |
| Graphite-600 on white | about 6.3:1 | Secondary text |
| Graphite-300 on carbon | about 8:1 | Secondary text on dark |

Automated axe checks across all 38 pages report 0 violations.

## Typography

- **Hanken Grotesk** 400, 500 and 600 (`--font-body`) for all text. Headlines at 500, set tight (-0.03em to -0.05em), sentence case.
- **Instrument Serif Italic** (`--font-serif`) for one highlight word or phrase per headline (`.hl`): teal-700 on light, lum on dark, carbon on teal. Emphasis comes from the serif, never from bold.
- Small sentence-case section labels (`.eyebrow`) in teal sit above headlines. Uppercase with wide tracking only in on-page menus and outcome tabs.

### Scale

`.type-hero`, `.type-rotator`, `.type-display`, `.type-h1`, `.type-h2` and `.type-h3` live in `app/globals.css`. All sizes are fluid `clamp()` values.

## Layout and composition

- Alternate white or chalk sections with carbon; one full-teal CTA band per page at most.
- 12-column grid, max width 80rem; asymmetric layouts with large headlines.
- Hairline rules (`border-carbon/10`) instead of boxed cards; square corners, 2px radius on buttons and fields.
- Black-and-white photography in clean rectangles; leadership portraits framed 4:5.
- Statistics are third-party only, with a named, linked source. No testimonials or client logos unless verified.
- Voice: confident and plain. No hedging disclaimers; legal statements stay.

## Motion

- Easing `cubic-bezier(0.2, 0.7, 0.2, 1)`; durations 140, 180 and 240ms.
- Everything respects `prefers-reduced-motion`.

## The Cyfendry Intelligence Mesh

The signature graphic is the hero animation. Its source:

| File | Role |
|---|---|
| `components/mesh/scene.ts` | Framework-free Three.js scene |
| `components/mesh/IntelligenceMesh.tsx` | React wrapper |
| `components/mesh/MeshFallback.tsx` | Static SVG |
| `components/mesh/glsl.ts` | Noise shader |

It is built with Three.js and 3D simplex noise, rendered as an open filament sheet rather than a solid form.

What it draws:

- Two layered sheets of fine strands, with sparse cross filaments.
- A slow fold.
- A light pulse that travels the sheet.
- Restrained luminous intersections.
- Depth fade and an edge vignette.

How it behaves:

- One periodic phase drives all motion, so the 64-second loop is exact.
- **Loading:** it loads after the page is idle. The headline and calls to action never wait for it.
- **Pausing:** it pauses when offscreen and when the tab is hidden. A pause/play button is provided.
- **Cursor:** a subtle cursor response on fine pointers only.
- **Quality:** a lighter tier on small or low-power devices. The pixel ratio is capped at 1.5 and drops to 1 if frames run slow.
- **Fallbacks:** reduced motion renders one still frame. Without WebGL, the static SVG stays in place.

To reuse it: `<IntelligenceMesh />` inside a `relative` container, or `createMesh(canvas, opts)` outside React.

## Approved asset library

| Asset | Location | Status |
|---|---|---|
| Logo, color and light PNG | `public/brand/` | Approved (current) |
| Logo concepts A, B and C | `docs/brand/logo-concepts/` | On hold; current logo kept |
| Photography | `public/images/`, `public/people/` | Approved approach |
| Mesh (live and static) | `components/mesh/` | Proposed |
| Intersection graphic | `components/Intersection.tsx` | Proposed |
| Color and type tokens | `tailwind.config.ts`, `app/globals.css` | Proposed |

### Photography

Abstract graphics plus licensed stock, always shown in black and white (the `Photo` component applies it) so teal stays the only accent. No stock "people pointing at screens" images.

| File | Source (Unsplash licence: free commercial use, no attribution required) |
|---|---|
| `public/images/architecture.jpg` | https://images.unsplash.com/photo-1486406146926-c627a92ad1ab |
| `public/images/training-room.jpg` | https://images.unsplash.com/photo-1524178232363-1fb2b075b655 |
| `public/images/team-working-session.jpg` | https://images.unsplash.com/photo-1521737604893-d14cc237f11d |
| `public/images/public-columns.jpg` | https://images.unsplash.com/photo-1523292562811-8fa7962a78c8 |
| `public/images/city-skyline.jpg` | https://images.unsplash.com/photo-1486325212027-8081e485255e |
| `public/images/earth-night.jpg` | https://images.unsplash.com/photo-1451187580459-43490279c0fa |
| `public/images/city-aerial.jpg` | https://images.unsplash.com/photo-1477959858617-67f85cf4f1df |
| `public/images/collaboration.jpg` | https://images.unsplash.com/photo-1569098644584-210bcd375b59 |
| `public/images/insights/strategy-before-tools.jpg` | https://images.unsplash.com/photo-1454165804606-c3d57bc86b40 |
| `public/images/insights/agent-job-descriptions.jpg` | https://images.unsplash.com/photo-1518770660439-4636190af475 |
| `public/images/insights/first-use-case.jpg` | https://images.unsplash.com/photo-1488229297570-58520851e868 |
| `public/images/insights/living-ai-policy.jpg` | https://images.unsplash.com/photo-1558494949-ef010cbdcc31 |
| `public/images/insights/ai-literacy-leadership.jpg` | https://images.unsplash.com/photo-1553877522-43269d4ea984 |
| `public/images/insights/data-before-automation.jpg` | https://images.unsplash.com/photo-1550751827-4bd374c3f58b |
| `public/images/industries/financial-services.jpg` | https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3 |
| `public/images/industries/healthcare.jpg` | https://images.unsplash.com/photo-1576091160399-112ba8d25d1d |
| `public/images/industries/higher-education.jpg` | https://images.unsplash.com/photo-1562774053-701939374585 |
| `public/images/industries/manufacturing.jpg` | https://images.unsplash.com/photo-1581091226825-a6a2a5aee158 |
| `public/images/industries/technology.jpg` | https://images.unsplash.com/photo-1496171367470-9ed9a91ea931 |
| `public/images/industries/professional-services.jpg` | https://images.unsplash.com/photo-1532622785990-d2c36a76f5a6 |
| `public/og-image.jpg` | Rendered from the live homepage hero (Intelligence Mesh); original |
| `public/people/mary-ajayi.jpg` | Supplied by Cyfendry (leadership portrait) |

LinkedIn, Instagram and templates extend from this system only after the identity is approved.

## Original graphics

- `public/images/convergence.svg`: four capability strands converging into one (What We Do). Generated for Cyfendry; not stock.
