# Cyfendry corporate transformation

This repositions Cyfendry from a government-contracting site to a technology and professional services firm.

- **Branch:** a preview branch that Vercel builds. Nothing is merged to `main` or published.
- **Production:** unchanged until approved.

## 1. Audit (before)

### Cyfendry

- **Stack and structure:** Next.js 16 with static pages, 32 URLs, all passing.
- **Accessibility and quality:** 0 axe violations, CLS 0, a hardened inquiry API sending through Resend.
- **Positioning:** government-only. The hero, the footer and the site title carried the UEI, CAGE and NAICS codes.
- **Look:** navy and teal, with a faceted texture. The tagline was "Always mission-ready."
- **Capabilities:** four government-framed areas.
- **Workforce:** the earlier workforce page (commit f1f5f8f) listed training programs.

### Hero animation reference

- The earlier reference hero was a Three.js noise-displaced glass sphere. It paused offscreen and had a still frame under reduced motion, but had no tab-visibility pause, pause control, WebGL fallback or adaptive quality.

### Not received

The screen recording referenced in the brief did not arrive in this conversation. The mesh is based on the brief's written direction and the reference hero code.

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
- No other brand is named on the site.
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
| `/about/operating-divisions` | `/about` |

**Kept:**

- All `/government-contracting/*` sub-pages
- `/markets/*`
- `/insights/*`
- `/partner-with-us/*`

The former contracting hub moved to `/public-sector`, and the operating divisions page was retired. Both redirect.

**Metadata:**

- New default title: "Cyfendry | Technology, Security & Intelligence".
- Public Sector's title and description keep the government search terms: government contracting, UEI, CAGE code, NAICS codes, capability statement, procurement contact.

**Sitemap:** adds `/public-sector`, `/public-sector/mission-support` and `/academy`, and drops the redirected URL.

**After launch:**

- Submit the sitemap in Google Search Console.
- Watch the Coverage report for 404s.
- Check that SAM.gov and DSBS profiles link to `https://www.cyfendry.com/public-sector`, or keep the old URL, which redirects.

## 5. Commercial services

Commercial AI and GRC advisory services now sit on the Cyfendry capability pages:

| Service | Cyfendry page |
|---|---|
| AI strategy and readiness assessment | AI & Data |
| AI governance program build | AI & Data |
| Governed AI adoption | AI & Data |
| AI agents and automation | AI & Data |
| Responsible AI and use-case risk assessment | AI & Data |
| Vendor AI risk assessment | AI & Data |
| Managed AI governance | AI & Data |
| Fractional AI governance leadership | AI & Data |
| AI security assessment | Cybersecurity & Assurance |
| Fractional GRC leadership | Governance, Risk & Compliance |
| Technology risk management | Governance, Risk & Compliance |

The site names only Cyfendry. No other brand or operating name appears.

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

## 7. Decisions

| Decision | Outcome |
|---|---|
| Logo | Keep the current logo. Concepts stay in `docs/brand/logo-concepts/` for later. |
| Photography | Abstract graphics plus licensed stock (Unsplash licence), shown in black and white. |
| Academy programs | AI agents, AI governance, certification preparation, corporate training. |
| Leadership | List and profile pages with black-and-white portraits. Founder profile published. |
| Social | @cyfendry on LinkedIn and Instagram, linked in the footer. |
| Other brands | No other brand is named anywhere on the site. |

## 8. Approval checklist

- [ ] Review the Vercel preview.
- [ ] Confirm the founder's title on the Leadership page (currently "Founder").
- [ ] Confirm the LinkedIn and Instagram URLs resolve to the @cyfendry profiles.
- [ ] Approve the merge to `main`, which publishes to cyfendry.com.
