import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, CheckList, CtaBand, PageHero } from "@/components/ui";
import { getCapability, publishedCapabilities, publishedServices } from "@/lib/capabilities";
import { naicsCodes } from "@/lib/company";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publishedCapabilities().map((c) => ({ slug: c.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCapability((await params).slug);
  if (!c) return {};
  return { title: c.name, description: c.summary, alternates: { canonical: `/capabilities/${c.slug}` } };
}

export default async function CapabilityPage({ params }: Props) {
  const c = getCapability((await params).slug);
  if (!c) notFound();
  const others = publishedCapabilities().filter((o) => o.slug !== c.slug);
  const codes = naicsCodes.filter((n) => n.published && c.naics.includes(n.code));

  return (
    <>
      <PageHero title={c.name} intro={c.summary} crumbs={[{ label: "What We Do", href: "/capabilities" }, { label: c.name }]}>
        <Link href="/contact" className="btn bg-teal text-carbon hover:bg-teal-400">Connect with us <Arrow /></Link>
      </PageHero>

      <section className="bg-chalk py-20 lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <p className="type-h2 font-display font-semibold text-carbon lg:col-span-5">{c.statement}</p>
          <div className="space-y-5 text-lg leading-relaxed text-graphite-600 lg:col-span-6 lg:col-start-7">
            {c.intro.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
        <div className="container-site mt-16">
          <div className="grid gap-px bg-carbon/15 md:grid-cols-2">
          <div className="bg-chalk py-6 md:pr-10">
            <h2 className="font-display text-xl font-semibold">For commercial organizations</h2>
            <p className="mt-3 leading-relaxed text-graphite-600">{c.commercial}</p>
            <Link href="/markets/commercial-enterprise" className="link-arrow mt-4">Commercial &amp; Enterprise <Arrow /></Link>
          </div>
          <div className="bg-chalk py-6 md:pl-10">
            <h2 className="font-display text-xl font-semibold">For the public sector</h2>
            <p className="mt-3 leading-relaxed text-graphite-600">{c.publicSector}</p>
            <Link href="/public-sector" className="link-arrow mt-4">Public Sector <Arrow /></Link>
          </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="type-h2 font-semibold lg:sticky lg:top-28">What we deliver</h2>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {publishedServices(c).map((s, i) => (
              <li key={s.name} className="grid gap-2 border-t border-carbon/15 py-7 sm:grid-cols-12 sm:gap-6">
                <span className="font-mono text-sm text-graphite-500 sm:col-span-1" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <div className="sm:col-span-11">
                  <h3 className="text-xl font-semibold leading-snug">{s.name}</h3>
                  <p className="mt-2 leading-relaxed text-graphite-600">{s.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-carbon py-20 lg:py-28">
        <div className="container-site">
          <h2 className="type-h2 font-semibold text-white">How we work</h2>
          <ol className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {c.approach.map((a, i) => (
              <li key={a.title} className="border-t border-white/15 pt-6">
                <span className="font-mono text-sm text-teal-400" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl font-semibold text-white">{a.title}</h3>
                <p className="mt-3 leading-relaxed text-graphite-300">{a.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="container-site grid gap-12 md:grid-cols-3">
          <div>
            <h2 className="subhead mb-4">Frameworks and standards</h2>
            <CheckList items={c.frameworks} />
          </div>
          <div>
            <h2 className="subhead mb-4">Typical deliverables</h2>
            <CheckList items={c.deliverables} />
          </div>
          <div>
            <h2 className="subhead mb-4">What we work toward</h2>
            <CheckList items={c.outcomes} />
            {codes.length > 0 && (
              <p className="mt-8 text-sm leading-relaxed text-graphite-600">
                Public-sector buyers: related NAICS{" "}
                {codes.map((n, i) => (
                  <span key={n.code}>
                    <span className="font-mono text-carbon">{n.code}</span>
                    {i < codes.length - 1 ? ", " : ". "}
                  </span>
                ))}
                <Link href="/government-contracting/naics-codes" className="font-semibold text-teal-700 underline underline-offset-2">All NAICS codes</Link>
              </p>
            )}
          </div>
        </div>
        {c.note && (
          <div className="container-site">
            <p className="mt-14 border-t border-carbon/15 pt-6 text-sm text-graphite-600">{c.note}</p>
          </div>
        )}
      </section>

      <section className="border-t border-carbon/10 py-14">
        <div className="container-site">
          <h2 className="subhead mb-6">More of what we do</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/capabilities/${o.slug}`} className="group flex items-center justify-between border-t border-carbon/20 pt-4">
                <span className="font-semibold text-carbon transition-colors group-hover:text-teal-700">{o.name}</span>
                <Arrow className="arrow-nudge h-4 w-4 text-carbon transition-colors group-hover:text-teal-700" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
