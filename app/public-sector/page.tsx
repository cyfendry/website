import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, CtaBand, PageHero } from "@/components/ui";
import { publishedCapabilities } from "@/lib/capabilities";
import { publicMarkets } from "@/lib/markets";
import { missionSupport } from "@/lib/public-sector";

export const metadata: Metadata = {
  title: "Public Sector & Government Contracting",
  description: "Cybersecurity, governance, AI and mission support for federal, state and local government, delivered directly and with prime contractors.",
  alternates: { canonical: "/public-sector" },
};

export default function PublicSectorPage() {
  return (
    <>
      <PageHero
        title="Public Sector"
        intro="Cybersecurity, governance, AI and mission support for federal, state and local agencies, delivered directly and as a teaming partner to prime contractors."
        crumbs={[{ label: "Public Sector" }]}
      >
        <Link href="/government-contracting/procurement-contact" className="btn-primary">Procurement inquiry <Arrow /></Link>
        <Link href="/partner-with-us/teaming" className="btn-outline-light">Teaming inquiry</Link>
      </PageHero>

      <section className="py-20 lg:py-28">
        <div className="container-site">
          <h2 className="type-h2 max-w-[22ch] font-semibold">What we do for government</h2>
          <ul className="mt-12 grid gap-x-12 md:grid-cols-2">
            {[...publishedCapabilities().map((c) => ({ href: `/capabilities/${c.slug}`, name: c.name, body: c.publicSector })), { href: "/public-sector/mission-support", name: missionSupport.name, body: missionSupport.summary }].map((c) => (
              <li key={c.href} className="border-t border-carbon/15">
                <Link href={c.href} className="group flex items-start justify-between gap-6 py-6">
                  <span>
                    <span className="block text-xl font-semibold text-carbon transition-colors group-hover:text-teal-700">{c.name}</span>
                    <span className="mt-2 block leading-relaxed text-graphite-600">{c.body}</span>
                  </span>
                  <Arrow className="arrow-nudge mt-2 h-4 w-4 shrink-0 text-carbon" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-carbon py-20 lg:py-24">
        <div className="container-site">
          <h2 className="type-h2 font-semibold text-white">Federal, state and local</h2>
          <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {publicMarkets().map((m) => (
              <Link key={m.slug} href={`/markets/${m.slug}`} className="group border-t border-white/15 pt-6">
                <h3 className="text-xl font-semibold text-white transition-colors group-hover:text-teal-400">{m.name}</h3>
                <p className="mt-3 leading-relaxed text-graphite-300">{m.summary}</p>
              </Link>
            ))}
          </div>
          <p className="mt-12 text-graphite-300">
            Prime contractor?{" "}
            <Link href="/markets/prime-contractors" className="font-semibold text-white underline decoration-teal-400 underline-offset-4 hover:text-teal-400">Teaming and subcontracting</Link>
          </p>
        </div>
      </section>

      <section className="border-t border-carbon/10 py-16 lg:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">How we engage</h2>
            <p className="mt-4 leading-relaxed text-graphite-600">
              We respond to sources-sought notices, RFIs and solicitations that align with our capabilities, and we welcome briefings with program offices. We pursue work directly and as part of prime-led teams.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">Working with prime contractors</h2>
            <p className="mt-4 leading-relaxed text-graphite-600">
              We join prime-led teams where our expertise in security, governance and AI strengthens the solution, with clear roles and workshare agreed before submission.
            </p>
          </div>
        </div>
      </section>
      <CtaBand title="Have a requirement or sources-sought notice?" primary={{ label: "Send a procurement inquiry", href: "/government-contracting/procurement-contact" }} />
    </>
  );
}

