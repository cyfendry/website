import Link from "next/link";
import { Arrow, CtaBand, SectionHeading } from "@/components/ui";
import { publishedCapabilities, publishedServices } from "@/lib/capabilities";
import { markets } from "@/lib/markets";
import { insights } from "@/lib/insights";
import { company, publishedIdentifiers, publishedNaics, primaryNaics } from "@/lib/company";

export const metadata = { alternates: { canonical: "/" } };

const differentiators = [
  { title: "Practitioner-led delivery", detail: "Engagements are led by practitioners who hold relevant professional credentials and do the work themselves." },
  { title: "Standards-based work products", detail: "Deliverables trace to NIST, OMB and agency requirements so they hold up to assessors, auditors and oversight." },
  { title: "Disciplined program management", detail: "Clear scope, transparent status reporting and early escalation — in the customer's tools and cadence." },
  { title: "Candid about fit", detail: "We pursue work that matches our capabilities and say so when a requirement is outside them." },
];

export default function HomePage() {
  const caps = publishedCapabilities();
  const ids = publishedIdentifiers();
  const naics = publishedNaics();
  const primary = primaryNaics();

  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-navy">
        <div className="texture-facet texture-facet-fade absolute inset-0" aria-hidden="true" />
        <div className="container-site relative py-20 sm:py-24 lg:py-32">
          <p className="mb-6 text-sm font-medium text-teal-300">{company.positioning}</p>
          <h1 className="type-display font-semibold text-white">
            <span className="block">Advancing the mission.</span>
            <span className="block text-teal-300">Securing the future.</span>
          </h1>
          <p className="mt-7 max-w-[56ch] text-lg leading-relaxed text-slate-300 sm:text-xl">
            Cyfendry Group provides cybersecurity, information technology, risk management and mission support solutions for government agencies and federal contracting partners.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/capabilities" className="btn-primary">
              Explore Our Capabilities <Arrow />
            </Link>
            <Link href="/government-contracting/capability-statement" className="btn-outline-light">
              Download Capability Statement
            </Link>
          </div>
          {(ids.length > 0 || primary) && (
            <p className="mt-14 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-[13px] text-slate-400">
              {ids.map((i) => (
                <span key={i.label}>
                  {i.label.replace(" (UEI)", "")} <span className="ml-1 font-mono tracking-wide text-white">{i.value}</span>
                </span>
              ))}
              {primary && (
                <span>
                  Primary NAICS <span className="ml-1 font-mono text-white">{primary.code}</span>
                </span>
              )}
              <Link href="/government-contracting" className="link-arrow ml-auto !text-[13px] !text-teal-300 hover:!text-white">
                Contracting information <Arrow className="h-3 w-3" />
              </Link>
            </p>
          )}
        </div>
      </section>

      {/* 2. Government contracting introduction */}
      <section className="py-20 lg:py-28">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="type-h2 font-semibold">A focused partner for government programs and the primes that support them.</h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-slate-600 lg:col-span-6 lg:col-start-7">
            <p>
              Cyfendry Group works with federal, state and local agencies and with prime contractors on the requirements that sit at the center of modern government operations: securing information systems, governing new technology and keeping programs on course.
            </p>
            <p>
              We concentrate on four capability areas and deliver them with discipline — standards-based work products, transparent reporting and practitioners who understand how government programs are measured.
            </p>
            <Link href="/about" className="link-arrow text-base">
              About Cyfendry Group <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Core capabilities */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading title="Four capability areas" />
            <Link href="/capabilities" className="link-arrow">
              Capabilities overview <Arrow />
            </Link>
          </div>
          <ol className="mt-12 border-t border-navy/15">
            {caps.map((c) => (
              <li key={c.slug} className="border-b border-navy/15">
                <Link href={`/capabilities/${c.slug}`} className="group grid gap-3 py-8 md:grid-cols-12 md:gap-8">
                  <h3 className="text-2xl font-semibold leading-snug transition-colors group-hover:text-teal md:col-span-5">{c.name}</h3>
                  <div className="md:col-span-6">
                    <p className="leading-relaxed text-slate-600">{c.summary}</p>
                    <p className="mt-3 text-sm text-slate-600">{publishedServices(c).slice(0, 3).map((s) => s.name).join(" · ")}</p>
                  </div>
                  <span className="hidden items-start justify-end text-navy transition-colors group-hover:text-teal md:col-span-1 md:flex">
                    <Arrow className="arrow-nudge mt-2 h-5 w-5" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Markets */}
      <section className="py-20 lg:py-28">
        <div className="container-site">
          <SectionHeading title="Markets served" intro="We support government customers directly and as a teaming partner to prime contractors." />
          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {markets.map((m) => (
              <Link key={m.slug} href={`/markets/${m.slug}`} className="group border-t-2 border-navy pt-5 transition-colors hover:border-teal">
                <h3 className="text-lg font-semibold transition-colors group-hover:text-teal">{m.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{m.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Delivery approach */}
      <section className="bg-navy py-20 lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading dark title="Operational discipline, by design." intro="The qualities contracting officers and primes tell us matter most are the ones we hold ourselves to." />
          </div>
          <dl className="lg:col-span-7 lg:col-start-6">
            {differentiators.map((d) => (
              <div key={d.title} className="grid gap-2 border-t border-white/10 py-7 first:border-t-0 first:pt-0 sm:grid-cols-5 sm:gap-8 lg:first:pt-2">
                <dt className="font-display text-lg font-semibold text-white sm:col-span-2">{d.title}</dt>
                <dd className="text-[15px] leading-relaxed text-slate-300 sm:col-span-3">{d.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 6. Government contracting information */}
      <section className="py-20 lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading title="Information for contracting officers" intro="Identifiers, NAICS codes and contacts in one place, with a procurement inquiry form for requirements and RFIs." />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/government-contracting" className="btn-navy">
                Contracting overview
              </Link>
              <Link href="/government-contracting/procurement-contact" className="btn-outline">
                Procurement contact
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <table className="w-full text-left text-[15px]">
              <caption className="sr-only">Company identifiers and NAICS codes</caption>
              <tbody className="divide-y divide-navy/10 border-y border-navy/10">
                <tr>
                  <th scope="row" className="w-2/5 py-3.5 pr-4 font-medium text-slate-500">Legal name</th>
                  <td className="py-3.5 text-navy">{company.legalName}</td>
                </tr>
                {ids.map((i) => (
                  <tr key={i.label}>
                    <th scope="row" className="py-3.5 pr-4 font-medium text-slate-500">{i.label}</th>
                    <td className="py-3.5 font-mono text-navy">{i.value}</td>
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="py-3.5 pr-4 align-top font-medium text-slate-500">NAICS codes</th>
                  <td className="py-3.5 font-mono text-navy">
                    {naics.map((n) => (
                      <span key={n.code} className="mr-3 inline-block">
                        {n.code}
                        {n.primary && <span className="ml-1 font-sans text-xs text-teal">(primary)</span>}
                      </span>
                    ))}
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="py-3.5 pr-4 font-medium text-slate-500">Procurement contact</th>
                  <td className="py-3.5">
                    <a href={`mailto:${company.email}`} className="text-teal-700 underline underline-offset-2 hover:text-navy">{company.email}</a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. Teaming invitation */}
      <section className="border-y border-navy/10 bg-mist">
        <div className="container-site grid lg:grid-cols-2">
          <div className="py-16 lg:py-20 lg:pr-16">
            <h2 className="type-h2 font-semibold">Building teams that win — and perform.</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              We team with prime contractors and complementary firms where our capabilities strengthen the solution. Share an opportunity and we will give you a clear answer on fit.
            </p>
            <Link href="/partner-with-us" className="btn-primary mt-8">
              Partner With Us <Arrow />
            </Link>
          </div>
          <ul className="divide-y divide-navy/10 border-t border-navy/10 lg:border-l lg:border-t-0">
            {[
              ["Teaming opportunities", "/partner-with-us/teaming", "Joint pursuits with defined roles and workshare."],
              ["Subcontracting", "/partner-with-us/subcontracting", "Scoped workstreams under a prime's program management."],
              ["Strategic partnerships", "/partner-with-us/strategic-partnerships", "Long-term relationships with complementary firms."],
            ].map(([t, h, d]) => (
              <li key={h}>
                <Link href={h} className="group flex items-center justify-between gap-6 py-7 lg:px-10">
                  <span>
                    <span className="block text-lg font-semibold text-navy transition-colors group-hover:text-teal">{t}</span>
                    <span className="mt-1 block text-[15px] text-slate-600">{d}</span>
                  </span>
                  <Arrow className="arrow-nudge h-5 w-5 shrink-0 text-navy transition-colors group-hover:text-teal" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. Insights */}
      {insights.length > 0 && (
        <section className="py-20 lg:py-28">
          <div className="container-site">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading title="Perspectives for government programs" />
              <Link href="/insights" className="link-arrow">
                All insights <Arrow />
              </Link>
            </div>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {insights.slice(0, 3).map((a) => (
                <Link key={a.slug} href={`/insights/${a.slug}`} className="group border-t border-navy/15 pt-6 transition-colors hover:border-navy/40">
                  <span className="eyebrow">{a.topic}</span>
                  <h3 className="mt-3 text-xl font-semibold leading-snug transition-colors group-hover:text-teal">{a.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{a.dek}</p>
                  <span className="mt-4 block text-xs text-slate-500">{a.readingTime}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. Final CTA */}
      <CtaBand
        title="Ready to support your mission."
        body="Tell us about your requirement, request a capability briefing or explore a teaming arrangement. We aim to respond to procurement inquiries within two business days."
        primary={{ label: "Contact Cyfendry", href: "/contact" }}
        secondary={{ label: "Partner With Us", href: "/partner-with-us" }}
      />
    </>
  );
}
