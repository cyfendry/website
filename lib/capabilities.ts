/**
 * Capability areas. Content describes what Cyfendry supports and how it
 * delivers. It intentionally makes no claims about prior contract awards or
 * customers. Set `published: false` on an area (or an individual service) if
 * delivery readiness has not been confirmed.
 */

export type Service = { name: string; detail: string; published?: boolean };

export type Capability = {
  slug: string;
  index: string;
  name: string;
  short: string;
  summary: string;
  intro: string[];
  services: Service[];
  approach: { title: string; detail: string }[];
  frameworks: string[];
  deliverables: string[];
  outcomes: string[];
  naics: string[];
  published: boolean;
};

export const capabilities: Capability[] = [
  {
    slug: "cybersecurity-risk-compliance",
    index: "01",
    name: "Cybersecurity, Risk & Compliance",
    short: "Cybersecurity, Risk & Compliance",
    summary:
      "Program, assessment and authorization support that helps agencies and their contractors meet federal security requirements and sustain them between audits.",
    intro: [
      "Federal security programs are judged on evidence: documented controls, current assessments, tracked weaknesses and decisions made by the right official at the right time. Cyfendry supports the people accountable for that evidence — system owners, ISSMs, ISSOs and program offices — with disciplined, standards-based work.",
      "We work within the customer's existing governance model and tooling, aligning to NIST and agency-specific requirements rather than introducing parallel processes.",
    ],
    services: [
      { name: "Cybersecurity program support", detail: "Staff augmentation and program-office support for security programs, including planning, reporting and coordination across system teams." },
      { name: "Governance, risk and compliance", detail: "Policy frameworks, risk registers, control inheritance mapping and compliance reporting aligned to agency requirements." },
      { name: "Security control assessments", detail: "Independent and internal assessments of NIST SP 800-53 controls using SP 800-53A procedures, with clear findings and evidence trails." },
      { name: "Risk Management Framework support", detail: "Support across the RMF steps in NIST SP 800-37 — prepare, categorize, select, implement, assess, authorize and monitor." },
      { name: "NIST compliance", detail: "Gap analysis and remediation planning against NIST SP 800-53, SP 800-171 and the Cybersecurity Framework (CSF) 2.0." },
      { name: "Security documentation and authorization support", detail: "System security plans, POA&Ms, contingency plans, privacy documentation and authorization package preparation." },
      { name: "Third-party risk management", detail: "Supplier and vendor security due diligence, questionnaires, evidence review and supply chain risk considerations." },
      { name: "Cybersecurity policy development", detail: "Policies, standards and procedures written to be enforceable, auditable and consistent with parent-agency directives." },
      { name: "Continuous monitoring support", detail: "ISCM strategy, control monitoring cadences, metrics and ongoing authorization reporting." },
      { name: "Security awareness program support", detail: "Role-based awareness content and program administration aligned to workforce training requirements." },
    ],
    approach: [
      { title: "Start from the authorization boundary", detail: "We confirm system boundaries, categorization and inherited controls first, so effort goes where risk actually sits." },
      { title: "Evidence before opinion", detail: "Findings reference specific controls, assessment procedures and artifacts — written for assessors and authorizing officials." },
      { title: "Remediation the program can sustain", detail: "POA&M items are scoped to realistic milestones, owners and resources, not aspirational dates." },
    ],
    frameworks: ["NIST RMF (SP 800-37)", "NIST SP 800-53 / 53A", "NIST SP 800-171", "NIST CSF 2.0", "FISMA", "FedRAMP", "CMMC"],
    deliverables: ["System Security Plans", "Security Assessment Reports", "POA&M development and tracking", "Policy and procedure sets", "Continuous monitoring plans", "Third-party risk assessments"],
    outcomes: ["Authorization packages that are complete and defensible", "Reduced time spent responding to audit requests", "Clear ownership of open weaknesses"],
    naics: ["541512", "541690"],
    published: true,
  },
  {
    slug: "it-modernization",
    index: "02",
    name: "Information Technology & Modernization",
    short: "IT & Modernization",
    summary:
      "Program, governance and implementation support that keeps technology modernization on schedule, within policy and secure by design.",
    intro: [
      "Modernization succeeds or fails on governance as much as technology. Cyfendry supports program offices and technical teams with the planning, controls and project discipline required to move systems to the cloud, retire legacy platforms and adopt new services without losing control of risk or cost.",
      "Our role is to strengthen the customer's program — clarifying requirements, managing dependencies and ensuring security and compliance are built into the plan rather than added at the end.",
    ],
    services: [
      { name: "IT program support", detail: "Program office support including schedules, risk and issue management, reporting and governance board preparation." },
      { name: "Cloud governance and security", detail: "Cloud operating models, shared responsibility mapping, FedRAMP-authorized service use and configuration baselines." },
      { name: "Enterprise technology modernization", detail: "Modernization roadmaps, legacy system assessments, transition planning and stakeholder alignment." },
      { name: "IT controls and assurance", detail: "IT general controls design and testing, change and access management reviews, and audit readiness." },
      { name: "Technology implementation support", detail: "Requirements definition, implementation oversight, testing coordination and go-live readiness reviews." },
      { name: "IT service management", detail: "Service catalog, incident, problem and change process design aligned to ITIL practices." },
      { name: "Technical project management", detail: "Disciplined project management for technical efforts, with schedule, scope and risk visibility for government leads." },
      { name: "Systems integration support", detail: "Interface requirements, integration planning and coordination across vendors and system owners." },
    ],
    approach: [
      { title: "Plan against policy", detail: "Modernization plans account for authorization, records, privacy and accessibility requirements from the outset." },
      { title: "Transparent program reporting", detail: "Schedules, risks and decisions are tracked in the customer's tools and visible to government leads." },
      { title: "Security as a design input", detail: "Control requirements are captured with functional requirements so they are tested, not retrofitted." },
    ],
    frameworks: ["FedRAMP", "NIST SP 800-145 / 800-210 cloud guidance", "ITIL 4 practices", "Section 508", "Agency enterprise architecture standards"],
    deliverables: ["Modernization roadmaps", "Cloud governance models", "Integrated master schedules", "IT controls test results", "Service management process documentation", "Go-live readiness assessments"],
    outcomes: ["Predictable modernization milestones", "Cloud adoption within an approved control baseline", "Fewer late-stage security findings"],
    naics: ["541512", "541511", "541611"],
    published: true,
  },
  {
    slug: "ai-data-governance",
    index: "03",
    name: "AI & Data Governance",
    short: "AI & Data Governance",
    summary:
      "Governance, risk and assurance support for agencies adopting artificial intelligence and managing the data it depends on.",
    intro: [
      "Agencies are expected to adopt AI responsibly: inventorying use cases, assessing risk to rights and safety, managing vendors and documenting decisions. Cyfendry helps government programs put that structure in place and operate it, using the NIST AI Risk Management Framework and applicable federal policy as the foundation.",
      "Our work focuses on governance and assurance for public-sector missions. We do not build or sell AI products, and we remain vendor-neutral in assessments.",
    ],
    services: [
      { name: "Responsible AI implementation support", detail: "Practical processes for intake, review and approval of AI use cases, with documented roles and decision rights." },
      { name: "AI governance frameworks", detail: "Governance charters, policies and operating procedures structured around the NIST AI RMF functions: Govern, Map, Measure and Manage." },
      { name: "AI risk assessments", detail: "Use-case risk assessments covering performance, bias, privacy, security and mission impact, with documented mitigations." },
      { name: "AI security and assurance", detail: "Security considerations for AI systems and integrations, including data handling, access and model supply chain." },
      { name: "Data governance", detail: "Data ownership, quality, classification and lifecycle practices that support analytics and AI programs." },
      { name: "AI vendor risk management", detail: "Due diligence on commercial AI products and services: documentation, data use terms, testing evidence and ongoing monitoring." },
      { name: "AI regulatory and policy alignment", detail: "Mapping programs to current federal AI policy, OMB guidance and agency directives as they evolve." },
      { name: "AI adoption oversight", detail: "Inventory maintenance, monitoring cadences and reporting to governance bodies and leadership." },
    ],
    approach: [
      { title: "Inventory first", detail: "Governance starts with an accurate picture of where AI is used, by whom and with what data." },
      { title: "Proportionate controls", detail: "Review depth scales with the impact of the use case, so low-risk adoption is not slowed unnecessarily." },
      { title: "Documented decisions", detail: "Every approval, condition and exception is recorded so it can be explained to oversight bodies." },
    ],
    frameworks: ["NIST AI RMF 1.0", "NIST AI 600-1 (Generative AI Profile)", "Applicable OMB AI memoranda", "NIST Privacy Framework", "Federal Data Strategy"],
    deliverables: ["AI governance charters and policies", "AI use-case inventories", "Use-case risk assessments", "AI vendor due-diligence reports", "Data governance operating models"],
    outcomes: ["A defensible record of AI decisions", "Faster, consistent review of new use cases", "Clear accountability for AI-enabled systems"],
    naics: ["541690", "541611"],
    published: true,
  },
  {
    slug: "professional-mission-support",
    index: "04",
    name: "Professional & Mission Support Services",
    short: "Professional & Mission Support",
    summary:
      "Program management, process, documentation and workforce support that helps government offices execute their mission with discipline.",
    intro: [
      "Mission programs depend on steady execution: plans that are followed, processes that are documented, staff who are trained for the work in front of them. Cyfendry provides professional support that strengthens the program office and the teams it relies on.",
      "Where a contract calls for training, we deliver it as contract-specific professional development tied to the customer's systems, policies and roles.",
    ],
    services: [
      { name: "Program and project management", detail: "Planning, scheduling, risk management, status reporting and governance support for program offices." },
      { name: "Business process improvement", detail: "Current-state analysis, process redesign and implementation support focused on measurable improvement." },
      { name: "Technical documentation", detail: "Standard operating procedures, system documentation, user guides and knowledge bases written in plain language." },
      { name: "Risk and compliance support", detail: "Internal control reviews, compliance tracking and audit-response coordination." },
      { name: "Policy and procedure development", detail: "Drafting, coordination and maintenance of directives, policies and procedures." },
      { name: "Workforce and organizational support", detail: "Role definitions, competency frameworks, onboarding programs and organizational change support." },
      { name: "Contract-specific training and professional development", detail: "Training designed for a specific program, system or regulatory requirement, delivered to government or contractor staff." },
    ],
    approach: [
      { title: "Embed with the program", detail: "Support staff work inside the customer's cadence, tools and reporting lines." },
      { title: "Document as we go", detail: "Process and knowledge are captured so they remain with the program after the engagement." },
      { title: "Measure the result", detail: "Improvements are tied to agreed measures such as cycle time, backlog or audit findings." },
    ],
    frameworks: ["PMI / PMBOK practices", "GAO Green Book (internal control)", "OMB Circular A-123", "Plain Writing Act guidance"],
    deliverables: ["Program management plans", "Process maps and SOPs", "Policy and procedure sets", "Training curricula and materials", "Status and performance reporting"],
    outcomes: ["Consistent program execution", "Documented, repeatable processes", "Staff prepared for program-specific responsibilities"],
    naics: ["541611", "541990", "611430"],
    published: true,
  },
];

export const publishedCapabilities = () => capabilities.filter((c) => c.published);
/** Services shown publicly for a capability: anything marked `published: false` stays hidden everywhere. */
export const publishedServices = (c: { services: { name: string; published?: boolean }[] }) => c.services.filter((s) => s.published !== false);
export const getCapability = (slug: string) => publishedCapabilities().find((c) => c.slug === slug);
