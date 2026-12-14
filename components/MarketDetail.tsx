import Link from "next/link";
import { Arrow, CheckList, CtaBand, PageHero } from "@/components/ui";
import type { Market } from "@/lib/markets";
import { serviceHref, services } from "@/lib/services";

/** Shared body for audience pages under /who-we-serve and /public-sector. */
export default function MarketDetail({ m }: { m: Market }) {
  const isPrime = m.slug === "prime-contractors";
  const isCommercial = m.sector === "commercial";
  const linkFor = (name: string) => {
    if (name === "Mission Support") return "/public-sector/mission-support";
    const s = services.find((s) => s.name === name || s.short === name);
    return s ? serviceHref(s) : null;
  };
  const crumbs =
    m.sector === "public"
      ? [{ label: "Who We Serve", href: "/who-we-serve" }, { label: "Public Sector", href: "/public-sector" }, { label: m.name }]
      : [{ label: "Who We Serve", href: "/who-we-serve" }, { label: m.name }];
  const cta = isPrime
    ? { label: "Discuss a teaming opportunity", href: "/partner-with-us/teaming" }
    : isCommercial
      ? { label: "Talk to us", href: "/contact" }
      : { label: "Procurement inquiry", href: "/public-sector/procurement" };

  return (
    <>
      <PageHero title={m.name} intro={m.summary} crumbs={crumbs}>
        <Link href={cta.href} className="btn-lum">{cta.label} <Arrow /></Link>
      </PageHero>
      <section className="py-16 lg:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 text-lg leading-relaxed text-graphite-600 lg:col-span-7">
            {m.intro.map((p) => <p key={p}>{p}</p>)}
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="border-t-2 border-carbon pt-6">
              <h2 className="subhead mb-4">Requirements we account for</h2>
              <CheckList items={m.considerations} />
            </div>
          </aside>
        </div>
      </section>
      <section className="bg-chalk py-16 lg:py-24">
        <div className="container-site">
          <h2 className="type-h2">{isPrime ? <>What primes need from <em className="hl">partners</em></> : <>Common <em className="hl">priorities</em></>}</h2>
          <div className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {m.priorities.map((p) => (
              <div key={p.title} className="border-t border-carbon/20 pt-5">
                <h3 className="text-lg font-medium">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-graphite-600">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 lg:py-24">
        <div className="container-site">
          <h2 className="type-h2">How we <em className="hl">help</em></h2>
          <ul className="mt-10 divide-y divide-carbon/10 border-y border-carbon/10">
            {m.howWeHelp.map((h) => {
              const href = linkFor(h.capability);
              return (
                <li key={h.capability} className="grid gap-2 py-6 md:grid-cols-12">
                  <h3 className="text-lg font-medium md:col-span-4">
                    {href ? <Link href={href} className="transition-colors hover:text-teal-700">{h.capability}</Link> : h.capability}
                  </h3>
                  <p className="leading-relaxed text-graphite-600 md:col-span-8">{h.detail}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
