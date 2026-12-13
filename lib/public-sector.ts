/**
 * Public Sector: mission support services offered to government customers.
 * Moved from the former "Professional & Mission Support" capability page.
 */
import type { Service } from "./capabilities";

export type MissionSupport = {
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

export const missionSupport: MissionSupport =
{
  slug: "mission-support",
  index: "04",
  name: "Mission Support",
  short: "Mission Support",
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
};
