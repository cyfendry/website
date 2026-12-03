export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Insight = {
  slug: string;
  title: string;
  dek: string;
  topic: string;
  date: string;
  readingTime: string;
  body: Block[];
};

export const insights: Insight[] = [
  {
    slug: "preparing-for-rmf-assessment",
    title: "Preparing a system for RMF assessment: what program offices can do early",
    dek: "Most authorization delays trace back to decisions made long before the assessor arrives. Five steps reduce the risk.",
    topic: "Cybersecurity, Risk & Compliance",
    date: "2026-12-03",
    readingTime: "6 min read",
    body: [
      { type: "p", text: "The Risk Management Framework described in NIST SP 800-37 Revision 2 has seven steps: Prepare, Categorize, Select, Implement, Assess, Authorize and Monitor. Program offices tend to focus on the assessment itself, but the outcome of that step is largely determined by the quality of the work done in the four steps before it." },
      { type: "p", text: "The following practices are drawn from the RMF guidance and from common causes of assessment delays. None of them require new tools; they require deliberate attention early in the system lifecycle." },
      { type: "h2", text: "1. Settle the authorization boundary first" },
      { type: "p", text: "Unclear boundaries are one of the most common sources of rework. Before documenting controls, confirm which components, interconnections and external services are inside the boundary, and which are inherited from common control providers or cloud service offerings. Record the rationale so it can be explained to the assessor and the authorizing official." },
      { type: "h2", text: "2. Make categorization a documented decision" },
      { type: "p", text: "Security categorization under FIPS 199, informed by NIST SP 800-60, drives the control baseline and therefore the scope of the assessment. Document the information types, the impact levels assigned and who approved them. An under- or over-categorized system creates either unacceptable risk or unnecessary cost." },
      { type: "h2", text: "3. Write implementation statements an assessor can test" },
      { type: "p", text: "A system security plan should describe how each control is implemented in this system — by whom, with what mechanism and at what frequency — and point to the evidence. Statements that restate the control language give the assessor nothing to test and usually result in findings." },
      { type: "ul", items: ["Name the responsible role, not just the organization.", "Reference the specific configuration, procedure or tool.", "Identify the artifact that proves the control operates.", "Mark inherited and hybrid controls explicitly."] },
      { type: "h2", text: "4. Run an internal readiness review" },
      { type: "p", text: "Before the formal assessment, test a sample of high-risk controls using the NIST SP 800-53A assessment procedures — examine, interview and test. Treat gaps as candidate POA&M items with realistic milestones. Assessors and authorizing officials generally respond better to known, managed weaknesses than to surprises." },
      { type: "h2", text: "5. Plan continuous monitoring before authorization" },
      { type: "p", text: "Authorization is not the finish line. Define which controls will be monitored, how often and by whom, and how results will reach the authorizing official. A credible monitoring strategy supports ongoing authorization and reduces the effort of the next cycle." },
      { type: "h2", text: "The takeaway" },
      { type: "p", text: "Assessment readiness is a product of clear boundaries, deliberate categorization, testable documentation and honest self-assessment. Program offices that invest in these early steps spend less time in remediation loops and give authorizing officials what they need to make a risk-based decision." },
    ],
  },
  {
    slug: "applying-nist-ai-rmf-in-government",
    title: "Applying the NIST AI Risk Management Framework to government AI use cases",
    dek: "The AI RMF gives agencies a common structure — Govern, Map, Measure, Manage. Here is how to turn it into an operating process.",
    topic: "AI & Data Governance",
    date: "2026-12-03",
    readingTime: "7 min read",
    body: [
      { type: "p", text: "NIST released the AI Risk Management Framework (AI RMF 1.0) in January 2023 and a companion Generative AI Profile, NIST AI 600-1, in July 2024. The framework is voluntary, but it has become the common reference point for public-sector AI governance because it is technology-neutral and organized around functions that map naturally onto existing risk programs." },
      { type: "p", text: "The challenge for most organizations is not understanding the framework, but turning it into a repeatable process that program staff can follow. The four functions provide a useful structure for doing so." },
      { type: "h2", text: "Govern: establish accountability" },
      { type: "p", text: "Governance is the cross-cutting function. It covers policies, roles, decision rights and the culture of risk management. In practice that means a charter for an AI governance body, a policy defining what requires review, named officials who can approve or condition use, and a process for exceptions." },
      { type: "h2", text: "Map: understand the use case in context" },
      { type: "p", text: "Mapping establishes what the system is intended to do, who it affects, what data it uses and what could go wrong. A structured intake form completed for every proposed use case — and an inventory that aggregates them — is the most practical way to perform this function at scale." },
      { type: "ul", items: ["Intended purpose and decision supported", "Affected individuals and communities", "Data sources, sensitivity and provenance", "Whether outputs influence rights, benefits or safety", "Vendor, model and hosting arrangements"] },
      { type: "h2", text: "Measure: assess with evidence" },
      { type: "p", text: "Measurement applies qualitative and quantitative methods to the risks identified during mapping: accuracy and reliability, bias and fairness, privacy, security and explainability. The depth of measurement should be proportionate to impact. A drafting assistant used for internal correspondence warrants a lighter review than a model that informs eligibility decisions." },
      { type: "h2", text: "Manage: decide, mitigate and monitor" },
      { type: "p", text: "Managing risk means making and documenting decisions — approve, approve with conditions, or decline — and then monitoring performance after deployment. Conditions might include human review of outputs, restricted data, user training or periodic re-testing. Incidents and changes in vendor models should trigger re-review." },
      { type: "h2", text: "Aligning with federal policy" },
      { type: "p", text: "Federal AI policy, including OMB memoranda on agency AI use and acquisition, has been revised more than once and will continue to evolve. A governance process built on the AI RMF functions is resilient to those changes: the specific thresholds and reporting obligations may change, while the underlying need to inventory, assess, decide and monitor remains." },
      { type: "h2", text: "The takeaway" },
      { type: "p", text: "Agencies that operationalize the AI RMF as a lightweight, proportionate process — intake, inventory, tiered review and documented decisions — can adopt AI with confidence and answer oversight questions with evidence rather than assurances." },
    ],
  },
  {
    slug: "what-primes-look-for-in-small-business-partners",
    title: "What prime contractors look for in a small business teaming partner",
    dek: "Subcontracting goals open the door. Performance, compliance and clarity determine whether a small business stays on the team.",
    topic: "Teaming & Partnerships",
    date: "2026-12-03",
    readingTime: "5 min read",
    body: [
      { type: "p", text: "Large prime contractors are required to establish small business subcontracting plans on many federal contracts, and agencies increasingly evaluate small business participation as part of source selection. That creates demand for small business partners — but primes are selective, because a weak subcontractor becomes the prime's performance problem." },
      { type: "h2", text: "A capability that strengthens the solution" },
      { type: "p", text: "The most valuable small business partners contribute something the technical approach needs: specialized expertise, qualified personnel or a relevant methodology. Partners who can only offer general labor are harder to justify in a competitive proposal." },
      { type: "h2", text: "Clarity about what the partner actually does" },
      { type: "p", text: "Capture managers need to describe each team member's role accurately in the proposal. A partner who presents a focused, verifiable set of capabilities — and is candid about what it does not do — is easier to position than one that claims to do everything." },
      { type: "h2", text: "Understanding of the rules" },
      { type: "p", text: "Teaming is governed by contract and regulation. FAR Subpart 9.6 addresses contractor team arrangements, and small business set-asides carry limitations on subcontracting under FAR 52.219-14. For services, that clause generally limits the share of the contract amount a small business prime may pay to subcontractors that are not similarly situated. Partners who understand these constraints help the team structure workshare that is compliant from the start." },
      { type: "h2", text: "Operational discipline" },
      { type: "ul", items: ["Timely, accurate timekeeping and invoicing", "Status reporting in the prime's format and cadence", "Adherence to flow-down clauses and security requirements", "Staffing that meets labor category qualifications", "Early escalation of risks and issues"] },
      { type: "h2", text: "Responsiveness during capture" },
      { type: "p", text: "Proposal schedules are compressed. Partners who return resumes, technical input and pricing on time, in the requested format, quickly become preferred partners." },
      { type: "h2", text: "The takeaway" },
      { type: "p", text: "For small businesses, the path to durable teaming relationships is straightforward but demanding: a focused capability, an accurate description of it, a working knowledge of the rules and the discipline to perform without adding management burden to the prime." },
    ],
  },
];

export const getInsight = (slug: string) => insights.find((i) => i.slug === slug);
