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
      <ol className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs ${dark ? "text-slate-300" : "text-slate-500"}`}>
        {all.map((c, i) => (
          <li key={i} className="flex items-center gap-2">
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className={dark ? "hover:text-white" : "hover:text-navy"}>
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

/** Compact interior hero. Navy with a fine grid texture. */
export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy">
      <div className="texture-grid absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-y-0 right-0 hidden w-1/3 border-l border-white/5 lg:block" aria-hidden="true" />
      <div className="container-site relative py-14 sm:py-16 lg:py-20">
        <Breadcrumbs items={crumbs} />
        {eyebrow && <p className="eyebrow-dark mb-4">{eyebrow}</p>}
        <h1 className="max-w-4xl text-[2.1rem] font-semibold leading-[1.08] text-white sm:text-5xl">{title}</h1>
        {intro && <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300">{intro}</p>}
        {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div>}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  dark = false,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && <p className={dark ? "eyebrow-dark mb-3" : "eyebrow mb-3"}>{eyebrow}</p>}
      <h2 className={`text-3xl font-semibold leading-tight sm:text-4xl ${dark ? "text-white" : ""}`}>{title}</h2>
      {intro && <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-slate-300" : "text-slate-600"}`}>{intro}</p>}
    </div>
  );
}

export function CtaBand({
  title = "Discuss a requirement with Cyfendry.",
  body = "Contracting officers, program managers and prime contractors can reach our team directly. We aim to respond to procurement inquiries within two business days.",
  primary = { label: "Contact Us", href: "/contact" },
  secondary = { label: "Partner With Us", href: "/partner-with-us" },
}: {
  title?: string;
  body?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string } | null;
}) {
  return (
    <section className="relative overflow-hidden bg-navy">
      <div className="texture-facet absolute inset-0" aria-hidden="true" />
      <div className="container-site relative grid gap-8 py-16 lg:grid-cols-12 lg:items-center lg:py-20">
        <div className="lg:col-span-7">
          <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">{title}</h2>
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
    <Link href={href} className="group flex h-full flex-col border-t-2 border-navy bg-white pt-6 transition-colors hover:border-teal">
      {meta && <span className="eyebrow mb-3">{meta}</span>}
      <h3 className="text-xl font-semibold leading-snug group-hover:text-teal">{title}</h3>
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
