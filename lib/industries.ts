/**
 * Industries. Copy describes how Cyfendry's published services apply to each
 * industry; it must not claim clients, past projects or industry track record.
 *
 * Statistics come from published third-party sources and are shown with their
 * source and a link. Do not add a figure without a source URL, and re-check
 * figures when a newer edition of a source is published.
 */
export type Stat = { value: string; label: string; source: string; url: string };
export type IndustryService = { title: string; body: string; service: string };

export type Industry = {
  slug: string;
  name: string;
  menuLine: string;
  image: string;
  imageAlt: string;
  headline: string;
  intro: string;
  stats: Stat[];
  pressures: { title: string; body: string }[];
  services: IndustryService[];
  /** Ids from lib/assessments. */
  assessments: string[];
};

const IBM_BREACH = { source: "IBM, Cost of a Data Breach Report 2026", url: "https://www.ibm.com/reports/data-breach" };
const IBM_XFORCE = { source: "IBM X-Force Threat Intelligence Index 2026", url: "https://www.ibm.com/think/premium/threat-intelligence-report-industry-trends" };
const CENSUS_AI = { source: "U.S. Census Bureau, Business Trends and Outlook Survey (May 2026)", url: "https://www.census.gov/library/stories/2026/05/ai-use-businesses.html" };

