import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, CheckList, CtaBand, PageHero } from "@/components/ui";
import { missionSupport as m } from "@/lib/public-sector";

export const metadata: Metadata = {
  title: "Mission Support",
  description: m.summary,
  alternates: { canonical: "/government/mission-support" },
};

export default function MissionSupportPage() {
  return (
    <>
      <PageHero title="Mission support" intro={m.summary} crumbs={[{ label: "Who We Serve", href: "/who-we-serve" }, { label: "Government & Public Services", href: "/government" }, { label: "Mission Support" }]}>
        <Link href="/government/procurement" className="btn-lum">Contact our government team <Arrow /></Link>
      </PageHero>
      <section className="bg-chalk py-20 lg:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 text-lg leading-relaxed text-graphite-600 lg:col-span-7">
            {m.intro.map((p) => <p key={p}>{p}</p>)}
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <h2 className="subhead mb-4">What we work toward</h2>
            <CheckList items={m.outcomes} />
          </aside>
        </div>
      </section>
      <section className="py-20 lg:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <h2 className="type-h2 lg:col-span-4">What we deliver</h2>
          <ol className="lg:col-span-7 lg:col-start-6">
            {m.services.filter((s) => s.published !== false).map((s, i) => (
              <li key={s.name} className="grid gap-2 border-t border-carbon/15 py-7 sm:grid-cols-12 sm:gap-6">
                <span className="text-sm font-semibold text-teal-700 sm:col-span-1" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <div className="sm:col-span-11">
                  <h3 className="text-xl font-medium leading-snug">{s.name}</h3>
                  <p className="mt-2 leading-relaxed text-graphite-600">{s.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="border-t border-carbon/10 py-20">
        <div className="container-site grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="subhead mb-4">Frameworks and guidance</h2>
            <CheckList items={m.frameworks} />
          </div>
          <div>
            <h2 className="subhead mb-4">Typical deliverables</h2>
            <CheckList items={m.deliverables} />
          </div>
        </div>
      </section>
      <CtaBand title="Have a requirement?" body="Send a notice, an RFI or an early idea, and the right person on our government team will review it." primary={{ label: "Send a procurement inquiry", href: "/government/procurement" }} />
    </>
  );
}
