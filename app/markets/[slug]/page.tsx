import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, CheckList, CtaBand, PageHero } from "@/components/ui";
import { getMarket, markets } from "@/lib/markets";
import { publishedCapabilities } from "@/lib/capabilities";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return markets.map((m) => ({ slug: m.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = getMarket((await params).slug);
  if (!m) return {};
  return { title: m.name, description: `${m.summary} How Cyfendry supports ${m.name.toLowerCase()} requirements.`, alternates: { canonical: `/markets/${m.slug}` } };
}

export default async function MarketPage({ params }: Props) {
  const m = getMarket((await params).slug);
  if (!m) notFound();
  const capLink = (name: string) =>
    name === "Mission Support" ? "/public-sector/mission-support" : (() => { const c = publishedCapabilities().find((c) => c.name === name || c.short === name); return c ? `/capabilities/${c.slug}` : null; })();
  const isPrime = m.slug === "prime-contractors";
  const isCommercial = m.sector === "commercial";

  return (
    <>
      <PageHero title={m.name} intro={m.summary} crumbs={m.sector === "public" ? [{ label: "Public Sector", href: "/public-sector" }, { label: m.name }] : [{ label: "Who We Serve", href: "/markets" }, { label: m.name }]}>
        <Link href={isPrime ? "/partner-with-us/teaming" : isCommercial ? "/contact" : "/government-contracting/procurement-contact"} className="btn bg-teal text-carbon hover:bg-teal-400">
          {isPrime ? "Discuss a teaming opportunity" : isCommercial ? "Connect with us" : "Procurement inquiry"} <Arrow />
        </Link>
      </PageHero>
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="prose-site lg:col-span-7">
            {m.intro.map((p) => <p key={p} className="!text-lg">{p}</p>)}
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="border-t border-carbon/15 pt-6">
              <h2 className="subhead mb-4">Requirements we account for</h2>
              <CheckList items={m.considerations} />
            </div>
          </aside>
        </div>
      </section>
      <section className="border-t border-carbon/10 bg-chalk py-16 lg:py-20">
        <div className="container-site">
          <h2 className="type-h2 font-semibold">{isPrime ? "What primes need from partners" : "Common priorities"}</h2>
          <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {m.priorities.map((p) => (
              <div key={p.title} className="border-t border-carbon/20 pt-5">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-graphite-600">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 lg:py-20">
        <div className="container-site">
          <h2 className="type-h2 font-semibold">How Cyfendry supports {isPrime ? "prime contractors" : isCommercial ? "commercial organizations" : `${m.name.toLowerCase()} customers`}</h2>
          <ul className="mt-10 divide-y divide-carbon/10 border-y border-carbon/10">
            {m.howWeHelp.map((h) => {
              const cap = capLink(h.capability);
              return (
                <li key={h.capability} className="grid gap-2 py-6 md:grid-cols-12">
                  <h3 className="text-lg font-semibold md:col-span-4">
                    {cap ? <Link href={cap} className="transition-colors hover:text-teal-700">{h.capability}</Link> : h.capability}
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