export const industries: Industry[] = [
  {
    slug: "financial-services",
    name: "Financial Services",
    menuLine: "Banks, credit unions, insurers and fintech.",
    image: "/images/industries/financial-services.jpg",
    imageAlt: "Laptop showing financial dashboards and charts",
    headline: "AI that earns *the trust* finance runs on",
    intro: "Financial institutions are putting AI to work in service, operations and risk, under close regulatory scrutiny and constant attack. We help them adopt AI with the governance, security and evidence their regulators and customers expect.",
    stats: [
      { value: "$6.29M", label: "Average cost of a data breach in the financial sector, second only to healthcare.", ...IBM_BREACH },
      { value: "27%", label: "Share of incidents in finance and insurance, the second most attacked industry.", ...IBM_XFORCE },
      { value: "33.9%", label: "Finance and insurance businesses using AI, against 19.8% of all U.S. businesses.", ...CENSUS_AI },
    ],
    pressures: [
      { title: "AI under model risk expectations", body: "AI used in lending, fraud or service decisions needs documented purpose, testing and monitoring that a regulator or examiner can follow." },
      { title: "Third parties everywhere", body: "Core platforms, fintech partners and AI vendors all hold sensitive data, so third-party oversight has to be proportionate and continuous." },
      { title: "Evidence on demand", body: "Audits and examinations reward institutions that can show how controls operate, not just describe them." },
    ],
    services: [
      { title: "AI governance and use-case risk review", body: "Intake, tiered review and monitoring for AI uses, with documentation built for examination.", service: "ai-data" },
      { title: "AI agents for operations", body: "Agents and automated workflows for back-office and service processes, with people in the loop for decisions.", service: "ai-data" },
      { title: "Third-party and vendor AI risk", body: "Vendor tiering, due diligence and ongoing oversight sized to each provider's access.", service: "governance-risk-compliance" },
      { title: "IT controls and audit readiness", body: "Access, change and operations controls tested, with organized evidence for auditors and examiners.", service: "governance-risk-compliance" },
    ],
    assessments: ["ai-governance-security", "compliance-readiness", "audit-readiness"],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    menuLine: "Providers, payers and health technology.",
    image: "/images/industries/healthcare.jpg",
    imageAlt: "Clinician in a white coat holding a smartphone",
    headline: "More time for care, *less risk* to patients",
    intro: "Healthcare organizations want AI to take on documentation, scheduling and administrative work, while protecting some of the most sensitive data there is. We help them choose the right uses, secure them and keep people in control.",
    stats: [
      { value: "$6.64M", label: "Average cost of a healthcare data breach, the highest of any industry.", ...IBM_BREACH },
      { value: "81%", label: "Share of large breaches reported to HHS in 2024 that were hacking or IT incidents.", source: "U.S. Department of Health and Human Services, Breach Report to Congress 2024", url: "https://www.hhs.gov/sites/default/files/breach-report-to-congress-2024.pdf" },
    ],
    pressures: [
      { title: "AI close to patient data", body: "Ambient documentation, triage and administrative AI all touch protected health information, so data handling has to be designed in from the start." },
      { title: "A wide attack surface", body: "Clinical systems, connected devices and many third parties make access control and recovery planning essential." },
      { title: "Staff time is the scarcest resource", body: "The best AI uses return time to clinicians and staff, and they only stick when people trust them." },
    ],
    services: [
      { title: "AI use-case selection and readiness", body: "Find the administrative and operational uses worth starting with, and what data and policy they need.", service: "ai-data" },
      { title: "AI security assessment", body: "Review AI-enabled systems for data leakage, access and prompt injection before they reach patient data.", service: "cybersecurity-resilience" },
      { title: "Security program assessment", body: "A framework-based review of your security program, with prioritized findings and a roadmap.", service: "cybersecurity-resilience" },
      { title: "Workforce AI training", body: "Practical training on using approved AI tools safely, built around your policies and roles.", service: "professional-education" },
    ],
    assessments: ["ai-readiness", "security-program", "ai-governance-security"],
  },
  {
    slug: "higher-education",
    name: "Higher Education",
    menuLine: "Colleges, universities and research institutions.",
    image: "/images/industries/higher-education.jpg",
    imageAlt: "University building across a green lawn",
    headline: "Open campuses, *secure* systems",
    intro: "Universities are open by design, and AI is already in every classroom and office. We help institutions set sensible AI policy, protect research and student data, and give faculty and staff the skills to use AI well.",
    stats: [
      { value: "58%", label: "Ransomware attacks on higher education that resulted in encrypted data, among the highest of any sector surveyed.", source: "Sophos, The State of Ransomware in Education 2025", url: "https://www.sophos.com/en-us/blog/the-state-of-ransomware-in-education-2025" },
      { value: "49%", label: "Higher education providers that named unknown security gaps as the most common root cause of attacks.", source: "Sophos, The State of Ransomware in Education 2025", url: "https://www.sophos.com/en-us/blog/the-state-of-ransomware-in-education-2025" },
    ],
    pressures: [
      { title: "AI policy that fits academic life", body: "Faculty, students and administrators use AI differently. Policy has to be clear about data and integrity without banning useful work." },
      { title: "Decentralized technology", body: "Departments, labs and research projects run their own systems, which makes visibility and consistent controls harder." },
      { title: "Research security and data", body: "Sponsored research, student records and health data each bring their own protection requirements." },
    ],
    services: [
      { title: "Institutional AI policy and governance", body: "Principles, standards and guidance that keep up with the technology, with risk tiers for different uses.", service: "ai-data" },
      { title: "Security program assessment", body: "Find the unknown gaps across central IT and departments, and a roadmap to close them.", service: "cybersecurity-resilience" },
      { title: "Faculty and staff AI training", body: "Hands-on programs on using AI responsibly in teaching, research and administration.", service: "professional-education" },
      { title: "Modernization roadmaps", body: "Sequenced plans for aging systems, with costs, risks and dependencies made clear.", service: "technology-modernization" },
    ],
    assessments: ["ai-readiness", "security-program", "modernization-readiness"],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    menuLine: "Industrial, production and supply chain operations.",
    image: "/images/industries/manufacturing.jpg",
    imageAlt: "Engineer working at a laptop beside automated production equipment",
    headline: "Smarter operations, *stronger* defenses",
    intro: "Manufacturers are using AI for quality, maintenance, planning and back-office work, while attackers target them more than any other industry. We help connect AI to operations and keep production running safely.",
    stats: [
      { value: "27.7%", label: "Share of incidents in manufacturing, the most attacked industry for the fifth year in a row.", ...IBM_XFORCE },
      { value: "$5.50M", label: "Average cost of a data breach in the industrial sector.", ...IBM_BREACH },
    ],
    pressures: [
      { title: "Downtime is the real cost", body: "Attacks that stop production cost more than the data they touch, so recovery planning matters as much as prevention." },
      { title: "IT meets operations", body: "Connecting plant systems to business systems and AI brings new value, and new paths for attackers." },
      { title: "Customer and defense requirements", body: "Suppliers to larger manufacturers and the defense industrial base increasingly need to show how they protect information." },
    ],
    services: [
      { title: "AI use cases for operations", body: "Identify and pilot AI in quality, maintenance, planning and administration, with a path to daily use.", service: "ai-data" },
      { title: "Process improvement and automation", body: "Map and redesign manual processes, then automate the steps that benefit.", service: "technology-modernization" },
      { title: "CMMC and compliance readiness", body: "Gap assessment and readiness for CMMC, NIST and ISO/IEC 27001 requirements.", service: "governance-risk-compliance" },
      { title: "Third-party and supply chain risk", body: "Supplier due diligence, evidence review and ongoing monitoring.", service: "cybersecurity-resilience" },
    ],
    assessments: ["ai-readiness", "compliance-readiness", "security-program"],
  },
  {
    slug: "technology",
    name: "Technology & SaaS",
    menuLine: "Software, platforms and technology companies.",
    image: "/images/industries/technology.jpg",
    imageAlt: "Desk with a desktop computer, laptop and tablet",
    headline: "Ship AI features customers *can trust*",
    intro: "Technology companies are building AI into their products and their own operations, and their customers want proof it is governed and secure. We help them earn that trust and the attestations that come with it.",
    stats: [
      { value: "39.7%", label: "Information-sector businesses using AI, about twice the 19.8% rate for all U.S. businesses.", ...CENSUS_AI },
      { value: "$5.50M", label: "Average cost of a data breach in the technology sector.", ...IBM_BREACH },
    ],
    pressures: [
      { title: "Security reviews gate revenue", body: "Enterprise buyers ask for SOC 2 or ISO/IEC 27001 and, increasingly, detailed answers about AI." },
      { title: "AI in the product", body: "AI features bring new risks such as prompt injection and data leakage that traditional testing can miss." },
      { title: "Moving fast with guardrails", body: "Teams need controls that fit how they build and ship, rather than slowing every release." },
    ],
    services: [
      { title: "SOC 2 and ISO/IEC 27001 readiness", body: "Gap assessment and readiness, with one control set mapped across frameworks.", service: "governance-risk-compliance" },
      { title: "AI security assessment", body: "Review AI features for prompt injection, data leakage, access and model supply-chain risk.", service: "cybersecurity-resilience" },
      { title: "AI governance for AI products", body: "Governance aligned to the NIST AI RMF and ISO/IEC 42001 that answers customer questions.", service: "ai-data" },
      { title: "Fractional AI or GRC leadership", body: "A part-time senior lead who owns the program while your team builds capability.", service: "ai-data" },
    ],
    assessments: ["compliance-readiness", "ai-governance-security", "security-program"],
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    menuLine: "Legal, accounting, consulting and advisory firms.",
    image: "/images/industries/professional-services.jpg",
    imageAlt: "Hands sketching a plan on a whiteboard",
    headline: "Put AI to work on *client work*",
    intro: "Professional services firms sell expertise and time, which makes AI both an opportunity and a question of trust. We help firms adopt AI that improves client work while protecting confidential information.",
    stats: [
      { value: "43%", label: "Share of breaches studied that involved shadow AI, more than double the year before.", ...IBM_BREACH },
      { value: "68%", label: "Breached organizations that had no AI governance to manage AI or detect unapproved use.", ...IBM_BREACH },
    ],
    pressures: [
      { title: "Confidentiality comes first", body: "Client information must stay protected when staff use AI to research, draft and summarize." },
      { title: "Shadow AI", body: "People adopt AI tools on their own. Firms need an approved path that is easier than working around it." },
      { title: "Clients are asking", body: "Clients increasingly ask how firms use AI and how their data is handled." },
    ],
    services: [
      { title: "Governed AI adoption", body: "A structured rollout of approved AI tools with usage policy, training and monitoring.", service: "ai-data" },
      { title: "AI agents and automation", body: "Agents and workflows for research, drafting and administrative processes, with review where it matters.", service: "ai-data" },
      { title: "Policy and procedure development", body: "Policies people can follow and auditors can test, including acceptable use of AI.", service: "governance-risk-compliance" },
      { title: "AI training for professionals", body: "Role-based training that helps people use AI well and know its limits.", service: "professional-education" },
    ],
    assessments: ["ai-readiness", "ai-governance-security", "compliance-readiness"],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
export const industryHref = (i: Industry) => `/industries/${i.slug}`;
