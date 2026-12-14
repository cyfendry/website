import { practices } from "./practices";

export type NavItem = { label: string; href: string; description?: string };
export type NavGroup = { label: string; href: string; intro: string; items: NavItem[] };
export type NavLink = { label: string; href: string };

export const industries: NavItem[] = [
  { label: "Commercial & Enterprise", href: "/markets/commercial-enterprise", description: "Companies adopting AI and answering to customers, investors and regulators." },
  { label: "Public Sector", href: "/public-sector", description: "Federal, state and local agencies, with procurement and teaming information." },
  { label: "Prime Contractors & Partners", href: "/markets/prime-contractors", description: "Teaming, subcontracting and technology partnerships." },
];

export const navGroups: NavGroup[] = [
  {
    label: "Services",
    href: "/capabilities",
    intro: "Five practices, led by artificial intelligence.",
    items: practices.map((p) => ({ label: p.name, href: p.href, description: p.line })),
  },
  {
    label: "Industries",
    href: "/markets",
    intro: "Commercial organizations, public-sector agencies and the partners who work with them.",
    items: industries,
  },
  {
    label: "About Us",
    href: "/about",
    intro: "Who we are, who leads the firm and how we work.",
    items: [
      { label: "Our Company", href: "/about", description: "Cyfendry and how we work." },
      { label: "Leadership", href: "/about/leadership", description: "The people who lead the firm." },
      { label: "Partnerships", href: "/partner-with-us", description: "Working with Cyfendry as a partner." },
    ],
  },
];

/** Plain top-level links shown between and after the groups. */
export const utilityLinks: NavLink[] = [
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

/** Order of the primary navigation. */
export const navOrder: string[] = ["Services", "Industries", "Insights", "About Us", "Careers", "Contact Us"];
