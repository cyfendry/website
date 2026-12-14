import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, CtaBand, PageHero } from "@/components/ui";
import { marketHref, publicMarkets } from "@/lib/markets";
import { missionSupport } from "@/lib/public-sector";
import { serviceHref, services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Public Sector",
  description:
    "AI, technology, cybersecurity, governance, training and mission support for federal, state and local government, delivered directly and with prime contractors.",
  alternates: { canonical: "/public-sector" },
};

export default function PublicSectorPage() {
  const offers = [
    ...services.map((s) => ({ href: serviceHref(s), name: s.name, body: s.forPublic })),
    { href: "/public-sector/mission-support", name: missionSupport.name, body: missionSupport.summary },
  ];
  return (
    <>
      <PageHero
        title="Public *Sector*"
        intro="AI, technology, cybersecurity, governance and training for federal, state and local agencies, delivered directly and as a teaming partner to prime contractors."
        crumbs={[{ label: "Who We Serve", href: "/who-we-serve" }, { label: "Public Sector" }]}
      >
        <Link href="/public-sector/procurement" className="btn-lum">Procurement inquiry <Arrow /></Link>
        <Link href="/partner-with-us/teaming" className="btn-outline-light">Teaming inquiry</Link>
      </PageHero>

      <section className="py-20 lg:py-28">
        <div className="container-site">
          <h2 className="type-h2 max-w-[22ch]">What we do for <em className="hl">government</em></h2>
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

      <section className="on-dark bg-signature py-20 lg:py-24">
        <div className="container-site">
          <h2 className="type-h2 text-white">Federal, state and <em className="hl">local</em></h2>
          <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {publicMarkets().map((m) => (
              <Link key={m.slug} href={marketHref(m)} className="group border-t-2 border-white/25 pt-6 transition-colors hover:border-teal-400">
                <h3 className="text-xl font-medium text-white transition-colors group-hover:text-teal-400">{m.name}</h3>
                <p className="mt-3 leading-relaxed text-graphite-300">{m.summary}</p>
              </Link>
            ))}
          </div>
          <p className="mt-12 text-graphite-300">
            Prime contractor?{" "}
            <Link href="/who-we-serve/prime-contractors" className="font-semibold text-white underline decoration-teal-400 underline-offset-4 hover:text-teal-400">Teaming and subcontracting</Link>
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-2">
          <div className="border-t-2 border-carbon pt-6">
            <h2 className="text-2xl font-medium">How we engage</h2>
            <p className="mt-4 leading-relaxed text-graphite-600">
              We respond to sources-sought notices, RFIs and solicitations that align with our services, and we welcome briefings with program offices. We pursue work directly and as part of prime-led teams.
            </p>
            <Link href="/public-sector/procurement" className="link-arrow mt-5">Procurement inquiries <Arrow /></Link>
          </div>
          <div className="border-t-2 border-carbon pt-6">
            <h2 className="text-2xl font-medium">Working with prime contractors</h2>
            <p className="mt-4 leading-relaxed text-graphite-600">
              We join prime-led teams where our expertise in AI, security and governance strengthens the solution, with clear roles and workshare agreed before submission.
            </p>
            <Link href="/partner-with-us/teaming" className="link-arrow mt-5">Teaming inquiries <Arrow /></Link>
          </div>
        </div>
      </section>
      <CtaBand title="Have a *requirement?*" body="Send a sources-sought notice, RFI or upcoming requirement and the right person will review it." primary={{ label: "Send a procurement inquiry", href: "/public-sector/procurement" }} />
    </>
  );
}
