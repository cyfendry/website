import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, CheckList, CtaBand, PageHero, Rich } from "@/components/ui";
import { getService, publishedOffers, serviceHref, services } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return { title: s.name, description: s.summary, alternates: { canonical: serviceHref(s) } };
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const others = services.filter((o) => o.slug !== s.slug);
  const lists = [
    s.standards.length ? { title: "Standards we work with", items: s.standards } : null,
    { title: "Typical deliverables", items: s.deliverables },
  ].filter(Boolean) as { title: string; items: string[] }[];

  return (
    <>
      <PageHero title={s.headline} intro={s.summary} crumbs={[{ label: "Services", href: "/services" }, { label: s.name }]}>
        <Link href="/contact" className="btn-lum">Talk to us <Arrow /></Link>
      </PageHero>

      <section className="bg-chalk py-20 lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">{s.index} · {s.name}</p>
            <p className="type-h3 mt-5 max-w-[22ch]">{s.line}</p>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-graphite-600 lg:col-span-6 lg:col-start-7">
            {s.intro.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="type-h2 lg:sticky lg:top-28">What we <em className="hl">offer</em></h2>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {publishedOffers(s).map((o, i) => (
              <li key={o.name} className="grid gap-2 border-t border-carbon/15 py-7 sm:grid-cols-12 sm:gap-6">
                <span className="text-sm font-semibold text-teal-700 sm:col-span-1" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <div className="sm:col-span-11">
                  <h3 className="text-xl font-medium leading-snug">{o.name}</h3>
                  <p className="mt-2 leading-relaxed text-graphite-600">{o.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-carbon/10 py-16 lg:py-20">
        <div className="container-site grid divide-y divide-carbon/15 md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="py-6 md:pr-10">
            <h2 className="text-xl font-medium">For commercial organizations</h2>
            <p className="mt-3 leading-relaxed text-graphite-600">{s.forCommercial}</p>
            <Link href="/who-we-serve/commercial-enterprise" className="link-arrow mt-4">Commercial &amp; Enterprise <Arrow /></Link>
          </div>
          <div className="py-6 md:pl-10">
            <h2 className="text-xl font-medium">For the public sector</h2>
            <p className="mt-3 leading-relaxed text-graphite-600">{s.forPublic}</p>
            <Link href="/public-sector" className="link-arrow mt-4">Public Sector <Arrow /></Link>
          </div>
        </div>
      </section>

      <section className="on-dark bg-carbon py-20 lg:py-28">
        <div className="container-site">
          <h2 className="type-h2 text-white">How we <em className="hl">work</em></h2>
          <ol className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {s.approach.map((a, i) => (
              <li key={a.title} className="border-t border-white/20 pt-6">
                <span className="text-sm font-semibold text-teal-400" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl font-medium text-white">{a.title}</h3>
                <p className="mt-3 leading-relaxed text-graphite-300">{a.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className={`container-site grid gap-12 ${lists.length > 1 ? "md:grid-cols-2" : ""}`}>
          {lists.map((l) => (
            <div key={l.title}>
              <h2 className="subhead mb-4">{l.title}</h2>
              <CheckList items={l.items} />
            </div>
          ))}
        </div>
        {s.note && (
          <div className="container-site">
            <p className="mt-14 border-t border-carbon/15 pt-6 text-sm text-graphite-600">{s.note}</p>
          </div>
        )}
      </section>

      <section className="border-t border-carbon/10 py-14">
        <div className="container-site">
          <h2 className="subhead mb-6">More services</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <Link key={o.slug} href={serviceHref(o)} className="group flex items-start justify-between gap-4 border-t-2 border-carbon pt-4 transition-colors hover:border-teal">
                <span className="font-medium text-carbon transition-colors group-hover:text-teal-700">{o.name}</span>
                <Arrow className="arrow-nudge mt-1 h-4 w-4 shrink-0 text-carbon transition-colors group-hover:text-teal-700" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
