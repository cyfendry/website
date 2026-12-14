import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, CheckList, PageHero } from "@/components/ui";
import InquiryForm from "@/components/InquiryForm";
import { partnershipPrinciples, partnershipTypes } from "@/lib/partners";

export const metadata: Metadata = {
  title: "Partnerships",
  description:
    "How Cyfendry collaborates with technology companies, specialist consultancies and public-sector teams whose expertise complements ours.",
  alternates: { canonical: "/about/partnerships" },
};

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        title="The best answers rarely come from one company"
        intro="Complex problems cross boundaries: between technology and the business, between strategy and delivery, between one specialism and the next. We collaborate with organizations whose expertise complements ours, so clients get the right combination rather than the nearest one."
        crumbs={[{ label: "About Us", href: "/about" }, { label: "Partnerships" }]}
      >
        <a href="#start" className="btn-lum">
          Start a conversation <Arrow />
        </a>
      </PageHero>

      <section className="py-20 lg:py-28">
        <div className="container-site">
          <h2 className="type-h2 max-w-[20ch]">Three ways we work together</h2>
          <div className="mt-14 divide-y divide-carbon/15 border-y border-carbon/15">
            {partnershipTypes.map((t, i) => (
              <article key={t.id} id={t.id} className="grid gap-6 py-10 lg:grid-cols-12 lg:gap-10 lg:py-12">
                <div className="lg:col-span-4">
                  <span className="text-sm font-semibold text-teal-700" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="type-h3 mt-3">{t.name}</h3>
                  <p className="mt-3 leading-relaxed text-graphite-600">{t.summary}</p>
                </div>
                <div className="lg:col-span-7 lg:col-start-6">
                  <p className="text-lg leading-relaxed text-carbon">{t.detail}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {t.examples.map((e) => (
                      <li key={e} className="border border-carbon/15 px-3 py-1.5 text-sm text-graphite-700">
                        {e}
                      </li>
                    ))}
                  </ul>
                  {t.link && (
                    <Link href={t.link.href} className="link-arrow mt-6">
                      {t.link.label} <Arrow />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="on-dark bg-carbon py-20 lg:py-24">
        <div className="container-site">
          <h2 className="type-h2 text-white">How we partner</h2>
          <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {partnershipPrinciples.map((p) => (
              <div key={p.title} className="border-t border-white/20 pt-6">
                <h3 className="text-xl font-medium text-white">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-graphite-300">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="start" className="scroll-mt-8 bg-chalk py-20 lg:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="type-h2">Start a conversation</h2>
            <p className="mt-4 leading-relaxed text-graphite-600">
              Tell us what you bring and what you think we could do together. Please keep proprietary details back until an NDA is in place.
            </p>
            <div className="mt-8">
              <CheckList items={["A clear answer on fit", "A mutual NDA before anything proprietary changes hands", "Roles agreed in writing"]} />
            </div>
          </div>
          <div className="bg-white p-6 sm:p-8 lg:col-span-7 lg:col-start-6">
            <InquiryForm type="partnership" title="Partnership inquiry" />
          </div>
        </div>
      </section>
    </>
  );
}
