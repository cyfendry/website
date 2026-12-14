import Image from "next/image";
import Link from "next/link";
import { company, socialProfiles } from "@/lib/company";
import { publishedCapabilities } from "@/lib/capabilities";

const columns = [
  {
    title: "What We Do",
    links: publishedCapabilities().map((c) => ({ label: c.name, href: `/capabilities/${c.slug}` })),
  },
  {
    title: "Who We Serve",
    links: [
      { label: "Commercial & Enterprise", href: "/markets/commercial-enterprise" },
      { label: "Public Sector", href: "/public-sector" },
      { label: "Prime Contractors & Partners", href: "/markets/prime-contractors" },
    ],
  },
  {
    title: "Public Sector",
    links: [
      { label: "Contracting Information", href: "/public-sector" },
      { label: "Mission Support", href: "/public-sector/mission-support" },
      { label: "Capability Statement", href: "/government-contracting/capability-statement" },
      { label: "Procurement Contact", href: "/government-contracting/procurement-contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Leadership", href: "/about/leadership" },
      { label: "Cyfendry Academy", href: "/academy" },
      { label: "Insights", href: "/insights" },
      { label: "Partnerships", href: "/partner-with-us" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="no-print border-t border-white/10 bg-carbon text-graphite-300">
      <div className="container-site grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Image src="/brand/cyfendry-logo-light.png" alt="Cyfendry" width={425} height={240} className="h-11 w-auto" />
          <p className="mt-6 max-w-xs font-display text-2xl font-semibold leading-tight tracking-tight text-white">
            Progress without compromise.
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-graphite-300">
            Technology, security and intelligence for commercial and public-sector organizations.
          </p>
          {socialProfiles.length > 0 && (
            <ul className="mt-6 flex gap-5 text-sm">
              {socialProfiles.map((p) => (
                <li key={p.href}>
                  <a href={p.href} rel="me noopener" target="_blank" className="transition-colors hover:text-white">{p.label}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 lg:col-span-8">
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="mb-4 font-sans text-sm font-semibold text-white">{col.title}</h2>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-4 py-6 text-xs text-graphite-400 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a href={`mailto:${company.email}`} className="transition-colors hover:text-white">{company.email}</a>
            <a href={company.phoneHref} className="transition-colors hover:text-white">{company.phone}</a>
            <span>{company.headquarters}</span>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="transition-colors hover:text-white">Privacy Policy</Link>
            <Link href="/accessibility" className="transition-colors hover:text-white">Accessibility</Link>
            <span>© {new Date().getFullYear()} Cyfendry. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
