import Link from "next/link";
import type { ReactNode } from "react";
import { SITE_URL } from "@/lib/company";
import MeshFallback from "@/components/mesh/MeshFallback";

/**
 * Headline text with signature emphasis: wrap one word or phrase in *asterisks*
 * to set it in the italic serif. Colour follows the surrounding ground
 * (teal ink on light, luminous teal inside `.on-dark`).
 */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/\*([^*]+)\*/g);
  return (
    <>
      {parts.map((p, i) => (i % 2 === 1 ? <em key={i} className="hl">{p}</em> : p))}
    </>
  );
}

/** Plain text version of a Rich string, for metadata and aria labels. */
export const plain = (text: string) => text.replace(/\*/g, "");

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
      <ol className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs ${dark ? "text-graphite-300" : "text-graphite-600"}`}>
        {all.map((c, i) => (
          <li key={i} className="flex items-center gap-2">
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className={`transition-colors ${dark ? "hover:text-white" : "hover:text-carbon"}`}>
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className={dark ? "text-white" : "text-carbon"}>{c.label}</span>
            )}
            {i < all.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Interior page hero, on the signature gradient with a quiet still of the mesh.
 * Titles accept *emphasis*.
 */
export function PageHero({
  title,
  intro,
  crumbs,
  children,
  visual,
}: {
  title: string;
  intro?: string;
  crumbs: Crumb[];
  children?: ReactNode;
  /** Optional image or graphic shown beside the words on large screens and below them on small ones. */
  visual?: ReactNode;
}) {
  if (visual) {
    return (
      <section className="on-dark relative isolate overflow-hidden bg-carbon">
        <div className="container-site pt-10 lg:pt-14">
          <Breadcrumbs items={crumbs} />
        </div>
        <div className="container-site grid gap-12 pb-16 pt-12 sm:pb-20 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pb-24 lg:pt-16">
          <div className="lg:col-span-7">
            <h1 className="type-display max-w-[14ch] text-white"><Rich text={title} /></h1>
            {intro && <p className="mt-7 max-w-[52ch] text-lg leading-relaxed text-graphite-300 sm:text-xl">{intro}</p>}
            {children && <div className="mt-9 flex flex-col gap-3 sm:flex-row">{children}</div>}
          </div>
          <div className="lg:col-span-5">{visual}</div>
        </div>
      </section>
    );
  }
  return (
    <section className="on-dark relative isolate overflow-hidden bg-carbon">
      <MeshFallback id="page-hero-mesh" className="pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-full opacity-40 sm:w-3/4" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(17,19,19,0.92)_25%,rgba(17,19,19,0.2)_80%)]" aria-hidden="true" />
      <div className="container-site pb-16 pt-10 sm:pb-20 lg:pb-28 lg:pt-14">
        <Breadcrumbs items={crumbs} />
        <h1 className="type-display mt-12 max-w-[16ch] text-white lg:mt-20"><Rich text={title} /></h1>
        {intro && <p className="mt-7 max-w-[56ch] text-lg leading-relaxed text-graphite-300 sm:text-xl">{intro}</p>}
        {children && <div className="mt-9 flex flex-col gap-3 sm:flex-row">{children}</div>}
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
    <div className={`max-w-3xl ${dark ? "on-dark" : ""} ${className}`}>
      <h2 className={`type-h2 ${dark ? "text-white" : ""}`}><Rich text={title} /></h2>
      {intro && <p className={`mt-5 max-w-[58ch] text-lg leading-relaxed ${dark ? "text-graphite-300" : "text-graphite-600"}`}>{intro}</p>}
    </div>
  );
}

export function CtaBand({
  title = "What's on your mind?",
  body = "A business challenge, a big idea or something you're still figuring out. We'd love to hear about it.",
  primary = { label: "Let's talk", href: "/contact" },
  secondary = null,
}: {
  title?: string;
  body?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string } | null;
}) {
  return (
    <section className="on-teal bg-teal">
      <div className="container-site grid gap-10 py-20 lg:grid-cols-12 lg:items-end lg:py-28">
        <div className="lg:col-span-8">
          <h2 className="type-display max-w-[16ch] text-carbon"><Rich text={title} /></h2>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-carbon">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
          <Link href={primary.href} className="btn-carbon">
            {primary.label} <Arrow />
          </Link>
          {secondary && (
            <Link href={secondary.href} className="btn-outline">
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
    <Link href={href} className="group flex h-full flex-col border-t-2 border-carbon pt-6 transition-colors hover:border-teal">
      {meta && <span className="eyebrow mb-3">{meta}</span>}
      <h3 className="text-xl font-medium leading-snug transition-colors group-hover:text-teal-700">{title}</h3>
      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-graphite-600">{body}</p>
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
        <li key={it} className={`flex gap-3 text-[15px] leading-relaxed ${dark ? "text-graphite-300" : "text-graphite"}`}>
          <span className={`mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full ${dark ? "bg-teal-400" : "bg-teal"}`} aria-hidden="true" />
          {it}
        </li>
      ))}
    </ul>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
