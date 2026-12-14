import Image from "next/image";
import Link from "next/link";
import { socialProfiles } from "@/lib/company";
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

function SocialIcon({ label }: { label: string }) {
  const l = label.toLowerCase();
  if (l.includes("linkedin")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.83v1.5h.05c.53-1 1.84-1.75 3.62-1.75 3.87 0 4.5 2.4 4.5 5.53v5.72h-4v-5.07c0-1.21-.02-2.77-1.69-2.77-1.69 0-1.95 1.32-1.95 2.68v5.16h-4v-11Z" />
      </svg>
    );
  }
  if (l.includes("instagram")) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-none stroke-current" strokeWidth={1.8}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.25" cy="6.75" r="0.6" className="fill-current" />
      </svg>
    );
  }
  return <span className="text-xs font-semibold">{label.slice(0, 2)}</span>;
}

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="no-print bg-carbon text-graphite-300">
      <div className="container-site pb-10 pt-16 md:pt-20">
        <div className="flex flex-col gap-10 border-b border-white/10 pb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Link href="/" aria-label="Cyfendry home" className="inline-block">
              <Image src="/brand/cyfendry-logo-light.png" alt="Cyfendry" width={425} height={240} className="h-10 w-auto" />
            </Link>
            <p className="mt-8 max-w-xl font-display text-3xl font-semibold leading-[1.1] tracking-tight text-white md:text-4xl">
              Progress without compromise.
            </p>
          </div>
          <Link href="/contact" className="link-arrow-dark self-start text-base lg:self-auto">
            Connect with us
          </Link>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-12 py-14 md:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="mb-5 font-sans text-sm font-semibold text-white">{col.title}</h2>
              <ul className="space-y-3 text-sm leading-snug">
                {col.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href} className="transition-colors hover:text-white hover:underline underline-offset-4">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="flex flex-col gap-8 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          {socialProfiles.length > 0 && (
            <ul className="flex gap-3" aria-label="Cyfendry on social media">
              {socialProfiles.map((p) => (
                <li key={p.href}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label={`Cyfendry on ${p.label} (opens in a new tab)`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-teal-400 hover:bg-teal-400 hover:text-carbon"
                  >
                    <SocialIcon label={p.label} />
                  </a>
                </li>
              ))}
            </ul>
          )}
          <div className="flex flex-col gap-4 text-xs text-graphite-400 md:flex-row md:items-center md:gap-8">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              <li><Link href="/privacy-policy" className="transition-colors hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/accessibility" className="transition-colors hover:text-white">Accessibility Statement</Link></li>
            </ul>
            <p>© {year} Cyfendry. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
