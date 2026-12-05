import Link from "next/link";
import type { ReactNode } from "react";
import { SITE_URL } from "@/lib/company";

export function Arrow({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
      <path d="M3 8h9M8.5 4.5L12 8l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, dark = true }: { items: Crumb[]; dark?: boolean }) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...items];
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${SITE_URL}${c.href}` } : {}),
    })),
  };
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ol className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs ${dark ? "text-slate-300" : "text-slate-600"}`}>
        {all.map((c, i) => (
          <li key={i} className="flex items-center gap-2">
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className={`transition-colors ${dark ? "hover:text-white" : "hover:text-navy"}`}>
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className={dark ? "text-white" : "text-navy"}>{c.label}</span>
            )}
            {i < all.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Interior page hero. The breadcrumb already says where you are, so there is
 * no eyebrow label above the title.
 */
export function PageHero({
  title,
  intro,
  crumbs,
  children,
}: {
  title: string;
  intro?: string;
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  return (
    <section className="bg-navy">
      <div className="container-site py-14 sm:py-16 lg:pb-20 lg:pt-16">
        <Breadcrumbs items={crumbs} />
        <h1 className="type-h1 max-w-[22ch] font-semibold text-white">{title}</h1>
        {intro && <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-slate-300">{intro}</p>}
        {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div>}
      </div>
    </section>
  );
}

export function SectionHeading({
  title,
  intro,
  dark = false,
  className = "",
}: {
  title: string;
  intro?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <h2 className={`type-h2 font-semibold ${dark ? "text-white" : ""}`}>{title}</h2>
      {intro && <p className={`mt-4 max-w-[60ch] text-lg leading-relaxed ${dark ? "text-slate-300" : "text-slate-600"}`}>{intro}</p>}
    </div>
  );
}

export function CtaBand({
  title = "Discuss a requirement with Cyfendry.",
  body = "Contracting officers, program managers and prime contractors can reach our team directly.",
  primary = { label: "Contact Us", href: "/contact" },
  secondary = { label: "Partner With Us", href: "/partner-with-us" },
}: {
  title?: string;
  body?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string } | null;
}) {
  return (
    <section className="bg-navy">
      <div className="container-site grid gap-8 py-16 lg:grid-cols-12 lg:items-center lg:py-20">
        <div className="lg:col-span-7">
          <h2 className="type-h2 font-semibold text-white">{title}</h2>
          <p className="mt-4 max-w-2xl text-slate-300">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
          <Link href={primary.href} className="btn-primary">
            {primary.label} <Arrow />
          </Link>
          {secondary && (
            <Link href={secondary.href} className="btn-outline-light">
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export function LinkCard({ href, title, body, meta }: { href: string; title: string; body: string; meta?: string }) {
  return (
    <Link href={href} className="group flex h-full flex-col border-t-2 border-navy pt-6 transition-colors hover:border-teal">
      {meta && <span className="eyebrow mb-3">{meta}</span>}
      <h3 className="text-xl font-semibold leading-snug transition-colors group-hover:text-teal">{title}</h3>
      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-slate-600">{body}</p>
      <span className="link-arrow mt-5">
        Learn more <Arrow />
      </span>
    </Link>
  );
}

export function CheckList({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((it) => (
        <li key={it} className={`flex gap-3 text-[15px] leading-relaxed ${dark ? "text-slate-300" : "text-slate"}`}>
          <span className={`mt-2 h-1.5 w-1.5 shrink-0 ${dark ? "bg-teal-300" : "bg-teal"}`} aria-hidden="true" />
          {it}
        </li>
      ))}
    </ul>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
