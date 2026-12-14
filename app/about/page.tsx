import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, CtaBand, PageHero } from "@/components/ui";
import { company } from "@/lib/company";
import { serviceHref, services } from "@/lib/services";
import Photo from "@/components/Photo";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Cyfendry is a Dallas-based business and technology consulting company. We help organizations turn AI plans into working systems, with expertise in modernization, cybersecurity, governance and professional education.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Built to get things *moving*"
        intro="Cyfendry is a business and technology consulting company. We help organizations turn AI plans into working systems, and keep the rest of their technology moving with them."
        crumbs={[{ label: "About Us" }]}
      />
      <section className="py-16 lg:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 text-lg leading-relaxed text-graphite-600 lg:col-span-7">
            <p className="text-xl leading-relaxed text-carbon sm:text-2xl">
              Cyfendry started from a practical observation: most technology problems get expensive because the important decisions are made late. Security arrives after launch, AI policy arrives after the tools are in use, and training arrives after people have found their own workarounds.
            </p>
            <p>
              So we work early. We help leaders decide what matters most, then take on the delivery: the roadmap, the build, the controls and the training that make a change stick.
            </p>
            <p>
              We work with commercial organizations and with federal, state and local government, directly and alongside prime contractors and technology partners. We keep our scope deliberate and say plainly when a requirement falls outside it.
            </p>
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <dl className="divide-y divide-carbon/10 border-y border-carbon/10 text-[15px]">
              {[
                ["Headquarters", company.headquarters],
                ["What we are", "A business and technology consulting company"],
                ["Who we serve", "Commercial organizations and the public sector"],
              ].map(([k, v]) => (
                <div key={k} className="py-3.5">
                  <dt className="text-sm text-graphite-600">{k}</dt>
                  <dd className="mt-1 font-medium text-carbon">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 font-serif text-3xl italic leading-tight text-carbon">
              Intelligence with <span className="text-teal-700">initiative</span>
            </p>
          </aside>
        </div>
      </section>
      <Photo src="/images/team-working-session.jpg" alt="A team working together around a table" position="50% 45%" />
      <section className="bg-chalk py-16 lg:py-24">
        <div className="container-site">
          <h2 className="type-h2">What we <em className="hl">do</em></h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-5">
            {services.map((s) => (
              <Link key={s.slug} href={serviceHref(s)} className="group flex flex-col border-t-2 border-carbon pt-5 transition-colors hover:border-teal">
                <span className="text-sm font-semibold text-teal-700" aria-hidden="true">{s.index}</span>
                <h3 className="mt-3 text-lg font-medium leading-snug transition-colors group-hover:text-teal-700">{s.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-graphite-600">{s.line}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 lg:py-24">
        <div className="container-site grid gap-x-10 gap-y-2 md:grid-cols-3">
          {[
            ["/about/leadership", "Leadership", "Who leads Cyfendry and how leadership stays involved in client work."],
            ["/about/mission-vision-values", "Mission, Vision & Values", "What we are working toward and the standards we hold ourselves to."],
            ["/partner-with-us", "Partner With Us", "Teaming, subcontracting and strategic partnerships."],
          ].map(([href, t, d]) => (
            <Link key={href} href={href} className="group border-t-2 border-carbon py-6 transition-colors hover:border-teal">
              <h2 className="text-xl font-medium transition-colors group-hover:text-teal-700">{t}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-graphite-600">{d}</p>
              <span className="link-arrow mt-4">Read more <Arrow /></span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
