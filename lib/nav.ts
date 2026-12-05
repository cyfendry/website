import { publishedCapabilities } from "./capabilities";
import { markets } from "./markets";
import { partnerPaths } from "./partners";
import { publishedDesignations } from "./company";

export type NavItem = { label: string; href: string; description?: string };
export type NavGroup = { label: string; href: string; intro: string; items: NavItem[] };

export const navGroups: NavGroup[] = [
  {
    label: "Capabilities",
    href: "/capabilities",
    intro: "Four capability areas supporting government missions.",
    items: [
      { label: "Capabilities Overview", href: "/capabilities" },
      ...publishedCapabilities().map((c) => ({ label: c.short, href: `/capabilities/${c.slug}`, description: c.summary })),
    ],
  },
  {
    label: "Markets",
    href: "/markets",
    intro: "Who we support and how.",
    items: [{ label: "Markets Overview", href: "/markets" }, ...markets.map((m) => ({ label: m.name, href: `/markets/${m.slug}`, description: m.summary }))],
  },
  {
    label: "Government Contracting",
    href: "/government-contracting",
    intro: "Identifiers, NAICS codes and procurement contacts.",
    items: [
      { label: "Contracting Overview", href: "/government-contracting" },
      { label: "Company Identifiers", href: "/government-contracting/company-identifiers" },
      { label: "NAICS Codes", href: "/government-contracting/naics-codes" },
      ...(publishedDesignations().length
        ? [{ label: "Socioeconomic Designations", href: "/government-contracting/socioeconomic-designations" }]
        : []),
      { label: "Capability Statement", href: "/government-contracting/capability-statement" },
      { label: "Procurement Contact", href: "/government-contracting/procurement-contact" },
    ],
  },
  {
    label: "About",
    href: "/about",
    intro: "Who we are and how we operate.",
    items: [
      { label: "Company Overview", href: "/about" },
      { label: "Leadership", href: "/about/leadership" },
      { label: "Mission, Vision & Values", href: "/about/mission-vision-values" },
      { label: "Operating Divisions", href: "/about/operating-divisions" },
    ],
  },
  {
    label: "Partner With Us",
    href: "/partner-with-us",
    intro: "Teaming, subcontracting and strategic partnerships.",
    items: [{ label: "Partnering Overview", href: "/partner-with-us" }, ...partnerPaths.map((p) => ({ label: p.name, href: `/partner-with-us/${p.slug}`, description: p.summary }))],
  },
];

export const utilityLinks: NavItem[] = [
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
];
