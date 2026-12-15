/**
 * Partners. These describe the kinds of partnership Cyfendry pursues and how they
 * work, not existing relationships. Name or show a partner (or its logo) only once
 * an agreement is in place and both sides approve.
 */
export type PartnerTrack = {
  id: string;
  name: string;
  short: string;
  headline: string;
  summary: string;
  who: string[];
  how: string[];
  link?: { label: string; href: string };
};

export const partnerTracks: PartnerTrack[] = [
  {
    id: "audit",
    name: "Audit partnerships",
    short: "Audit & assurance",
    headline: "We prepare. *Independent* auditors attest.",
    summary: "Readiness and attestation are different jobs, and keeping them separate protects everyone. We get organizations ready for audits and certifications; independent audit and assessment firms do the attesting.",
    who: ["CPA firms performing SOC examinations", "ISO/IEC 27001 and ISO/IEC 42001 certification bodies", "CMMC third-party assessment organizations", "Internal audit and assurance teams"],
    how: ["We handle readiness, remediation and evidence so clients arrive prepared", "Auditors keep full independence over scope and opinion", "Referrals in both directions when a client needs the other half of the work"],
  },
  {
    id: "technology",
    name: "Technology & implementation partnerships",
    short: "Technology & implementation",
    headline: "The right tools, *implemented well*",
    summary: "We are vendor-neutral. We help clients choose, implement and govern the technology that fits their work, and we work with providers whose products our clients rely on.",
    who: ["AI and data platform providers", "Security and identity vendors", "GRC and compliance automation platforms", "Cloud and IT service providers"],
    how: ["Implementation and configuration around real processes", "Governance, security review and training for new tools", "Joint approaches where a product and our expertise solve a problem together"],
  },
  {
    id: "government",
    name: "Government teaming",
    short: "Government teaming",
    headline: "Stronger teams for *public missions*",
    summary: "For federal, state and local opportunities we team as prime or as a team member, based on what each requirement needs.",
    who: ["Prime contractors seeking AI, cybersecurity, governance or training expertise", "Small and specialty firms with complementary capabilities", "Organizations pursuing state and local technology programs"],
    how: ["Teaming agreements and subcontracts agreed opportunity by opportunity", "Clear division of scope and responsibilities", "Procurement inquiries handled through our Public Sector team page"],
    link: { label: "Teaming & subcontracting", href: "/public-sector/teaming" },
  },
  {
    id: "channel",
    name: "Cyfendry Partner Network",
    short: "Partner Network",
    headline: "Give your clients *more* to say yes to",
    summary: "Your clients are asking about AI, governance and compliance. Join the Cyfendry Partner Network to bring that expertise to them while you keep the relationship.",
    who: ["Managed service and managed security providers", "IT integrators and value-added resellers", "Accounting, legal and consulting firms", "Training and education providers"],
    how: ["Referral and co-delivery arrangements agreed together", "AI readiness, governance, compliance readiness and training your clients can buy", "Shared planning so the client experience feels like one team"],
  },
];
