/**
 * Brand architecture: Cyfendry's five integrated service practices.
 * Artificial Intelligence & Data is the flagship. Each practice stands on its own commercially.
 * Copy draws only on services already published in lib/capabilities.ts and lib/academy.ts.
 *
 * `href` points at the existing page for each practice until the service pages are rebuilt
 * (pending approval of the creative direction).
 */
export type Practice = {
  key: string;
  index: string;
  name: string;
  /** One sentence describing the practice on its own terms. */
  line: string;
  /** A short list of published services, used in navigation and on the homepage. */
  offers: string[];
  href: string;
};

export const practices: Practice[] = [
  {
    key: "ai-data",
    index: "01",
    name: "Artificial Intelligence & Data",
    line: "Strategy, governance and implementation for AI assistants, agents and automation, and the data they depend on.",
    offers: ["AI strategy and readiness", "AI agents and automation", "AI governance", "Data governance"],
    href: "/capabilities/ai-data",
  },
  {
    key: "technology",
    index: "02",
    name: "Technology Consulting & Modernization",
    line: "Roadmaps, cloud governance and delivery oversight for organizations replacing legacy systems and moving to the cloud.",
    offers: ["Modernization roadmaps", "Cloud governance", "Program and implementation oversight", "Process improvement and automation"],
    href: "/capabilities/technology-modernization",
  },
  {
    key: "cybersecurity",
    index: "03",
    name: "Cybersecurity & Resilience",
    line: "Independent assessments and security program work that show where risk sits and what to fix first.",
    offers: ["Security program assessment", "Authorization support", "Third-party risk", "Continuous monitoring"],
    href: "/capabilities/cybersecurity-assurance",
  },
  {
    key: "grc",
    index: "04",
    name: "Governance, Risk & Compliance",
    line: "Governance programs, audit readiness and fractional leadership, built for your own team to run.",
    offers: ["GRC program design", "Compliance readiness", "Technology risk management", "Fractional GRC leadership"],
    href: "/capabilities/governance-risk-compliance",
  },
  {
    key: "education",
    index: "05",
    name: "Professional Education & Workforce Development",
    line: "Training that builds lasting capability in AI, governance and security, for individuals and whole teams.",
    offers: ["AI agents", "AI governance", "Certification preparation", "Corporate training"],
    href: "/academy",
  },
];

export const flagship = practices[0];
