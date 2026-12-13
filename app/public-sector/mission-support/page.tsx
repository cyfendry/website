import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, CheckList, CtaBand, PageHero } from "@/components/ui";
import { publishedServices } from "@/lib/capabilities";
import { naicsCodes } from "@/lib/company";
import { missionSupport as m } from "@/lib/public-sector";

export const metadata: Metadata = {
  title: "Mission Support",
  description: `${m.summary} Program management, process improvement, documentation and contract-specific training for government programs.`,
  alternates: { canonical: "/public-sector/mission-support" },
};

export default function MissionSupportPage() {
  const codes = naicsCodes.filter((n) => n.published && m.naics.includes(n.code));
  return (
    <>
      <PageHero title="Mission support" intro={m.summary} crumbs={[{ label: "Public Sector", href: "/public-sector" }, { label: "Mission Support" }]}>
        <Link href="/government-contracting/procurement-contact" className="btn bg-teal text-carbon hover:bg-teal-400">Procurement inquiry <Arrow /></Link>
        <Link href="/government-contracting/capability-statement" className="btn-outline-light">Capability Statement</Link>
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
          <h2 className="type-h2 font-semibold lg:col-span-4">What we deliver</h2>
          <ol className="lg:col-span-7 lg:col-start-6">
            {publishedServices(m).map((s, i) => (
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
      <section className="border-t border-carbon/10 py-20">
        <div className="container-site grid gap-12 md:grid-cols-3">
          <div>
            <h2 className="subhead mb-4">Frameworks and guidance</h2>
            <CheckList items={m.frameworks} />
          </div>
          <div>
            <h2 className="subhead mb-4">Typical deliverables</h2>
            <CheckList items={m.deliverables} />
          </div>
          <div>
            <h2 className="subhead mb-4">Related NAICS codes</h2>
            <ul className="space-y-3">
              {codes.map((n) => (
                <li key={n.code} className="text-[15px]">
                  <span className="font-mono text-carbon">{n.code}</span> <span className="text-graphite-600">— {n.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <CtaBand title="Have a requirement or sources-sought notice?" body="Contracting officers, program managers and prime contractors can reach our team directly." primary={{ label: "Procurement contact", href: "/government-contracting/procurement-contact" }} />
    </>
  );
}
