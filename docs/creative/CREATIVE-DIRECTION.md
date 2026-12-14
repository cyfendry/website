# Cyfendry creative direction: three territories

> **Superseded** by `docs/creative/v2/BRAND-SYSTEM.md` (round two). Kept for reference.

Status: **for approval**. Only the homepage, the primary navigation and the footer are built, and only on the preview branch. No other page has been rewritten.

## Brand architecture (decided)

- **Positioning:** Cyfendry is an AI-led business and technology consulting firm.
- **Flagship practice:** Artificial Intelligence & Data.
- **Five integrated practices.** Each has its own commercial value.
  1. Artificial Intelligence & Data
  2. Technology Consulting & Modernization
  3. Cybersecurity & Resilience
  4. Governance, Risk & Compliance
  5. Professional Education & Workforce Development. This replaces "Cyfendry Academy", which is retired. It is not a sub-brand.
- **Primary navigation:** Services, Industries, Insights, About Us, Careers, Contact Us.
- **Industries:** Commercial & Enterprise, Public Sector, and Prime Contractors & Partners. These are the only segments the site can support today. I have not invented vertical industries such as healthcare or finance. Government is presented as a market, with procurement and teaming information kept under Public Sector.
- **Source of truth:** `lib/practices.ts`. The navigation, homepage and footer all read from it.

## Benchmarks

- **Slalom** shows the brevity to aim for: one short, confident line, then plain supporting copy.
- **Accenture** shows corporate maturity and an extensible service architecture.
- **The gap:** every large firm now leads with AI, mostly with abstract nouns such as "reinvention", "impact" and "outcomes". The opening for Cyfendry is to be **plainer and more commercial**: talk about business value, in fewer words.

Competitor lines checked:

