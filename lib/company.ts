/**
 * Cyfendry — single source of truth for company facts.
 *
 * Every public claim about identifiers, certifications, NAICS codes and
 * leadership is driven from this file. Anything that has not been validated
 * against source documentation stays `published: false` / `null` and the
 * corresponding public section is hidden automatically.
 *
 * See docs/VERIFICATION-CHECKLIST.md before changing any value here.
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://cyfendry.com").replace(/\/$/, "");

export const company = {
  brand: "Cyfendry",
  shortName: "Cyfendry",
  // Registered legal name. Shown only in government identifier fields so buyers can match SAM.gov.
  legalName: "Cyfendry Group LLC",
  tagline: "Intelligence with initiative",
  positioning: "AI, Business and Technology Consulting",
  // Used on the government capability statement.
  publicSectorPositioning: "Cybersecurity, Governance, AI & Mission Support",
  stateOfOrganization: "Texas",
  headquarters: "Dallas, Texas",
  email: "info@cyfendry.com",
  phone: "(945) 248-8808",
  phoneHref: "tel:+19452488808",
  /** Dedicated procurement inbox. Falls back to the general inbox when null. */
  procurementEmail: null as string | null,
};

export type Identifier = {
  label: string;
  value: string;
  /** Shown publicly only when true. */
  published: boolean;
  /** Where the value came from, for the internal checklist. */
  source: string;
  /** ISO date the value was last confirmed against SAM.gov. */
  lastVerified: string | null;
};

/**
 * UEI and CAGE were previously published by the owner on cyfendry.com.
 * They remain public; confirm them against SAM.gov and set lastVerified.
 */
export const identifiers: Identifier[] = [
  {
    label: "Unique Entity ID (UEI)",
    value: "HSM1K7XBW6M5",
    published: true,
    source: "Previously published on cyfendry.com by the company",
    lastVerified: null,
  },
  {
    label: "CAGE Code",
    value: "1MZS1",
    published: true,
    source: "Previously published on cyfendry.com by the company",
    lastVerified: null,
  },
];

/**
 * SAM.gov registration status is time-sensitive (annual renewal).
 * Only state "Active" once lastVerified is set.
 */
export const samRegistration = {
  status: "Active" as "Active" | "Inactive" | "Pending",
  lastVerified: null as string | null,
  expires: null as string | null,
};

export type Naics = {
  code: string;
  title: string;
  primary?: boolean;
  /** Which capability area(s) the code supports. */
  supports: string;
  published: boolean;
  note?: string;
};

/**
 * Codes marked published were listed on the previous company website.
 * 541519 is a candidate from the transformation brief and stays hidden until
 * it is confirmed as registered in SAM.gov.
 */
export const naicsCodes: Naics[] = [
  { code: "541512", title: "Computer Systems Design Services", primary: true, supports: "Cybersecurity, risk & compliance; IT modernization", published: true },
  { code: "541511", title: "Custom Computer Programming Services", supports: "Systems integration and technology implementation support", published: true },
  { code: "541519", title: "Other Computer Related Services", supports: "IT program support and IT service management", published: false, note: "Candidate code — confirm SAM.gov registration before publishing." },
  { code: "541611", title: "Administrative Management and General Management Consulting Services", supports: "Program management, process improvement, policy development", published: true },
  { code: "541690", title: "Other Scientific and Technical Consulting Services", supports: "AI & data governance, risk assessment, technical advisory", published: true },
  { code: "541990", title: "All Other Professional, Scientific, and Technical Services", supports: "Technical documentation and mission support", published: true },
  { code: "611430", title: "Professional and Management Development Training", supports: "Contract-specific training and workforce support", published: true },
  // Listed previously but not aligned to the current positioning. Kept for reference only.
  { code: "541513", title: "Computer Facilities Management Services", supports: "—", published: false, note: "Previously listed; not part of current capability focus." },
  { code: "541330", title: "Engineering Services", supports: "—", published: false, note: "Previously listed; no engineering capability is offered." },
  { code: "561311", title: "Employment Placement Agencies", supports: "—", published: false, note: "Previously listed; talent placement removed from positioning." },
  { code: "561320", title: "Temporary Help Services", supports: "—", published: false, note: "Previously listed; not part of current capability focus." },
];

export type Designation = {
  name: string;
  /** "sba-certified" | "self-represented" | "third-party" */
  kind: "sba-certified" | "self-represented" | "third-party";
  certifyingBody: string;
  published: boolean;
  evidence: string | null;
};

