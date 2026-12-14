/**
 * Cyfendry Academy program areas. Published programs confirmed by Cyfendry (December 2026); set
 * `published: false` to hide one. No schedules, prices or outcome claims.
 */
export type Program = { name: string; detail: string; audience: string; published: boolean };

export const programs: Program[] = [
  { name: "AI agents", detail: "How AI agents and automated workflows are designed, deployed and supervised, with the access controls, human oversight and audit trails they need.", audience: "Technology, operations and business teams", published: true },
  { name: "AI governance", detail: "Building and running an AI governance program: policy, use-case intake and review, risk assessment and monitoring, aligned to the NIST AI RMF and ISO/IEC 42001.", audience: "Risk, compliance, legal and technology leaders", published: true },
  { name: "Certification preparation", detail: "Structured preparation for professional certifications, including CISSP, CISM, CISA and CDPSE.", audience: "Security, audit and privacy professionals", published: true },
  { name: "Corporate training", detail: "Training built around your systems, policies and roles, delivered to employees or contract staff.", audience: "Companies and government programs", published: true },
  { name: "Security awareness training", detail: "Role-based awareness content that reflects your policies and the threats your people actually see.", audience: "All staff", published: false },
  { name: "Youth cybersecurity", detail: "Introductory cybersecurity education for K-12 students.", audience: "Schools and community organizations", published: false },
];

export const publishedPrograms = () => programs.filter((p) => p.published);
