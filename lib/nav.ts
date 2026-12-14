import { services, serviceHref } from "./services";

export type NavItem = { label: string; href: string; description?: string };
export type NavGroup = { label: string; href: string; intro: string; items: NavItem[] };
export type NavLink = { label: string; href: string };

/** Audiences. Procurement and teaming detail lives inside Government & Public Services. */
export const audiences: NavItem[] = [
  { label: "Businesses & Enterprises", href: "/who-we-serve/businesses-enterprises", description: "Growing companies and established enterprises putting AI and modern technology to work while customers, investors and regulators ask harder questions." },
  { label: "Government & Public Services", href: "/government", description: "Federal, state and local organizations modernizing, securing and governing technology in full public view." },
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
    intro: "Businesses, enterprises and the organizations that run public services.",
    items: audiences,
  },
  {
    label: "About Us",
    href: "/about",
    intro: "Who we are, who leads the company and who we work alongside.",
    items: [
      { label: "Our Company", href: "/about", description: "What Cyfendry does and why." },
      { label: "Leadership", href: "/about/leadership", description: "The people who lead the company." },
      { label: "Our Purpose", href: "/about/purpose", description: "What we work toward and how we behave on the way." },
      { label: "Partnerships", href: "/about/partnerships", description: "Collaboration with organizations whose expertise complements ours." },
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