/**
 * Socioeconomic designations. The previous site referenced WOSB and
 * minority-owned status; neither is published until current documentation
 * (SBA certification letter / certifying-body certificate) is on file.
 */
export const designations: Designation[] = [
  { name: "Woman-Owned Small Business (WOSB)", kind: "sba-certified", certifyingBody: "U.S. Small Business Administration", published: false, evidence: null },
  { name: "Minority Business Enterprise (MBE)", kind: "third-party", certifyingBody: "e.g. NMSDC affiliate or municipal program", published: false, evidence: null },
  { name: "Small business concern", kind: "self-represented", certifyingBody: "Self-represented in SAM.gov against NAICS size standards", published: false, evidence: null },
];

export type Leader = {
  slug: string;
  name: string;
  title: string;
  /** Portrait in /public/people; shown in black and white. */
  photo: string;
  bio: string[];
  /** Individual credentials — never presented as company certifications. */
  credentials: string[];
  linkedin?: string;
  published: boolean;
};

/**
 * Verified leadership profiles. Nothing is shown until published.
 * Individual experience is never presented as company past performance.
 */
export const leadership: Leader[] = [
  {
    slug: "mary-ajayi",
    name: "Mary Ajayi",
    title: "Founder & Chief Executive Officer",
    photo: "/people/mary-ajayi.jpg",
    bio: [
      "Mary Ajayi is the founder and Chief Executive Officer of Cyfendry, a technology and consulting company built on the belief that organizations should never have to choose between innovation and accountability.",
      "With more than 14 years of experience spanning cybersecurity, technology, governance and enterprise risk, Mary brings both technical expertise and business perspective to the challenges facing modern organizations. Her career spans financial services, healthcare, technology and manufacturing, where she has led complex initiatives at the intersection of business strategy, technology and regulation.",
      "Mary founded Cyfendry with a conviction that good consulting should leave organizations more capable than it found them. Her approach combines strategic thinking with practical execution, helping organizations navigate technological change, adopt emerging technologies and build the capabilities needed to compete in an increasingly digital world.",
      "Beyond her executive career, Mary is an educator who has trained more than a thousand professionals in cybersecurity and governance, contributing to the development of the next generation of technology leaders.",
      "She holds a Master of Engineering in Cybersecurity from George Washington University, a Bachelor of Science in Cybersecurity Management and Policy from the University of Maryland, and an Executive CISO education from Carnegie Mellon University.",
    ],
    credentials: [
      "Certified Information Security Manager (CISM)",
      "Certified Information Systems Auditor (CISA)",
      "Certified Data Privacy Solutions Engineer (CDPSE)",
      "AWS Certified Solutions Architect – Associate",
      "Master of Engineering (M.Eng), Cybersecurity",
      "Bachelor of Science (B.S.), Cybersecurity Management and Policy",
      "Executive Chief Information Security Officer (CISO) Program",
    ],
    linkedin: "https://www.linkedin.com/in/mytbalo",
    published: true,
  },
];

/**
 * Individual professional credentials held by members of the delivery team
 * (previously published). Presented strictly as individual credentials.
 */
export const teamCredentials = {
  published: true,
  // Verified: Mary Ajayi holds CISM, CISA and CDPSE. Add others only once confirmed.
  items: ["CISM", "CISA", "CDPSE"],
  note: "Professional credentials held by individual members of the Cyfendry team. They are personal credentials, not company certifications.",
};

/** Past performance. Leave empty until references are confirmed and releasable. */
export const pastPerformance: { customer: string; scope: string; period: string; published: boolean }[] = [];

export const capabilityStatement = {
  /** Set true only after every identifier and claim in it has been validated. */
  approved: false,
  lastReviewed: null as string | null,
};

export const publishedIdentifiers = () => identifiers.filter((i) => i.published);
export const publishedNaics = () => naicsCodes.filter((n) => n.published);
export const primaryNaics = () => naicsCodes.find((n) => n.primary && n.published) ?? null;
export const publishedDesignations = () => designations.filter((d) => d.published && d.evidence);
export const publishedLeaders = () => leadership.filter((l) => l.published);
export const getLeader = (slug: string) => publishedLeaders().find((l) => l.slug === slug);
export const procurementEmail = () => company.procurementEmail ?? company.email;

/**
 * Official social profiles. Handles are @cyfendry; confirm the URLs resolve before launch.
 * Add entries like { label: "LinkedIn", href: "https://www.linkedin.com/company/..." }.
 */
export const socialProfiles: { label: string; href: string }[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/cyfendry" },
  { label: "Instagram", href: "https://www.instagram.com/cyfendry" },
];