| Firm | Line |
|---|---|
| Accenture | "Reinvention" |
| Slalom | "AI to ROI" ([page](https://www.slalom.com/ie/en/services/artificial-intelligence/ai-to-roi)) |
| IBM | "Let's create smarter business" ([source](https://shots.net/news/view/lets-create-smarter-business-say-ibm)) |
| Cognizant | "Intuition engineered" ([source](https://www.cognizant.com/dk/en/insights/blog/articles/intuition-engineered-the-new-face-of-cognizant)) |
| Bain | "Let's turn AI's promise into performance" ([source](https://www.bain.com/consulting-services/technology-ai/artificial-intelligence/)) |
| PwC | "Embedding intelligence at the core" ([source](https://www.pwc.com/us/en/services/consulting/digital-core-modernization.html)) |

---

## Territory 1: AI means business *(recommended)*

**Idea.** AI is now a business decision rather than a technology experiment, and Cyfendry is the firm that treats it that way. The line has two readings:

- AI is serious ("means business").
- AI is measured in business terms ("means business" value).

**Headline:** **AI means business.** (three words)

**Alternatives:**
- AI, applied.
- AI that pays.
- Make AI pay.

**Supporting copy (built):** Cyfendry is a business and technology consulting firm. We help organizations turn AI into results, and build the data, technology, security, governance and skills to sustain them.

**Why it extends.** The line is about seriousness and commercial value, not about a technology. All five practices sit naturally under it, and the closing line "AI means business. So do we." turns it into a statement about the firm.

**Voice.** Direct, commercial and confident. Short sentences. It speaks to outcomes rather than to frameworks.

**Visual.** Carbon hero with the teal IntelligenceMesh. The headline rises word by word, with "business." in teal. One full-bleed teal band marks the flagship practice.

**Originality.** No slogan, campaign or book uses the exact phrase ([search](https://namefatso.com/blog/artificial-intelligence-slogan-ideas)). The nearest is IBM's "Let's create smarter business". **A USPTO trademark search is still needed before launch.**

**Risk.** "Means business" is a familiar idiom, so the line depends on confident typography to avoid sounding casual.

## Territory 2: AI, done properly

**Idea.** Use Cyfendry's security and governance heritage: AI that is strategic, secure, governed and adopted by people who know how to run it. This is the "trust" territory.

**Headline:** **AI, done properly.** (three words)

**Alternatives:**
- AI in earnest.
- AI you can stand behind.
- Serious about AI.

**Supporting copy:** Cyfendry is a business and technology consulting firm. We help organizations adopt AI with the strategy, data, security and governance to trust it, and the skills to run it.

**Why it extends.** Every practice, education included, is part of "properly".

**Voice.** Measured, expert and quietly authoritative.

**Visual.** Same system, with a slower and stiller mesh. More chalk space, and a quieter editorial rhythm.

**Originality.** No tagline match. An affine.pro blog uses the phrase "AI consulting, done properly" ([source](https://affine.pro/blog/ai-consulting)). No match for "AI in earnest".

**Risk.** It leans toward the defensive, compliance-led tone the brief asks to move away from. It reads as safer than it is exciting.

## Territory 3: Intelligence, engineered

**Idea.** Intelligence is the brand's subject, not only AI: in data, systems, security decisions and people. This is the broadest and most extensible platform, closest to Accenture in scale.

**Headline:** **Intelligence at work.** (three words)

**Alternatives:**
- Intelligence, engineered.
- Make intelligence work.
- Make AI work.

**Supporting copy:** Cyfendry is a business and technology consulting firm. We bring AI, data, modernization, security, governance and education together so intelligence reaches the work that matters.

**Why it extends.** It covers anything the firm does next.

**Voice.** Expansive, polished and corporate.

**Visual.** The mesh is the hero; dark, immersive sections throughout.

**Originality.**
- "Intelligence at work": no exact tagline found ([search](https://www.cognizant.com/se/en/insights/blog/articles/intuition-engineered-the-new-face-of-cognizant)).
- "Intelligence, engineered": too close to Cognizant's "Intuition engineered". **Do not use it.**
- "Make AI work": generic, and appears on slogan-generator lists ([example](https://www.nichepursuits.com/ai-company-slogan-ideas/)).

**Risk.** It is the least distinctive. "Intelligence" language is crowded among IBM, PwC and Cognizant.

---

## Recommendation

**Territory 1, "AI means business."** It is AI-led, commercially relevant, has three words, and is not owned by a competitor. It also carries a built-in closing line.

Borrow Territory 2's assurance *inside* the copy, through the security and governance practices, rather than in the headline. That keeps the firm's real heritage visible without letting it dominate.

## Sample homepage (built on the preview branch)

1. **Hero:** "AI means business." with the supporting line and two calls to action, "Explore our services" and "Contact us". No eyebrow text.
2. **Perspective:** "The model is the easy part." AI value depends on data, systems, controls and people, which is why one firm brings those disciplines together.
3. **Services:** the AI & Data flagship in a teal band, then four equal practices, each described on its own terms.
4. **Industries:** Commercial & Enterprise, Public Sector, and Prime Contractors & Partners.
5. **Insights:** existing published articles only.
6. **Careers:** a short paragraph and a link.
7. **Closing:** "AI means business. So do we."

**Removed from the homepage:**
- stock photography
- "Cyfendry Academy"
- framework lists
- the evidence and audit pillars
- the "Public Sector contracting" button in the mobile menu

**Global changes in the sample:**
- new primary navigation with a "Contact Us" accent
- footer columns: Services (5), Industries (with Mission Support and Procurement Inquiries), Company
- site title and description now say "AI-led business and technology consulting"

## After approval (not started)

- Rebuild the Services pages around the five practices and rename the URLs, with redirects.
- Retire `/academy` into the Professional Education & Workforce Development practice page, with a redirect.
- Fold government content under Public Sector; keep procurement and teaming information.
- Rewrite the remaining pages in the chosen voice. Reduce framework references and defensive language.

## Claims to confirm

- **Cybersecurity & Resilience:** the site describes assessments, authorization support, third-party risk and continuous monitoring. It does **not** claim incident response or business continuity services. Add those only if Cyfendry delivers them.
- **Data:** "Data governance" is the only published data service. Confirm whether data engineering or analytics delivery should be listed.
- **Trademark:** run a USPTO search on the chosen headline before launch.
