# Cyfendry corporate transformation

This repositions Cyfendry from a government-contracting site to a technology and professional services firm.

- **Branch:** `claude/cyfendry-crestwell-build-dvpau1`. Vercel builds a preview from it. Nothing is merged to `main` or published.
- **Production:** unchanged until approved.

## 1. Audit (before)

### Cyfendry

- **Stack and structure:** Next.js 16 with static pages, 32 URLs, all passing.
- **Accessibility and quality:** 0 axe violations, CLS 0, a hardened inquiry API sending through Resend.
- **Positioning:** government-only. The hero, the footer and the site title carried the UEI, CAGE and NAICS codes.
- **Look:** navy and teal, with a faceted texture. The tagline was "Always mission-ready."
- **Capabilities:** four government-framed areas.
- **Workforce:** the earlier workforce page (commit f1f5f8f) listed training programs.

### Revoya

Revoya was read only; nothing was changed.

- **Hero:** a Three.js glass sphere (`LiquidBlob.tsx`): noise-displaced, with a fresnel rim in lime, purple, teal and pink.
  - Pauses offscreen, with a still frame under reduced motion.
  - Has no tab-visibility pause, pause control, WebGL fallback or adaptive quality.
- **Services:** the catalog (`lib/services.ts`) holds four primary and six specialist AI services under the rule "no prices, no guaranteed timelines, no client examples".
- **Founder:** an approved founder bio exists (`lib/founder.ts`).

### Not received

The screen recording referenced in the brief did not arrive in this conversation. The mesh is based on the brief's written direction and on the Revoya source.

## 2. Positioning and messaging

| Element | Wording |
|---|---|
| Category | Technology and professional services firm |
| Promise | **Progress without compromise.** |
| Positioning line | Technology, Security & Intelligence |
| Hero | "We bring together technology, security and intelligence to help organizations navigate complexity, embrace change and build what comes next." |
| Philosophy | Innovation, governance, resilience and transformation as one discipline |
| Closing | "Build what comes next. With confidence." |

Guardrails, all kept:

- No size, client, past-performance, certification or global-reach claims.
- Founder experience is not presented as company past performance.
- The AI pages state: "We do not certify AI systems or provide legal advice."

## 3. Information architecture

| Navigation | Pages |
|---|---|
| What We Do | `/capabilities`, plus `/capabilities/cybersecurity-assurance`, `/governance-risk-compliance`, `/ai-data` and `/technology-modernization` |
| Who We Serve | `/markets/commercial-enterprise` (new), `/public-sector` (new hub), `/markets/prime-contractors` |
| Insights | `/insights`. Perspectives and Research sections appear once real content exists. |
| About Us | `/about`, `/about/leadership`, `/academy` (new), `/partner-with-us` |
| Contact | `/contact` |

Public Sector:

- `/public-sector` carries the government capabilities, the federal, state and local markets, verified identifiers, NAICS codes, contracting resources, how we engage, and past-performance policy.
- `/public-sector/mission-support` is new.
- The `/government-contracting/*` sub-pages keep their URLs. Their breadcrumbs now point to Public Sector.

Discoverability of Public Sector:

- Who We Serve menu
- Homepage "Who we serve"
- Footer column
- Mobile menu shortcut
- Every capability page

The homepage and footer no longer show the UEI, CAGE or NAICS codes. They live on Public Sector and its sub-pages. The organization JSON-LD still carries the identifiers for search.

## 4. SEO migration

**Permanent (308) redirects** in `next.config.mjs`:

| From | To |
|---|---|
| `/government-contracting` | `/public-sector` |
| `/capabilities/cybersecurity-risk-compliance` | `/capabilities/cybersecurity-assurance` |
| `/capabilities/it-modernization` | `/capabilities/technology-modernization` |
| `/capabilities/ai-data-governance` | `/capabilities/ai-data` |
| `/capabilities/professional-mission-support` | `/public-sector/mission-support` |
| `/workforce` | `/academy` (previously pointed at mission support) |
| `/government` | `/public-sector` |

**Kept:**

- All `/government-contracting/*` sub-pages
- `/markets/*`
- `/insights/*`
- `/partner-with-us/*`

**No pages were deleted.** The former hub moved to `/public-sector` and is redirected.

**Metadata:**

- New default title: "Cyfendry | Technology, Security & Intelligence".
- Public Sector's title and description keep the government search terms: government contracting, UEI, CAGE code, NAICS codes, capability statement, procurement contact.

**Sitemap:** adds `/public-sector`, `/public-sector/mission-support` and `/academy`, and drops the redirected URL.

**After launch:**

- Submit the sitemap in Google Search Console.
- Watch the Coverage report for 404s.
- Check that SAM.gov and DSBS profiles link to `https://www.cyfendry.com/public-sector`, or keep the old URL, which redirects.

## 5. Commercial migration plan (Revoya to Cyfendry)

Revoya services now on Cyfendry capability pages. They are marked `origin: "revoya"` in `lib/capabilities.ts`.

| Revoya service | Cyfendry page |
|---|---|
| AI Readiness Assessment, AI Adoption & Readiness | AI & Data: AI strategy and readiness assessment |
| AI Governance Program Build, AI Governance & Advisory | AI & Data: AI governance program build |
| Governed AI Adoption Program | AI & Data: Governed AI adoption |
| AI Agents & Automation, AI Agent Governance Review | AI & Data: AI agents and automation |
| Vendor AI Risk Assessment | AI & Data: Vendor AI risk assessment |
| Managed AI Governance | AI & Data: Managed AI governance |
| Fractional AI Leadership | AI & Data: Fractional AI governance leadership |
| Responsible AI | AI & Data: Responsible AI and use-case risk assessment |
| AI security (OWASP LLM) | Cybersecurity & Assurance: AI security assessment |
| Fractional GRC leadership | GRC: Fractional GRC leadership |
| Technology risk management | GRC: Technology risk management |

What does not change:

- **Revoya site, domain, code and IP:** untouched.
- **Revoya on Cyfendry:** the site does not mention Revoya. Revoya is not presented as a product.

Next steps, once approved:

1. Decide whether Revoya pages link to or redirect to Cyfendry.
2. Then update Revoya separately.

## 6. Results

| Check | Result |
|---|---|
| TypeScript and `next build` | Pass |
| Crawl | 35 pages, 0 broken links |
| axe (WCAG 2.x A/AA) | 0 violations on 35 pages |
| Horizontal overflow at 375, 390, 768, 1024, 1440 and 1920 px | None |
| CLS on the homepage, desktop and mobile | 0 |
| LCP on the homepage, local production build | 0.13 to 0.2 s (the hero text; the mesh loads after) |
| Three.js chunk | About 470 KB uncompressed, loaded on idle, homepage only |
| Reduced motion | Still frame, no animation, no pause button |
| Mobile menu | Opens full-screen; Esc closes it and returns focus |
| `npm audit --omit=dev` | 0 vulnerabilities |
| Redirects | All 308s verified |

The inquiry API and the contact form are unchanged.

## 7. Staging and approval checklist

- [ ] Review the Vercel preview for this branch.
- [ ] Approve or adjust the positioning and homepage copy.
- [ ] Choose a logo direction (A, B, C or keep current). The current logo stays until you decide.
- [ ] Approve the palette and typography.
- [ ] Decide on photography.
- [ ] Confirm the current Academy programs.
- [ ] Decide on Leadership (founder bio) and social profiles.
- [ ] Decide whether Crestwell stays on the Operating Divisions page and in the JSON-LD (it is factual: a DBA of Cyfendry Group LLC).
- [ ] Approve the merge to `main`, which publishes to cyfendry.com.
