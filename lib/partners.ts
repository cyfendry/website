export type PartnerPath = {
  slug: string;
  name: string;
  summary: string;
  intro: string[];
  whatWeBring: { title: string; detail: string }[];
  whatWeLookFor: string[];
  process: { step: string; detail: string }[];
  formType: "teaming" | "subcontracting" | "partnership";
};

export const partnerPaths: PartnerPath[] = [
  {
    slug: "teaming",
    name: "Teaming Opportunities",
    summary: "Joint pursuit of government requirements under a teaming agreement, with defined roles and workshare.",
    intro: [
      "A well-structured team wins when each member strengthens the technical approach and can perform its share. Cyfendry pursues teaming arrangements where our capabilities in cybersecurity, risk, AI governance and program support are directly relevant to the requirement.",
      "We can serve as a subcontractor to a prime, or as prime with complementary partners where the requirement and our capacity support it.",
    ],
    whatWeBring: [
      { title: "Focused technical depth", detail: "RMF, NIST compliance, AI governance and program support delivered by credentialed practitioners." },
      { title: "Capture contribution", detail: "Timely input to technical volumes, management approach, resumes and past-performance narratives where available." },
      { title: "Clear workshare", detail: "Defined tasks, labor categories and responsibilities agreed before submission." },
    ],
    whatWeLookFor: ["A clear requirement and acquisition strategy", "A credible path to win", "Workshare that reflects our capabilities", "Mutual commitment to compliance with limitations on subcontracting", "A signed NDA and teaming agreement before proprietary exchange"],
    process: [
      { step: "Introduce the opportunity", detail: "Share the solicitation or forecast, anticipated vehicle and timeline." },
      { step: "Fit assessment", detail: "We assess fit against our capabilities and capacity, typically within a few business days." },
      { step: "Agreements", detail: "Execute a mutual NDA, then a teaming agreement defining roles and workshare." },
      { step: "Capture and proposal", detail: "Collaborate on solution, staffing and pricing through submission." },
    ],
    formType: "teaming",
  },
  {
    slug: "subcontracting",
    name: "Subcontracting",
    summary: "Performing scoped workstreams under a prime contractor's program management.",
    intro: [
      "Many requirements are best served by a prime contractor supported by specialized small businesses. Cyfendry performs subcontracts in cybersecurity, risk and compliance, AI and data governance, IT program support and professional services.",
      "We operate to the prime's processes — timekeeping, reporting, quality management and security requirements — so that subcontracted work integrates cleanly into the program.",
    ],
    whatWeBring: [
      { title: "Defined scope delivery", detail: "Workstreams with clear deliverables and acceptance criteria." },
      { title: "Compliance discipline", detail: "Adherence to flow-down clauses, security requirements and reporting obligations." },
      { title: "Responsive staffing", detail: "Practitioners aligned to labor category requirements, with documented qualifications." },
    ],
    whatWeLookFor: ["A defined statement of work or task order", "Labor categories and qualification requirements", "Period of performance and place of performance", "Flow-down clauses and security requirements"],
    process: [
      { step: "Share the requirement", detail: "Statement of work, labor categories and timeline." },
      { step: "Staffing and pricing", detail: "We propose qualified personnel and rates." },
      { step: "Subcontract execution", detail: "Negotiate and execute the subcontract and onboarding requirements." },
      { step: "Performance", detail: "Deliver against the scope with regular reporting to the prime." },
    ],
    formType: "subcontracting",
  },
  {
    slug: "strategic-partnerships",
    name: "Strategic Partnerships",
    summary: "Longer-term relationships with firms whose capabilities complement ours.",
    intro: [
      "Some of the most effective government teams are built over time. Cyfendry is interested in strategic relationships with firms — large and small — whose capabilities complement our own, so that together we can address broader requirements than either could alone.",
      "These relationships may include mentor-protégé discussions, recurring teaming on agency portfolios or joint capability development. Any formal program participation is pursued in accordance with the applicable program rules.",
    ],
    whatWeBring: [
      { title: "Complementary capabilities", detail: "Security, risk, AI governance and program support that extend a partner's offering." },
      { title: "Small business participation", detail: "Small business participation in pursuits, subject to applicable size standards and verified status." },
      { title: "Long-term commitment", detail: "Investment in understanding partner customers, processes and quality standards." },
    ],
    whatWeLookFor: ["Complementary rather than overlapping capabilities", "Shared target customers or vehicles", "Compatible quality and compliance standards", "Interest in a multi-opportunity relationship"],
    process: [
      { step: "Introductory conversation", detail: "Discuss capabilities, target markets and goals." },
      { step: "Opportunity mapping", detail: "Identify specific opportunities and vehicles of mutual interest." },
      { step: "Formalize", detail: "Agree the structure of the relationship and any program applications." },
    ],
    formType: "partnership",
  },
];

export const getPartnerPath = (slug: string) => partnerPaths.find((p) => p.slug === slug);
