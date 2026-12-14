import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, CtaBand, PageHero, Rich } from "@/components/ui";
import { flagship, publishedOffers, serviceHref, services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Cyfendry's services: Artificial Intelligence & Data; Technology Consulting & Modernization; Cybersecurity & Resilience; Governance, Risk & Compliance; and Professional Education & Workforce Development.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const rest = services.slice(1);
  return (
    <>
      <PageHero
        title="What we *do*"
        intro="Consulting, delivery and training for organizations that want their technology to do more of the work. AI comes first, and the rest of the stack comes with it."
        crumbs={[{ label: "Services" }]}
      />

      {/* Flagship: AI & Data */}
      <section className="on-dark relative isolate overflow-hidden bg-carbon py-20 lg:py-28">
        <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(83,213,195,0.18),transparent_65%)]" aria-hidden="true" />
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow">{flagship.index} · {flagship.name}</p>
            <h2 className="type-display mt-5 max-w-[14ch] text-white"><Rich text={flagship.headline} /></h2>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-graphite-300">{flagship.summary}</p>
            <Link href={serviceHref(flagship)} className="btn-lum mt-9">
              Explore {flagship.short} <Arrow />
            </Link>
          </div>
          <ul className="self-end lg:col-span-5 lg:col-start-8">
            {publishedOffers(flagship).map((o) => (
              <li key={o.name} className="flex gap-4 border-t border-white/15 py-4 text-[15px] text-white">
                <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" aria-hidden="true" />
                {o.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-chalk py-20 lg:py-28">
        <div className="container-site">
          <h2 className="type-h2 max-w-[18ch]">The rest of the <em className="hl">stack</em></h2>
          <div className="mt-14 grid gap-px bg-carbon/15 md:grid-cols-2">
            {rest.map((s) => (
              <article key={s.slug} className="flex flex-col bg-chalk py-10 md:odd:pr-10 md:even:pl-10">
                <p className="text-sm font-semibold text-teal-700">{s.index} · {s.name}</p>
                <h3 className="type-h3 mt-4 max-w-[20ch]"><Rich text={s.headline} /></h3>
                <p className="mt-4 flex-1 leading-relaxed text-graphite-600">{s.line}</p>
                <Link href={serviceHref(s)} className="link-arrow mt-6">
                  Explore {s.short} <Arrow />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:items-center">
          <p className="type-h3 max-w-[30ch] lg:col-span-7">Buying for a government agency? Procurement, teaming and mission support information lives in one place.</p>
          <div className="lg:col-span-4 lg:col-start-9">
            <Link href="/public-sector" className="link-arrow">Public Sector <Arrow /></Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
