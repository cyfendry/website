/**
 * Partnerships: areas of collaboration Cyfendry pursues.
 * These describe areas, not existing relationships. Name a partner only once an
 * agreement is in place and both sides approve.
 */
export type CollaborationArea = {
  id: string;
  name: string;
  summary: string;
  link?: { label: string; href: string };
};

export const collaborationAreas: CollaborationArea[] = [
  {
    id: "technology",
    name: "Technology partnerships",
    summary: "Bringing technology and specialist expertise together to help organizations get more from their investments.",
  },
  {
    id: "strategic",
    name: "Strategic collaborations",
    summary: "Exploring new ideas, complementary capabilities and opportunities to solve business challenges together.",
  },
  {
    id: "public-sector",
    name: "Public sector partnerships",
    summary: "Collaborating on technology, professional services and modernization initiatives that support public institutions.",
    link: { label: "Public sector contracting", href: "/public-sector#contracting" },
  },
];
