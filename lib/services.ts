/**
 * Cyfendry's five services. Single source of truth for navigation, the homepage,
 * the services overview, each service page, the footer and the sitemap.
 *
 * Copy describes what Cyfendry delivers and how. It makes no claims about clients,
 * contract awards, results or credentials of the company. Set `published: false` on an
 * offer to hide it if delivery readiness is not confirmed.
 *
 * Headlines accept *emphasis* (rendered in the italic serif); see components/ui.tsx.
 */

export type Offer = { name: string; detail: string; published?: boolean };

export type Service = {
  slug: string;
  index: string;
  name: string;
  /** Short label for buttons and tight spaces. */
  short: string;
  /** Page and homepage headline. Standalone: no terminal full stop. */
  headline: string;
  /** One sentence on what the service is. */
  line: string;
  /** Meta description and overview summary. */
  summary: string;
  intro: string[];
  offers: Offer[];
  /** Who it is for, written from the buyer's side. */
  forCommercial: string;
  forPublic: string;
  approach: { title: string; detail: string }[];
  /** Standards named only where buyers need to see them. */
  standards: string[];
  deliverables: string[];
  note?: string;
};

export const services: Service[] = [
  {
    slug: "ai-data",
    index: "01",
    name: "Artificial Intelligence & Data",
    short: "AI & Data",
    headline: "AI with a job to do",
    line: "Strategy, agents, automation and governance for AI that does real work, and the data it depends on.",
    summary:
      "Cyfendry helps organizations decide where AI will pay off, then designs, builds and governs the AI agents and automation that do the work.",
    intro: [
      "Most organizations already have AI somewhere: in the tools people use, in software they buy and in pilots that never quite became products. The question now is which work AI should take on, and how to put it there in a way you can explain to customers, regulators and your own people.",
      "We start with the work itself. We map where time goes, pick the processes where AI can carry real load, and build agents and automation around them with access controls, human review and audit trails from day one. We are vendor-neutral: we do not resell AI products, and our recommendations are not tied to any platform.",
    ],
    offers: [
      { name: "AI strategy and readiness", detail: "Where AI fits your business, what is already in use and what needs to be in place first: data, policy, skills and budget." },
      { name: "AI agents and automation", detail: "Design and implementation of AI agents and automated workflows around specific processes, with people in the loop where it matters." },
      { name: "Governed AI adoption", detail: "A structured rollout of approved AI tools with usage policy, training and monitoring, so adoption grows without surprises." },
      { name: "AI governance programs", detail: "Policy, roles, intake and review processes built on the NIST AI RMF and ISO/IEC 42001, sized to the risk of each use." },
      { name: "Use-case and vendor AI risk assessment", detail: "Performance, privacy, security and bias review for individual AI uses and the products behind them." },
      { name: "Data governance", detail: "Ownership, quality, classification and lifecycle practices that analytics and AI can rely on." },
      { name: "Fractional AI leadership", detail: "A part-time senior lead who owns the AI program while your team builds its own capability." },
    ],
    forCommercial: "Companies putting AI assistants, agents and automation to work, and preparing for ISO/IEC 42001 or EU AI Act obligations.",
    forPublic: "Agencies building AI inventories, use-case reviews and governance aligned to federal AI policy.",
    approach: [
      { title: "Start with the work", detail: "We pick processes where AI can carry real load, measured in time, cost or quality, before choosing any tool." },
      { title: "Build it in", detail: "Access controls, human review and audit trails are designed with the agent, not added after it ships." },
      { title: "Scale what works", detail: "Pilots that prove their value get a path to production. Those that do not are retired without drama." },
    ],
    standards: ["NIST AI RMF 1.0", "ISO/IEC 42001", "EU AI Act (readiness)", "OWASP Top 10 for LLM Applications"],
    deliverables: ["AI opportunity and readiness assessments", "Agent and automation designs", "AI policies and governance charters", "AI use-case inventories", "Use-case and vendor risk assessments", "Data governance operating models"],
    note: "Cyfendry provides advisory and implementation services. We do not certify AI systems or provide legal advice.",
  },
  {
    slug: "technology-modernization",
    index: "02",
    name: "Technology Consulting & Modernization",
    short: "Technology & Modernization",
    headline: "Retire the system everyone works around",
    line: "Roadmaps, cloud governance and delivery oversight for organizations replacing legacy systems and moving to the cloud.",
    summary:
      "Cyfendry plans and oversees modernization: roadmaps, cloud governance, process automation and delivery oversight that keep change on schedule and inside your security baseline.",
    intro: [
      "Every organization has one: the system that was meant to be temporary, now holding up half the business and understood by two people. Replacing it is rarely a technology problem alone. It is a sequencing, funding and people problem with technology in the middle.",
      "We help leaders decide what to modernize first, build the roadmap, and keep delivery honest once it starts. Security, privacy and accessibility requirements go into the plan at the beginning, so they are tested rather than retrofitted.",
    ],
    offers: [
      { name: "Modernization roadmaps", detail: "Current-state assessment, target architecture options and a sequenced, funded transition plan." },
      { name: "Cloud governance", detail: "Cloud operating models, landing-zone guardrails, and cost and access governance." },
      { name: "Program and project management", detail: "Schedules, risks, dependencies and reporting for technology programs, in your tools." },
      { name: "Implementation oversight", detail: "Requirements, vendor coordination, testing and go-live readiness reviews." },
      { name: "Process improvement and automation", detail: "Mapping and redesigning manual processes, then automating the steps that benefit." },
      { name: "IT service management", detail: "Service catalogue, incident, problem and change processes aligned to ITIL practices." },
      { name: "Systems integration support", detail: "Interface requirements, integration planning and coordination across vendors and system owners." },
    ],
    forCommercial: "Organizations moving to the cloud, consolidating systems or automating manual work.",
    forPublic: "Program offices modernizing legacy systems under FedRAMP, Section 508 and agency architecture standards.",
    approach: [
      { title: "Sequence before spend", detail: "We agree what moves first and why, so budget follows the plan rather than the loudest request." },
      { title: "Security as a requirement", detail: "Control requirements sit alongside functional ones and are tested with them." },
      { title: "Visible progress", detail: "Schedules, risks and decisions are tracked in your tools where leadership can see them." },
    ],
    standards: ["ITIL 4 practices", "FedRAMP", "Section 508", "PMI practices"],
    deliverables: ["Modernization roadmaps", "Cloud governance models", "Integrated schedules and risk logs", "Process maps and automation designs", "Service management documentation", "Go-live readiness assessments"],
  },
  {
    slug: "cybersecurity-resilience",
    index: "03",
    name: "Cybersecurity & Resilience",
    short: "Cybersecurity",
    headline: "Make resilience second nature",
    line: "Independent assessments, authorization support and security program work that show where risk sits and what to fix first.",
    summary:
      "Cyfendry assesses security programs and controls, supports authorization and continuous monitoring, and helps leaders decide what to fix first.",
    intro: [
      "Most security leaders can list their tools. Fewer can say with confidence which controls actually work, which weaknesses matter most and what happens if a key supplier has a bad day. That picture is what customers, boards and assessors ask for.",
      "We give you that picture through independent assessment and evidence you can stand behind, then help you act on it: a remediation plan with owners and dates, authorization support where you need it, and monitoring that keeps the picture current between audits.",
    ],
    offers: [
      { name: "Security program assessment", detail: "A structured review of your security program against a recognized framework, with prioritized findings and a roadmap." },
      { name: "Security control assessment", detail: "Independent and internal testing of controls, with clear evidence trails." },
      { name: "Authorization and RMF support", detail: "Support through the NIST Risk Management Framework, from categorization to authorization packages and ongoing monitoring." },
      { name: "AI security assessment", detail: "Review of AI-enabled systems for prompt injection, data leakage, access and model supply-chain risk." },
      { name: "Cloud security governance", detail: "Shared-responsibility mapping, configuration baselines and control inheritance for cloud services." },
      { name: "Third-party and supply chain risk", detail: "Supplier due diligence, evidence review and ongoing monitoring." },
      { name: "Continuous monitoring", detail: "Monitoring strategy, control cadences and reporting that keep assurance current between audits." },
    ],
    forCommercial: "Companies facing customer security reviews, preparing for SOC 2 or ISO/IEC 27001, or wanting an honest view of where they stand.",
    forPublic: "Agencies and contractors working through the Risk Management Framework, FedRAMP, CMMC and continuous monitoring.",
    approach: [
      { title: "Scope it properly", detail: "We confirm boundaries and inherited controls first, so effort goes where the risk is." },
      { title: "Evidence first", detail: "Findings point to specific controls and artifacts, written for assessors and executives alike." },
      { title: "Fixes you can finish", detail: "Remediation is scoped to realistic owners, milestones and budgets." },
    ],
    standards: ["NIST CSF 2.0", "NIST SP 800-53 and RMF", "NIST SP 800-171 and CMMC", "ISO/IEC 27001", "SOC 2"],
    deliverables: ["Security assessment reports", "Remediation roadmaps and POA&Ms", "System security plans", "Policy and standards sets", "Third-party risk assessments", "Continuous monitoring plans"],
  },
  {
    slug: "governance-risk-compliance",
    index: "04",
    name: "Governance, Risk & Compliance",
    short: "Governance, Risk & Compliance",
    headline: "Make audit season uneventful",
    line: "Governance programs, audit readiness and fractional leadership, built for your own team to run.",
    summary:
      "Cyfendry designs governance and compliance programs, prepares organizations for audits, and provides fractional GRC leadership that leaves a program your team can run.",
    intro: [
      "Compliance is expensive when it arrives as a surprise: a customer questionnaire due Friday, an audit nobody planned for, a new framework that seems to repeat the last one. Good governance turns those moments into routine.",
      "We build programs sized to your risk, with clear decision rights and one set of controls mapped to every framework you answer to, so evidence is collected once. Where you need senior judgment without a full-time hire, our fractional leaders run the program inside your team and hand it over when you are ready.",
    ],
    offers: [
      { name: "GRC program design", detail: "Governance charters, risk appetite, control frameworks and operating rhythms sized to your organization." },
      { name: "Compliance readiness", detail: "Gap assessment and readiness for SOC 2, ISO/IEC 27001, NIST and CMMC, with one control set mapped across frameworks." },
      { name: "Technology risk management", detail: "Risk registers, treatment plans and reporting leadership can act on." },
      { name: "IT controls and audit readiness", detail: "IT general controls design and testing, access and change reviews, and organized evidence for auditors." },
      { name: "Policy and procedure development", detail: "Policies people can follow and auditors can test, kept consistent as requirements change." },
      { name: "Third-party risk management", detail: "Vendor tiering, due diligence and oversight in proportion to each vendor's access." },
      { name: "Fractional GRC leadership", detail: "Part-time senior leadership that owns the program and builds your internal capability." },
    ],
    forCommercial: "Growing companies facing their first audits, customer due diligence or board-level risk reporting.",
    forPublic: "Agencies and contractors managing internal control, audit readiness and overlapping federal requirements.",
    approach: [
      { title: "Collect evidence once", detail: "Controls are mapped to each framework you answer to, so overlapping requirements share the same evidence." },
      { title: "Proportionate by design", detail: "Control depth follows risk, so governance supports the business instead of slowing it." },
      { title: "Leave it running", detail: "Every engagement ends with documented processes and trained owners." },
    ],
    standards: ["SOC 2", "ISO/IEC 27001", "NIST CSF 2.0", "CMMC"],
    deliverables: ["GRC charters and operating models", "Control frameworks and cross-framework mappings", "Risk registers and treatment plans", "Audit readiness assessments", "Policy and procedure sets", "Leadership and board risk reporting"],
  },
  {
    slug: "professional-education",
    index: "05",
    name: "Professional Education & Workforce Development",
    short: "Professional Education",
    headline: "Give your people a head start",
    line: "Training in AI, governance and security for individuals and whole teams, built around the work they actually do.",
    summary:
      "Cyfendry trains teams on AI agents and AI governance, prepares professionals for certifications including CISSP, CISM, CISA and CDPSE, and builds corporate training around your systems and policies.",
    intro: [
      "New technology changes jobs faster than job descriptions. The organizations that get the most from AI and modern systems are the ones whose people understand them well enough to use them, question them and keep them safe.",
      "Our training draws on the same expertise as our consulting work and is built around your systems, policies and roles rather than delivered off the shelf. We train employees and contract staff, and we deliver contract-specific training where a program calls for it.",
    ],
    offers: [
      { name: "AI agents", detail: "How AI agents and automated workflows are designed, deployed and supervised, including the access controls, human oversight and audit trails they need." },
      { name: "AI governance", detail: "Building and running an AI governance program: policy, use-case intake and review, risk assessment and monitoring, aligned to the NIST AI RMF and ISO/IEC 42001." },
      { name: "Certification preparation", detail: "Structured preparation for professional certifications, including CISSP, CISM, CISA and CDPSE." },
      { name: "Corporate training", detail: "Programs built around your systems, policies and roles, delivered to employees or contract staff." },
      { name: "Contract-specific training", detail: "Training designed for a specific program, system or regulatory requirement, delivered to government or contractor staff." },
    ],
    forCommercial: "Companies preparing teams to use and supervise AI, and professionals working toward security, audit and privacy certifications.",
    forPublic: "Agencies and contractors that need program-specific training for government or contractor staff.",
    approach: [
      { title: "Built from practice", detail: "Course content comes from the same work we do with clients, not from a generic catalogue." },
      { title: "Your context", detail: "Examples, exercises and policies reflect your systems and the roles in the room." },
      { title: "Applied afterward", detail: "Training ends with what each person will do differently on the job." },
    ],
    standards: [],
    deliverables: ["Tailored course materials", "Role-based learning paths", "Certification study plans", "Exercises built on your own policies and systems"],
    note: "Formats, schedules and availability are arranged with each organization.",
  },
];

export const flagship = services[0];
export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const publishedOffers = (s: Service) => s.offers.filter((o) => o.published !== false);
export const serviceHref = (s: Service) => `/services/${s.slug}`;

/** Anchor id for an offer on its service page, e.g. "AI agents and automation" -> "ai-agents-and-automation". */
export const offerId = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
