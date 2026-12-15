/**
 * Readiness assessments, framed around the outcome a client is after.
 * Each one packages offers that already exist in lib/services.ts; do not add an
 * assessment here without a matching published offer.
 */
export type Assessment = {
  id: string;
  /** The outcome, in the client's words. */
  outcome: string;
  title: string;
  summary: string;
  looksAt: string[];
  youGet: string[];
  frameworks?: string;
  /** Service slug and offer name this assessment comes from. */
  service: string;
  offer: string;
};

export const assessments: Assessment[] = [
  {
    id: "ai-readiness",
    outcome: "Get ready for AI",
    title: "AI readiness assessment",
    summary: "Where AI fits your business, what is already in use, and what needs to be in place before you scale it.",
    looksAt: ["Business goals and candidate use cases", "AI already in use, approved or not", "Data quality, access and ownership", "Policy, skills and budget"],
    youGet: ["A ranked shortlist of use cases", "Readiness gaps by area", "A practical roadmap for the first year"],
    service: "ai-data",
    offer: "AI strategy and readiness",
  },
  {
    id: "compliance-readiness",
    outcome: "Pass my compliance audit",
    title: "Compliance readiness assessment",
    summary: "A gap assessment against the framework your customers or regulators expect, with one control set mapped across frameworks.",
    looksAt: ["Scope and applicable requirements", "Control design and operation", "Policies and procedures", "Evidence an auditor will ask for"],
    youGet: ["A gap register with owners and priorities", "A remediation plan and timeline", "Organized evidence for the audit"],
    frameworks: "SOC 2, ISO/IEC 27001, NIST and CMMC",
    service: "governance-risk-compliance",
    offer: "Compliance readiness",
  },
  {
    id: "security-program",
    outcome: "Find out where we're exposed",
    title: "Security program assessment",
    summary: "A structured review of your security program against a recognized framework, with prioritized findings and a roadmap.",
    looksAt: ["Governance and ownership", "Identity, access and configuration", "Detection, response and recovery", "Third parties and cloud services"],
    youGet: ["Prioritized findings in plain language", "A maturity view leadership can act on", "A sequenced security roadmap"],
    frameworks: "NIST Cybersecurity Framework and related standards",
    service: "cybersecurity-resilience",
    offer: "Security program assessment",
  },
  {
    id: "ai-governance-security",
    outcome: "Govern and secure our AI",
    title: "AI governance and security assessment",
    summary: "A review of how AI is approved, monitored and protected, from policy and intake to prompt injection and data leakage.",
    looksAt: ["AI policy, roles and intake", "Use-case and vendor risk", "Access, data leakage and prompt injection", "Monitoring and incident handling"],
    youGet: ["Governance gaps against the NIST AI RMF", "Security findings for AI-enabled systems", "A proportionate oversight model"],
    frameworks: "NIST AI RMF and ISO/IEC 42001",
    service: "ai-data",
    offer: "AI governance programs",
  },
  {
    id: "audit-readiness",
    outcome: "Get our IT controls audit-ready",
    title: "IT controls and audit readiness",
    summary: "IT general controls design and testing, access and change reviews, and organized evidence for auditors.",
    looksAt: ["Access management and reviews", "Change management", "Operations and backup", "Evidence quality and retention"],
    youGet: ["Tested controls with clear evidence trails", "Remediation for exceptions", "An audit-ready evidence library"],
    service: "governance-risk-compliance",
    offer: "IT controls and audit readiness",
  },
  {
    id: "authorization-readiness",
    outcome: "Prepare for authorization",
    title: "RMF and authorization readiness",
    summary: "Support through the NIST Risk Management Framework, from boundary and categorization to a package an assessor can test.",
    looksAt: ["Authorization boundary", "Security categorization", "Control implementation statements", "Continuous monitoring plan"],
    youGet: ["An internal readiness review", "Candidate POA&M items with milestones", "A clearer path to authorization"],
    frameworks: "NIST SP 800-37 and SP 800-53",
    service: "cybersecurity-resilience",
    offer: "Authorization and RMF support",
  },
  {
    id: "modernization-readiness",
    outcome: "Modernize with a plan",
    title: "Modernization assessment",
    summary: "A current-state assessment, target architecture options and a sequenced, funded transition plan.",
    looksAt: ["Applications and infrastructure", "Integration and data flows", "Operating costs and risks", "Skills and delivery capacity"],
    youGet: ["Target architecture options", "A sequenced transition plan", "Costs, risks and dependencies"],
    service: "technology-modernization",
    offer: "Modernization roadmaps",
  },
];

export const getAssessment = (id: string) => assessments.find((a) => a.id === id);
