/**
 * Partnerships: the kinds of collaboration Cyfendry takes part in.
 * Describes how each partnership works. It names no partner organizations;
 * add named partners only once an agreement is in place and both sides approve.
 */
export type PartnershipType = {
  id: string;
  name: string;
  summary: string;
  detail: string;
  examples: string[];
  link?: { label: string; href: string };
};

export const partnershipTypes: PartnershipType[] = [
  {
    id: "technology",
    name: "Technology partnerships",
    summary: "Platforms and products our clients rely on, paired with the expertise to put them to good use.",
    detail:
      "Most AI, security and governance work happens on someone else's platform. Technology partnerships connect what we recommend and build with the tools clients already run, so a good product gets a good implementation and the people using it know what they're doing.",
    examples: ["Implementation and configuration", "Governance for AI features and agents", "Security and compliance alignment", "Training on the platform"],
  },
  {
    id: "strategic",
    name: "Strategic collaborations",
    summary: "Consultancies, specialists and education providers whose expertise sits next to ours.",
    detail:
      "Some problems are wider than any one company's expertise. Strategic collaborations bring complementary specialists together around a client's challenge, so the client gets the right combination of expertise rather than the nearest one.",
    examples: ["Combined teams on larger programs", "Joint offerings", "Shared research and perspectives", "Education and certification programs"],
  },
  {
    id: "public-sector",
    name: "Public sector partnerships",
    summary: "Teams built around government programs, with Cyfendry leading or contributing.",
    detail:
      "Government programs often call for a team. We collaborate with other companies on public-sector requirements, leading where the work fits our services and contributing specialist expertise to teams led by others. Roles are agreed in writing before anyone starts on a proposal.",
    examples: ["Teaming agreements", "Subcontracts", "Joint pursuit of requirements"],
    link: { label: "Teaming & subcontracting", href: "/government/teaming" },
  },
];

/** How Cyfendry approaches any partnership. */
export const partnershipPrinciples = [
  { title: "Complementary, not overlapping", detail: "The best partnerships add expertise a client would otherwise go without." },
  { title: "Clear from the start", detail: "Roles, responsibilities and who leads what are agreed before work begins." },
  { title: "The client's outcome comes first", detail: "Every partnership answers to what the client is trying to achieve." },
];
