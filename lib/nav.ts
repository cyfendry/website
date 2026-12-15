import { services, serviceHref } from "./services";
import { industries, industryHref } from "./industries";

export type NavItem = { label: string; href: string; description?: string; image?: string };
export type NavGroup = { label: string; href: string; intro: string; overview: string; items: NavItem[] };
export type NavLink = { label: string; href: string };

/** Industries, plus Public Sector (procurement and teaming detail lives inside it). */
export const audiences: NavItem[] = [
  ...industries.map((i) => ({ label: i.name, href: industryHref(i), description: i.menuLine, image: i.image })),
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
    items: [
      ...services.map((s) => ({ label: s.name, href: serviceHref(s), description: serviceMenuLines[s.slug] })),
      { label: "Readiness Assessments", href: "/services/readiness-assessments", description: "Know where you stand before you invest." },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    intro: "AI, business and technology expertise, applied to your industry",
    overview: "Explore industries",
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
    ],
  },
];

/** Plain top-level links shown between and after the groups. */
export const utilityLinks: NavLink[] = [
  { label: "Partners", href: "/partners" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

/** Order of the primary navigation. */
export const navOrder: string[] = ["Services", "Industries", "Partners", "Insights", "About Us", "Careers", "Contact Us"];
