import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, CheckList, CtaBand, PageHero } from "@/components/ui";
import { getCapability, publishedCapabilities } from "@/lib/capabilities";
import { naicsCodes } from "@/lib/company";
import { markets } from "@/lib/markets";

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
      <PageHero eyebrow={`Capability ${c.index}`} title={c.name} intro={c.summary} crumbs={[{ label: "Capabilities", href: "/capabilities" }, { label: c.short }]}>
        <Link href="/contact" className="btn-primary">Discuss a requirement <Arrow /></Link>
        <Link href="/government-contracting/capability-statement" className="btn-outline-light">Capability Statement</Link>
      </PageHero>

      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="prose-site text-lg lg:col-span-7">
            {c.intro.map((p) => <p key={p} className="!text-lg">{p}</p>)}
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="border-l-2 border-teal bg-mist p-6">
              <h2 className="eyebrow mb-4">Outcomes we work toward</h2>
              <CheckList items={c.outcomes} />
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-slate-200 py-16 lg:py-20">
        <div className="container-site">
          <h2 className="text-3xl font-semibold">Areas of support</h2>
          <dl className="mt-10 grid gap-x-12 md:grid-cols-2">
            {c.services.filter((s) => s.published !== false).map((s) => (
              <div key={s.name} className="border-t border-slate-200 py-6">
                <dt className="text-lg font-semibold text-navy">{s.name}</dt>
                <dd className="mt-2 leading-relaxed text-slate-600">{s.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-16 lg:py-20">
        <div className="texture-grid absolute inset-0" aria-hidden="true" />
        <div className="container-site relative">
          <p className="eyebrow-dark mb-3">Approach</p>
          <h2 className="text-3xl font-semibold text-white">How we deliver</h2>
          <ol className="mt-10 grid gap-px bg-white/10 md:grid-cols-3">
            {c.approach.map((a, i) => (
              <li key={a.title} className="bg-navy p-7">
                <span className="font-mono text-xs text-teal-300">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold text-white">{a.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-300">{a.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 md:grid-cols-3">
          <div>
            <h2 className="eyebrow mb-4">Frameworks &amp; standards</h2>
            <CheckList items={c.frameworks} />
          </div>
          <div>
            <h2 className="eyebrow mb-4">Typical deliverables</h2>
            <CheckList items={c.deliverables} />
          </div>
          <div>
            <h2 className="eyebrow mb-4">Related NAICS codes</h2>
            <ul className="space-y-3">
              {codes.map((n) => (
                <li key={n.code} className="text-[15px]">
                  <span className="font-mono text-navy">{n.code}</span> <span className="text-slate-600">— {n.title}</span>
                </li>
              ))}
            </ul>
            <h2 className="eyebrow mb-4 mt-8">Markets</h2>
            <ul className="space-y-2 text-[15px]">
              {markets.map((m) => (
                <li key={m.slug}><Link href={`/markets/${m.slug}`} className="text-navy hover:text-teal">{m.name}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-mist py-14">
        <div className="container-site">
          <h2 className="eyebrow mb-6">Other capability areas</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/capabilities/${o.slug}`} className="group flex items-center justify-between border-t border-navy/20 pt-4">
                <span className="font-semibold text-navy group-hover:text-teal">{o.name}</span>
                <Arrow className="h-4 w-4 text-navy group-hover:text-teal" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
