import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { publishedCapabilities, publishedServices } from "@/lib/capabilities";

export const metadata: Metadata = {
  title: "What We Do",
  description: "Cyfendry's four capabilities: Cybersecurity & Assurance; Governance, Risk & Compliance; Artificial Intelligence & Data; and Technology & Modernization, for commercial and public-sector organizations.",
  alternates: { canonical: "/capabilities" },
};

export default function CapabilitiesPage() {
  const caps = publishedCapabilities();
  return (
    <>
      <PageHero
        title="What we do"
        intro="Four capabilities at the intersection of technology, security and intelligence, delivered by one team for commercial and public-sector organizations."
        crumbs={[{ label: "What We Do" }]}
      />
      <div className="relative aspect-[4/3] overflow-hidden bg-carbon sm:aspect-[16/9] lg:aspect-[21/9]">
        {/* Original brand graphic: four capability strands converging into one. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/convergence.svg" alt="" className="absolute inset-0 h-full w-full object-cover" />
      </div>
      <section className="py-20">
        <div className="container-site space-y-20">
          {caps.map((c) => (
            <article key={c.slug} id={c.slug} className="grid gap-10 border-t border-carbon/15 pt-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-sm text-graphite-500">{c.index}</p>
                <h2 className="type-h2 mt-3 font-semibold">{c.name}</h2>
                <p className="mt-3 font-display text-xl font-semibold text-teal-700">{c.statement}</p>
                <p className="mt-4 text-lg leading-relaxed text-graphite-600">{c.summary}</p>
                <Link href={`/capabilities/${c.slug}`} className="btn-outline mt-7">
                  Explore {c.short} <Arrow />
                </Link>
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <h3 className="subhead mb-4">What we deliver</h3>
                <ul className="grid gap-x-8 sm:grid-cols-2">
                  {publishedServices(c).map((s) => (
                    <li key={s.name} className="border-b border-carbon/10 py-3 text-[15px] text-carbon">{s.name}</li>
                  ))}
                </ul>
                <p className="mt-5 text-sm text-graphite-500">Reference frameworks: {c.frameworks.slice(0, 4).join(", ")}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="border-t border-carbon/10 py-16">
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:items-center">
          <SectionHeading className="lg:col-span-7" title="We publish what we deliver." intro="These descriptions reflect the work Cyfendry is prepared to perform. If a requirement falls outside them, we will tell you directly." />
          <div className="lg:col-span-4 lg:col-start-9">
            <Link href="/public-sector" className="link-arrow">Public Sector contracting information <Arrow /></Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
