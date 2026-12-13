/**
 * What we do: four capability areas, each serving commercial and public-sector
 * organizations. Copy describes what Cyfendry supports and how it delivers. It makes
 * no claims about prior contract awards, customers or results. Services marked
 * `origin: "revoya"` were migrated from the Revoya commercial catalog.
 * Set `published: false` on an area or a service if delivery readiness is not confirmed.
 */

export type Service = { name: string; detail: string; published?: boolean; origin?: "revoya" };

export type Capability = {
  slug: string;
  index: string;
  name: string;
  short: string;
  /** Editorial statement used as the page headline. */
  statement: string;
  summary: string;
  intro: string[];
  commercial: string;
  publicSector: string;
  services: Service[];
  approach: { title: string; detail: string }[];
  frameworks: string[];
  deliverables: string[];
  outcomes: string[];
  naics: string[];
  note?: string;
  published: boolean;
};

export const capabilities: Capability[] = [
  {
    slug: "cybersecurity-assurance",
    index: "01",
    name: "Cybersecurity & Assurance",
    short: "Cybersecurity & Assurance",
    statement: "Security that holds up to scrutiny.",
    summary:
      "Independent assessment, assurance and program support that gives leaders an evidence-based view of security risk, and a realistic plan to reduce it.",
    intro: [
      "Security programs are judged on evidence: documented controls, current assessments, tracked weaknesses and decisions made by the right person at the right time. Cyfendry works alongside the people accountable for that evidence, from security leaders and system owners to program offices.",
      "We work within your existing governance model and tooling, and align to the frameworks you already answer to rather than introducing parallel processes.",
    ],
    commercial:
      "For companies preparing for customer security reviews, SOC 2 or ISO/IEC 27001, or simply wanting an honest view of where they stand.",
    publicSector:
      "For agencies and contractors working through the Risk Management Framework, FedRAMP, CMMC and continuous monitoring obligations.",
    services: [
      { name: "Security program assessment", detail: "A structured review of your security program against a recognized framework, with prioritized findings and a remediation roadmap." },
      { name: "Security control assessment", detail: "Independent and internal testing of controls using NIST SP 800-53A procedures or the equivalent for your framework, with clear evidence trails." },
      { name: "Authorization and RMF support", detail: "Support across the NIST SP 800-37 steps, from categorization and control selection to authorization packages and ongoing monitoring." },
      { name: "AI security assessment", detail: "Review of AI-enabled systems for prompt injection, data leakage, access and model supply-chain risk, referencing the OWASP Top 10 for LLM Applications.", origin: "revoya" },
      { name: "Cloud security governance", detail: "Shared-responsibility mapping, configuration baselines and control inheritance for cloud services." },
      { name: "Third-party and supply chain risk", detail: "Supplier security due diligence, questionnaires, evidence review and ongoing monitoring." },
      { name: "Continuous monitoring", detail: "Monitoring strategy, control cadences, metrics and reporting that keep assurance current between audits." },
      { name: "Security policy and documentation", detail: "Policies, standards, system security plans and POA&Ms written to be enforceable and auditable." },
    ],
    approach: [
      { title: "Start from the boundary", detail: "We confirm scope, system boundaries and inherited controls first, so effort goes where risk actually sits." },
      { title: "Evidence before opinion", detail: "Findings reference specific controls, procedures and artifacts, written for assessors, auditors and executives alike." },
      { title: "Remediation you can sustain", detail: "Corrective actions are scoped to realistic milestones, owners and resources, not aspirational dates." },
    ],
    frameworks: ["NIST CSF 2.0", "NIST SP 800-53 / 53A", "NIST RMF (SP 800-37)", "NIST SP 800-171 and CMMC", "FedRAMP", "ISO/IEC 27001", "SOC 2", "OWASP Top 10 for LLM Applications"],
    deliverables: ["Security assessment reports", "Remediation roadmaps and POA&Ms", "System security plans", "Policy and standards sets", "Third-party risk assessments", "Continuous monitoring plans"],
    outcomes: ["A defensible view of security risk", "Less time spent responding to audit requests", "Clear ownership of open weaknesses"],
    naics: ["541512", "541690"],
    published: true,
  },
  {
    slug: "governance-risk-compliance",
    index: "02",
    name: "Governance, Risk & Compliance",
    short: "Governance, Risk & Compliance",
    statement: "Governance that keeps pace with the business.",
    summary:
      "Programs, policies and leadership that turn regulatory and framework requirements into clear decisions, and evidence an auditor can trust.",
    intro: [
      "Compliance is most expensive when it is reactive. Cyfendry helps organizations build governance that is proportionate to their risk: clear decision rights, controls that map to more than one framework, and reporting leadership can act on.",
      "Where you need senior judgment without a full-time hire, we provide fractional GRC leadership that works inside your team and hands over a program your people can run.",
    ],
    commercial:
      "For growing companies facing their first audits, customer due diligence or board-level risk reporting.",
    publicSector:
      "For agencies and contractors managing internal control, audit readiness and overlapping federal requirements.",
    services: [
      { name: "GRC program design", detail: "Governance charters, risk appetite, control frameworks and operating rhythms sized to your organization." },
      { name: "Compliance readiness", detail: "Gap assessment and readiness work for SOC 2, ISO/IEC 27001, NIST and CMMC, with one control set mapped across frameworks." },
      { name: "Technology risk management", detail: "Risk identification, registers, treatment plans and reporting for technology and information risk." },
      { name: "IT controls and audit readiness", detail: "IT general controls design and testing, access and change reviews, and organized evidence for auditors." },
      { name: "Policy and procedure development", detail: "Policies and procedures written to be followed and audited, and kept consistent as requirements change." },
      { name: "Third-party risk management", detail: "Vendor tiering, due diligence and ongoing oversight proportionate to each vendor's access and impact." },
      { name: "Fractional GRC leadership", detail: "Part-time senior leadership that owns your GRC program, reports to leadership and builds internal capability.", origin: "revoya" },
    ],
    approach: [
      { title: "Map once, comply many times", detail: "A single control set mapped to each framework you answer to, so evidence is collected once." },
      { title: "Proportionate controls", detail: "Control depth scales with risk, so governance supports the business instead of slowing it." },
      { title: "Build capability in-house", detail: "Every engagement leaves documented processes and trained owners behind." },
    ],
    frameworks: ["NIST CSF 2.0", "ISO/IEC 27001", "SOC 2", "NIST SP 800-53", "CMMC", "GAO Green Book", "OMB Circular A-123"],
    deliverables: ["GRC charters and operating models", "Control frameworks and cross-framework mappings", "Risk registers and treatment plans", "Audit readiness assessments", "Policy and procedure sets", "Leadership and board risk reporting"],
    outcomes: ["Audits that are prepared for, not scrambled for", "Risk decisions made by the right people", "A compliance program the team can sustain"],
    naics: ["541611", "541690"],
    published: true,
  },
  {
    slug: "ai-data",
    index: "03",
    name: "Artificial Intelligence & Data",
    short: "AI & Data",
    statement: "Put AI to work, with the governance to stand behind it.",
    summary:
      "Strategy, governance, security and implementation support for organizations adopting AI, in proportion to the risk each use carries.",
    intro: [
      "Most organizations are already using AI, often faster than their governance can follow. Cyfendry helps leaders decide where AI belongs, put the right oversight in place, and implement it in a way they can explain to customers, regulators and their own people.",
      "We are vendor-neutral. We do not resell AI products, and our assessments are not tied to any platform.",
    ],
    commercial:
      "For companies adopting AI assistants, agents and automation, and for those preparing for ISO/IEC 42001 or EU AI Act obligations.",
    publicSector:
      "For agencies standing up AI inventories, use-case risk reviews and governance aligned to federal AI policy.",
    services: [
      { name: "AI strategy and readiness assessment", detail: "Where AI can help, what is already in use, and what governance, data and skills need to be in place first.", origin: "revoya" },
      { name: "AI governance program build", detail: "Policies, roles, intake and review processes structured around the NIST AI RMF and ISO/IEC 42001.", origin: "revoya" },
      { name: "Governed AI adoption", detail: "A structured rollout of approved AI tools with usage policy, training and monitoring.", origin: "revoya" },
      { name: "AI agents and automation", detail: "Design and implementation of AI agents and automated workflows with human oversight, access controls and audit trails built in.", origin: "revoya" },
      { name: "Responsible AI and use-case risk assessment", detail: "Assessment of performance, bias, privacy, security and impact for individual AI use cases, with documented mitigations.", origin: "revoya" },
      { name: "Vendor AI risk assessment", detail: "Due diligence on AI products and providers: documentation, data use terms, testing evidence and ongoing monitoring.", origin: "revoya" },
      { name: "Managed AI governance", detail: "Ongoing operation of your AI governance program: inventory, reviews, monitoring and reporting.", origin: "revoya" },
      { name: "Fractional AI governance leadership", detail: "A part-time senior lead who owns AI governance and reports to leadership while your team builds capability.", origin: "revoya" },
      { name: "Data governance", detail: "Data ownership, quality, classification and lifecycle practices that analytics and AI depend on." },
    ],
    approach: [
      { title: "Inventory first", detail: "Governance starts with an accurate picture of where AI is used, by whom and with what data." },
      { title: "Oversight in proportion", detail: "Review depth scales with the impact of each use, so low-risk adoption is not slowed down." },
      { title: "Documented decisions", detail: "Approvals, conditions and exceptions are recorded so they can be explained later." },
    ],
    frameworks: ["NIST AI RMF 1.0", "NIST AI 600-1 (Generative AI Profile)", "ISO/IEC 42001", "ISO/IEC 23894", "EU AI Act (readiness)", "Applicable OMB AI memoranda", "OWASP Top 10 for LLM Applications"],
    deliverables: ["AI readiness assessments", "AI governance policies and charters", "AI use-case inventories", "Use-case and vendor risk assessments", "Agent and automation designs", "Data governance operating models"],
    outcomes: ["AI adoption leadership can explain and defend", "Faster, consistent review of new use cases", "Clear accountability for AI-enabled systems"],
    naics: ["541690", "541611", "541512"],
    note: "Cyfendry provides advisory and implementation support. We do not certify AI systems or provide legal advice.",
    published: true,
  },
  {
    slug: "technology-modernization",
    index: "04",
    name: "Technology & Modernization",
    short: "Technology & Modernization",
    statement: "Modernize without losing control.",
    summary:
      "Planning, governance and delivery support that keeps modernization on schedule, within policy and secure by design.",
    intro: [
      "Modernization succeeds or fails on governance as much as technology. Cyfendry supports leaders and technical teams with the planning, controls and delivery discipline needed to move to the cloud, replace legacy systems and adopt new tools.",
      "Our role is to strengthen your program: clarifying requirements, managing dependencies and building security and compliance into the plan rather than adding them at the end.",
    ],
    commercial:
      "For organizations moving to the cloud, consolidating systems or automating manual processes.",
    publicSector:
      "For program offices modernizing legacy systems under FedRAMP, Section 508 and agency architecture standards.",
    services: [
      { name: "Modernization roadmaps", detail: "Current-state assessment, target architecture options and a sequenced, funded transition plan." },
      { name: "Cloud governance", detail: "Cloud operating models, landing-zone guardrails, cost and access governance." },
      { name: "Technology program and project management", detail: "Schedules, risks, dependencies and status reporting for technical programs." },
      { name: "Implementation oversight", detail: "Requirements definition, vendor coordination, testing and go-live readiness reviews." },
      { name: "Process improvement and automation", detail: "Mapping and redesigning manual processes, then automating the steps that benefit." },
      { name: "IT service management", detail: "Service catalog, incident, problem and change processes aligned to ITIL practices." },
      { name: "Systems integration support", detail: "Interface requirements, integration planning and coordination across vendors and system owners." },
    ],
    approach: [
      { title: "Plan against policy", detail: "Plans account for security, privacy, records and accessibility requirements from the outset." },
      { title: "Transparent reporting", detail: "Schedules, risks and decisions are tracked in your tools and visible to leadership." },
      { title: "Security as a design input", detail: "Control requirements are captured alongside functional requirements, so they are tested, not retrofitted." },
    ],
    frameworks: ["ITIL 4 practices", "FedRAMP", "NIST cloud guidance (SP 800-145, 800-210)", "Section 508", "PMI practices"],
    deliverables: ["Modernization roadmaps", "Cloud governance models", "Integrated schedules and risk logs", "Process maps and automation designs", "Service management documentation", "Go-live readiness assessments"],
    outcomes: ["Predictable modernization milestones", "Cloud adoption within an approved control baseline", "Fewer late-stage security findings"],
    naics: ["541512", "541511", "541611"],
    published: true,
  },
];

export const publishedCapabilities = () => capabilities.filter((c) => c.published);
/** Services shown publicly for a capability: anything marked `published: false` stays hidden everywhere. */
export const publishedServices = <S extends { published?: boolean }>(c: { services: S[] }) => c.services.filter((s) => s.published !== false);
export const getCapability = (slug: string) => publishedCapabilities().find((c) => c.slug === slug);

/** Old capability URLs → new ones (also used for 308 redirects in next.config.mjs). */
export const capabilityRedirects: [string, string][] = [
  ["/capabilities/cybersecurity-risk-compliance", "/capabilities/cybersecurity-assurance"],
  ["/capabilities/it-modernization", "/capabilities/technology-modernization"],
  ["/capabilities/ai-data-governance", "/capabilities/ai-data"],
  ["/capabilities/professional-mission-support", "/public-sector/mission-support"],
];
