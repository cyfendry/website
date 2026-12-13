/**
 * Cyfendry Academy program areas. Drawn from the workforce programs on the previous
 * Cyfendry site. Confirm which are currently offered before publishing; set
 * `published: false` to hide one. No schedules, prices or outcome claims.
 */
export type Program = { name: string; detail: string; audience: string; published: boolean };

export const programs: Program[] = [
  { name: "AI literacy for teams", detail: "What AI tools can and cannot do, how to use them within policy, and how to recognize risk in everyday work.", audience: "Organizations adopting AI assistants and automation", published: true },
  { name: "Governance, risk and compliance practice", detail: "Practical GRC and IT audit skills: control frameworks, evidence, risk assessment and reporting.", audience: "Risk, compliance and audit professionals", published: true },
  { name: "Security certification preparation", detail: "Structured preparation for CISSP, CISM, CISA and CDPSE.", audience: "Security and audit professionals", published: true },
  { name: "Security awareness training", detail: "Role-based awareness content that reflects your policies and the threats your people actually see.", audience: "All staff", published: true },
  { name: "Corporate and contract-specific training", detail: "Training built around a specific system, policy set or regulatory requirement, for employees or contract staff.", audience: "Companies and government programs", published: true },
  { name: "Cloud and DevSecOps", detail: "Security practices for cloud platforms and delivery pipelines.", audience: "Engineering and operations teams", published: false },
  { name: "Youth cybersecurity", detail: "Introductory cybersecurity education for K-12 students.", audience: "Schools and community organizations", published: false },
];

export const publishedPrograms = () => programs.filter((p) => p.published);
