/**
 * Markets served. Copy describes how Cyfendry supports each customer type.
 * It does not name agencies as customers and makes no claims about awards.
 */

export type Market = {
  slug: string;
  name: string;
  summary: string;
  intro: string[];
  priorities: { title: string; detail: string }[];
  howWeHelp: { capability: string; detail: string }[];
  considerations: string[];
};

export const markets: Market[] = [
  {
    slug: "federal-civilian",
    name: "Federal Civilian",
    summary: "Cabinet-level departments, independent agencies and their program offices.",
    intro: [
      "Civilian agencies carry broad public-facing missions under close oversight: FISMA reporting, Inspector General audits, privacy obligations and growing expectations for responsible AI use. Program offices need partners who can produce compliant work products quickly and who understand how federal acquisition and oversight function.",
      "Cyfendry supports civilian programs directly and as a subcontractor to prime contractors.",
    ],
    priorities: [
      { title: "FISMA and authorization workload", detail: "Maintaining current authorizations across large system portfolios with limited federal staff." },
      { title: "Responsible AI adoption", detail: "Standing up AI governance, inventories and risk reviews in line with federal policy." },
      { title: "Modernization oversight", detail: "Moving legacy systems to approved cloud services while maintaining security baselines." },
      { title: "Audit readiness", detail: "Responding to IG and GAO reviews with organized evidence and tracked corrective actions." },
    ],
    howWeHelp: [
      { capability: "Cybersecurity, Risk & Compliance", detail: "RMF support, control assessments, POA&M management and continuous monitoring." },
      { capability: "AI & Data Governance", detail: "AI governance frameworks, use-case risk assessments and inventory support." },
      { capability: "IT & Modernization", detail: "Cloud governance, IT controls and program support for modernization efforts." },
      { capability: "Professional & Mission Support", detail: "Program management, policy development and process improvement." },
    ],
    considerations: ["Small business set-aside and subcontracting goals", "Section 508 accessibility requirements", "Privacy Act and PIA obligations", "Agency-specific security overlays"],
  },
  {
    slug: "defense-national-security",
    name: "Defense & National Security",
    summary: "Defense components, national security organizations and the industrial base that supports them.",
    intro: [
      "Defense and national security programs operate under stringent requirements for cybersecurity, supply chain integrity and controlled information. Prime contractors and program offices need partners who can work within the DoD RMF, CMMC and DFARS environment without extensive ramp-up.",
      "Cyfendry provides compliance, risk and program support to defense programs and to companies in the defense industrial base. Engagements requiring personnel security clearances are pursued only where the required clearances are held or can be obtained in accordance with contract requirements.",
    ],
    priorities: [
      { title: "CMMC and DFARS readiness", detail: "Protecting Controlled Unclassified Information to NIST SP 800-171 and preparing for CMMC assessment." },
      { title: "DoD RMF execution", detail: "Moving systems through categorization, assessment and authorization efficiently." },
      { title: "Supply chain risk", detail: "Assessing and monitoring supplier security posture across multi-tier programs." },
      { title: "AI assurance", detail: "Applying governance and testing discipline to AI-enabled capabilities." },
    ],
    howWeHelp: [
      { capability: "Cybersecurity, Risk & Compliance", detail: "NIST SP 800-171 gap assessments, SSP and POA&M development, RMF package support." },
      { capability: "AI & Data Governance", detail: "AI risk assessments and governance documentation for AI-enabled programs." },
      { capability: "Professional & Mission Support", detail: "Program management and technical documentation for defense programs." },
    ],
    considerations: ["DFARS 252.204-7012 / -7019 / -7020", "CMMC program requirements", "Facility and personnel clearance requirements", "Controlled Unclassified Information handling"],
  },
  {
    slug: "state-local-government",
    name: "State & Local Government",
    summary: "State agencies, counties, municipalities and public authorities.",
    intro: [
      "State and local governments face many of the same threats as federal agencies with smaller teams and budgets. They also manage federal grant obligations, state privacy and security statutes, and public accountability for technology spending.",
      "Cyfendry supports state and local organizations with right-sized security programs, policy development and technology governance — including in Texas, where Cyfendry Group is headquartered.",
    ],
    priorities: [
      { title: "Security program maturity", detail: "Building a documented, measurable security program with limited staff." },
      { title: "Statutory compliance", detail: "Meeting state security, training and reporting requirements and federal grant conditions." },
      { title: "Vendor and cloud risk", detail: "Managing the security of hosted services and technology vendors." },
      { title: "AI policy", detail: "Setting acceptable-use and review policies as staff adopt AI tools." },
    ],
    howWeHelp: [
      { capability: "Cybersecurity, Risk & Compliance", detail: "Program assessments against NIST CSF 2.0, policy development and vendor risk management." },
      { capability: "AI & Data Governance", detail: "AI acceptable-use policies, inventories and data governance." },
      { capability: "Professional & Mission Support", detail: "Policy and procedure development, process improvement and training." },
    ],
    considerations: ["State procurement and cooperative purchasing rules", "Texas DIR and TX-RAMP requirements where applicable", "Federal grant security conditions", "Public records and transparency obligations"],
  },
  {
    slug: "prime-contractors",
    name: "Prime Contractors",
    summary: "Large and mid-tier primes seeking qualified small business subcontractors and teaming partners.",
    intro: [
      "Prime contractors need small business partners who strengthen a proposal, meet subcontracting plan goals and then perform without creating management overhead. Cyfendry is structured to be that partner: clear about what we deliver, disciplined in reporting and responsive to the prime's program management.",
      "We pursue teaming arrangements where our capabilities fit the requirement, and we are candid when they do not.",
    ],
    priorities: [
      { title: "Qualified small business participation", detail: "Partners whose capabilities support the technical approach, not just the subcontracting plan." },
      { title: "Specialized depth", detail: "Targeted expertise in RMF, compliance, AI governance and program support." },
      { title: "Low-friction performance", detail: "Subcontractors who meet reporting, timekeeping and quality requirements without intervention." },
      { title: "Proposal support", detail: "Responsive input on technical volumes, resumes and pricing during capture." },
    ],
    howWeHelp: [
      { capability: "Teaming", detail: "Contributions to capture and proposal development with defined workshare." },
      { capability: "Subcontract performance", detail: "Delivery of scoped workstreams under the prime's program management." },
      { capability: "Specialized surge support", detail: "Focused support on compliance, assessment and governance tasks." },
    ],
    considerations: ["FAR 52.219-14 limitations on subcontracting", "Flow-down of FAR/DFARS clauses", "Teaming agreements and NDAs", "Small business subcontracting plan reporting (eSRS)"],
  },
];

export const getMarket = (slug: string) => markets.find((m) => m.slug === slug);
