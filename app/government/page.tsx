import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, CtaBand, PageHero } from "@/components/ui";
import { marketHref, publicMarkets } from "@/lib/markets";
import { missionSupport } from "@/lib/public-sector";
import { serviceHref, services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Government & Public Services",
  description:
    "AI and data, technology modernization, cybersecurity, governance and training for federal, state and local government, shaped to public-sector policy and oversight.",
  alternates: { canonical: "/government" },
};

export default function GovernmentPage() {
  const offers = [
    ...services.map((s) => ({ href: serviceHref(s), name: s.name, body: s.forPublic })),
    { href: "/government/mission-support", name: missionSupport.name, body: missionSupport.summary },
  ];
  return (
    <>
      <PageHero
        title="Government & Public Services"
        intro="Public organizations are asking the same questions as everyone else about AI, modernization and security. They just have more rules to follow and more people watching. We bring our expertise to federal, state and local government, shaped to the policy and oversight that come with public service."
        crumbs={[{ label: "Who We Serve", href: "/who-we-serve" }, { label: "Government & Public Services" }]}
      >
        <Link href="/government/procurement" className="btn-lum">
          Contact our government team <Arrow />
        </Link>
      </PageHero>

      <section className="py-20 lg:py-28">
        <div className="container-site">
          <h2 className="type-h2 max-w-[22ch]">What we do for government</h2>
          <ul className="mt-12 grid gap-x-12 md:grid-cols-2">
            {offers.map((c) => (
              <li key={c.href} className="border-t border-carbon/15">
                <Link href={c.href} className="group flex items-start justify-between gap-6 py-6">
                  <span>
                    <span className="block text-xl font-medium text-carbon transition-colors group-hover:text-teal-700">{c.name}</span>
                    <span className="mt-2 block leading-relaxed text-graphite-600">{c.body}</span>
                  </span>
                  <Arrow className="arrow-nudge mt-2 h-4 w-4 shrink-0 text-carbon" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-dark bg-carbon py-20 lg:py-24">
        <div className="container-site">
          <h2 className="type-h2 text-white">Federal, state and local</h2>
          <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {publicMarkets().map((m) => (
              <Link key={m.slug} href={marketHref(m)} className="group border-t-2 border-white/25 pt-6 transition-colors hover:border-teal-400">
                <h3 className="text-xl font-medium text-white transition-colors group-hover:text-teal-400">{m.name}</h3>
                <p className="mt-3 leading-relaxed text-graphite-300">{m.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="container-site">
          <h2 className="type-h2">Working with us</h2>
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <div className="border-t-2 border-carbon pt-6">
              <h3 className="text-2xl font-medium">Procurement</h3>
              <p className="mt-4 leading-relaxed text-graphite-600">
                Contracting officers and program offices can send RFIs, sources-sought notices and solicitations straight to our government team. Capability briefings are welcome too.
              </p>
              <Link href="/government/procurement" className="link-arrow mt-5">
                Procurement inquiries <Arrow />
              </Link>
            </div>
            <div className="border-t-2 border-carbon pt-6">
              <h3 className="text-2xl font-medium">Teaming &amp; subcontracting</h3>
              <p className="mt-4 leading-relaxed text-graphite-600">
                Larger programs often need a team. We lead where the work fits our services and contribute specialist expertise to teams led by others, with roles agreed before anyone writes a proposal.
              </p>
              <Link href="/government/teaming" className="link-arrow mt-5">
                Teaming &amp; subcontracting <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <CtaBand
        title="Have a requirement?"
        body="Send a notice, an RFI or an early idea, and the right person on our government team will review it."
        primary={{ label: "Send a procurement inquiry", href: "/government/procurement" }}
      />
    </>
  );
}
