import { services, serviceHref } from "./services";

export type NavItem = { label: string; href: string; description?: string; image?: string };
export type NavGroup = { label: string; href: string; intro: string; overview: string; items: NavItem[] };
export type NavLink = { label: string; href: string };

/** Markets. Procurement and teaming detail lives inside Public Sector. */
export const audiences: NavItem[] = [
  { label: "Commercial", href: "/who-we-serve/commercial", description: "Growing companies and established enterprises.", image: "/images/city-aerial.jpg" },
  { label: "Public Sector", href: "/public-sector", description: "Federal, state and local government.", image: "/images/public-columns.jpg" },
];

/** Short menu lines for each service; the full positioning lines live in lib/services. */
const serviceMenuLines: Record<string, string> = {
  "ai-data": "AI that does real work, and the data behind it.",
  "technology-modernization": "Modern systems, cloud and delivery.",
  "cybersecurity-resilience": "Security that keeps pace with the business.",
  "governance-risk-compliance": "Governance your team can run.",
  "professional-education": "Training for people and teams.",
};

export const navGroups: NavGroup[] = [
  {
    label: "Services",
    href: "/services",
    intro: "Five integrated services, one connected team",
    overview: "Explore our services",
    items: services.map((s) => ({ label: s.name, href: serviceHref(s), description: serviceMenuLines[s.slug] })),
  },
  {
    label: "Who We Serve",
    href: "/who-we-serve",
    intro: "Expertise across business and government",
    overview: "Explore our markets",
    items: audiences,
  },
  {
    label: "About Us",
    href: "/about",
    intro: "Who we are and how we work",
    overview: "About Cyfendry",
    items: [
      { label: "Our Company", href: "/about", description: "What we do and why." },
      { label: "Leadership", href: "/about/leadership", description: "The people who lead Cyfendry." },
      { label: "Our Purpose", href: "/about/purpose", description: "What we work toward." },
      { label: "Partnerships", href: "/about/partnerships", description: "Collaboration across technology, business and education." },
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
