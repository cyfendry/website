# Cyfendry brand system

The single source for colors, type, motion and approved assets. Use it on the website, in proposals and in AI design tools such as Claude and Muse. One identity covers commercial and public-sector work.

Status: palette, type and photography approved for the preview. The existing logo (`public/brand/cyfendry-logo-*.png`) stays; the concepts are on hold.

## Color

| Token | Hex | Use |
|---|---|---|
| Carbon | `#101010` | Immersive heroes, editorial sections, header, footer |
| Chalk | `#F5F3EF` | Reading sections, quiet backgrounds |
| Signature Teal | `#008F83` | Accent, interactive color, occasional full-teal band |
| White | `#FFFFFF` | Reading sections |

Tonal steps (Tailwind names in `tailwind.config.ts`):

- **Teal:** 800 `#005A53`, 700 `#00736A`, 400 `#2FB3A6`, 300 `#6CCBC0`, 100 `#DDEFEC`
- **Carbon:** 900 `#0A0A0A`, 800 `#161616`, 700 `#1F1F1F`, 600 `#2B2B2B`
- **Chalk:** 200 `#EBE8E2`, 300 `#DCD8D0`
- **Graphite (neutral text and borders):** DEFAULT `#2E2E2E`, 600 `#4D4D4D`, 500 `#6B6B6B`, 400 `#8F8F8F`, 300 `#BDBDBD`, 200 `#E3E1DC`

No purple, lime, bright blue or gradients between hues.

### Contrast rules (WCAG 2.2 AA)

| Pair | Ratio | Allowed for |
|---|---|---|
| Teal `#008F83` on white | 3.99:1 | Large text (24px+, or 19px+ bold), icons and borders only |
| Teal `#008F83` on chalk | about 3.6:1 | Large text and UI only |
| Teal-700 `#00736A` on white | about 5.7:1 | Links, small text, filled buttons with white text |
| Teal-700 on chalk | about 5.2:1 | Links and small text |
| Carbon text on teal `#008F83` | 4.77:1 | Buttons and copy on the full-teal band |
| Teal-400 `#2FB3A6` on carbon | about 7.4:1 | Links and accents on dark |
| Graphite-500 `#6B6B6B` on chalk | about 4.8:1 | Smallest secondary text allowed on chalk |

Automated axe checks across all 35 pages report 0 violations.

## Typography

- **Display:** Inter Tight 500, 600 and 700. Headlines are set tight (-0.03em to -0.04em) and large.
- **Body:** Inter.

Why this pairing:

- Both fonts are already loaded through `next/font`, so changing nothing here costs no performance and no layout shift.
- Inter Tight's narrow, even forms hold up at 7rem hero sizes.

Alternatives reviewed:

- Manrope is softer and rounder, and reads friendlier than the positioning calls for.
- Space Grotesk's quirky details date quickly and suit a startup more than an advisory firm.

### Scale

`.type-hero`, `.type-display`, `.type-h1`, `.type-h2` and `.type-h3` live in `app/globals.css`. All sizes are fluid `clamp()` values.

## Layout and composition

- Alternate dark and light sections; the site is never all dark.
- Use asymmetric 12-column layouts and large headlines.
- Use thin rules (`border-carbon/15`) instead of cards.
- No eyebrows, pills, glassmorphism, gradient blobs or icon grids.
- No statistics, testimonials or client logos unless verified.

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
