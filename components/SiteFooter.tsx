import Image from "next/image";
import Link from "next/link";
import { company, publishedIdentifiers, primaryNaics } from "@/lib/company";
import { publishedCapabilities } from "@/lib/capabilities";

const columns = [
  {
    title: "Capabilities",
    links: publishedCapabilities().map((c) => ({ label: c.short, href: `/capabilities/${c.slug}` })),
  },
  {
    title: "Contracting",
    links: [
      { label: "Contracting Overview", href: "/government-contracting" },
      { label: "Company Identifiers", href: "/government-contracting/company-identifiers" },
      { label: "NAICS Codes", href: "/government-contracting/naics-codes" },
      { label: "Capability Statement", href: "/government-contracting/capability-statement" },
      { label: "Partner With Us", href: "/partner-with-us" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Leadership", href: "/about/leadership" },
      { label: "Insights", href: "/insights" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function SiteFooter() {
  const ids = publishedIdentifiers();
  const naics = primaryNaics();
  return (
    <footer className="no-print border-t border-white/10 bg-navy text-slate-300">
      <div className="container-site grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Image src="/brand/cyfendry-logo-light.png" alt="Cyfendry" width={425} height={240} className="h-11 w-auto" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-300">
            Cybersecurity, information technology, AI governance and mission support for government agencies and federal contracting partners.
          </p>
          <dl className="mt-6 space-y-1 text-xs text-slate-300">
            {ids.map((i) => (
              <div key={i.label} className="flex gap-2">
                <dt className="text-slate-400">{i.label.replace(" (UEI)", "")}:</dt>
                <dd className="font-mono tracking-wide">{i.value}</dd>
              </div>
            ))}
            {naics && (
              <div className="flex gap-2">
                <dt className="text-slate-400">Primary NAICS:</dt>
                <dd className="font-mono">{naics.code}</dd>
              </div>
            )}
          </dl>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-8">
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
        <div className="container-site flex flex-col gap-4 py-6 text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-base font-semibold tracking-tight text-white">
            Always <span className="text-teal-300">mission-ready.</span>
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a href={`mailto:${company.email}`} className="transition-colors hover:text-white">{company.email}</a>
            <a href={company.phoneHref} className="transition-colors hover:text-white">{company.phone}</a>
            <span>{company.headquarters}</span>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="transition-colors hover:text-white">Privacy Policy</Link>
            <Link href="/accessibility" className="transition-colors hover:text-white">Accessibility</Link>
            <span>© {new Date().getFullYear()} {company.legalName}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
