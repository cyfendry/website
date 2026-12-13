import { publishedCapabilities } from "./capabilities";

export type NavItem = { label: string; href: string; description?: string };
export type NavGroup = { label: string; href: string; intro: string; items: NavItem[] };
export type NavLink = { label: string; href: string };

export const navGroups: NavGroup[] = [
  {
    label: "What We Do",
    href: "/capabilities",
    intro: "Four capabilities at the intersection of technology, security and intelligence.",
    items: publishedCapabilities().map((c) => ({ label: c.name, href: `/capabilities/${c.slug}`, description: c.statement })),
  },
  {
    label: "Who We Serve",
    href: "/markets",
    intro: "One firm serving commercial organizations, government and the partners who support them.",
    items: [
      { label: "Commercial & Enterprise", href: "/markets/commercial-enterprise", description: "Security, governance and AI for growing companies and enterprises." },
      { label: "Public Sector", href: "/public-sector", description: "Federal, state and local contracting, identifiers and mission support." },
      { label: "Prime Contractors & Partners", href: "/markets/prime-contractors", description: "Teaming, subcontracting and strategic partnerships." },
    ],
  },
  {
    label: "About Us",
    href: "/about",
    intro: "Who we are, who leads the firm and how we build capability.",
    items: [
      { label: "Our Company", href: "/about", description: "Cyfendry Group LLC and how we work." },
      { label: "Leadership", href: "/about/leadership" },
      { label: "Cyfendry Academy", href: "/academy", description: "Workforce development and professional education." },
      { label: "Partnerships", href: "/partner-with-us" },
    ],
  },
];

/** Plain top-level links shown after the groups. */
export const utilityLinks: NavLink[] = [{ label: "Insights", href: "/insights" }];

/** Order of the desktop navigation: groups and links interleaved as the IA specifies. */
export const navOrder: string[] = ["What We Do", "Who We Serve", "Insights", "About Us"];
