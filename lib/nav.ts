import { services, serviceHref } from "./services";

export type NavItem = { label: string; href: string; description?: string };
export type NavGroup = { label: string; href: string; intro: string; items: NavItem[] };
export type NavLink = { label: string; href: string };

/** Audiences. Government markets sit inside Public Sector. */
export const audiences: NavItem[] = [
  { label: "Commercial & Enterprise", href: "/who-we-serve/commercial-enterprise", description: "Companies putting AI and modern technology to work while customers and regulators ask harder questions." },
  { label: "Public Sector", href: "/public-sector", description: "Federal, state and local agencies, with procurement and teaming information in one place." },
  { label: "Prime Contractors & Partners", href: "/who-we-serve/prime-contractors", description: "Teaming, subcontracting and technology partnerships." },
];

export const navGroups: NavGroup[] = [
  {
    label: "Services",
    href: "/services",
    intro: "Consulting, delivery and training across AI, technology, security and governance.",
    items: services.map((s) => ({ label: s.name, href: serviceHref(s), description: s.line })),
  },
  {
    label: "Who We Serve",
    href: "/who-we-serve",
    intro: "Commercial organizations, public-sector agencies and the partners who work with them.",
    items: audiences,
  },
  {
    label: "About Us",
    href: "/about",
    intro: "Who we are, who leads the company and how we work.",
    items: [
      { label: "Our Company", href: "/about", description: "What Cyfendry does and why." },
      { label: "Leadership", href: "/about/leadership", description: "The people who lead the company." },
      { label: "Mission & Values", href: "/about/mission-vision-values", description: "What we work toward and how we behave on the way." },
      { label: "Partner With Us", href: "/partner-with-us", description: "Teaming, subcontracting and strategic partnerships." },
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
export const navOrder: string[] = ["Services", "Who We Serve", "Insights", "About Us", "Careers", "Contact Us"];
