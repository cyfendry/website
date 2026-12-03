import Link from "next/link";
import { Arrow, CtaBand, SectionHeading } from "@/components/ui";
import { publishedCapabilities } from "@/lib/capabilities";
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
        <div className="texture-grid absolute inset-0" aria-hidden="true" />
        <div className="container-site relative grid gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-28">
          <div className="lg:col-span-7">
            <p className="eyebrow-dark mb-5">{company.positioning}</p>
            <h1 className="text-[2.5rem] font-semibold leading-[1.04] text-white sm:text-6xl lg:text-[4.25rem]">
              Advancing the mission.
              <br />
              <span className="text-teal-300">Securing the future.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              Cyfendry Group provides cybersecurity, information technology, risk management and mission support solutions for government agencies and federal contracting partners.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/capabilities" className="btn-primary">
                Explore Our Capabilities <Arrow />
              </Link>
              <Link href="/government-contracting/capability-statement" className="btn-outline-light">
                Download Capability Statement
              </Link>
            </div>
          </div>
          <aside className="lg:col-span-5 lg:pl-6" aria-label="Contracting snapshot">
            <div className="border border-white/15 bg-navy-900/60 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <span className="eyebrow-dark">Contracting snapshot</span>
                <span className="font-mono text-[11px] text-slate-400">{company.legalName}</span>
              </div>
              <dl className="divide-y divide-white/10">
                {ids.map((i) => (
                  <div key={i.label} className="flex items-baseline justify-between gap-4 px-6 py-4">
                    <dt className="text-sm text-slate-300">{i.label}</dt>
                    <dd className="font-mono text-base tracking-wider text-white">{i.value}</dd>
                  </div>
                ))}
                {primary && (
                  <div className="flex items-baseline justify-between gap-4 px-6 py-4">
                    <dt className="text-sm text-slate-300">Primary NAICS</dt>
                    <dd className="font-mono text-base text-white">{primary.code}</dd>
                  </div>
                )}
                <div className="flex items-baseline justify-between gap-4 px-6 py-4">
                  <dt className="text-sm text-slate-300">Headquarters</dt>
                  <dd className="text-sm text-white">{company.headquarters}</dd>
                </div>
              </dl>
              <Link href="/government-contracting" className="flex items-center justify-between border-t border-white/10 px-6 py-4 text-sm font-semibold text-teal-300 hover:text-white">
                Government contracting information <Arrow />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* 2. Government contracting introduction */}
      <section className="py-20 lg:py-28">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-3">Who we serve</p>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">A focused partner for government programs and the primes that support them.</h2>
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
      <section className="border-t border-slate-200 bg-mist py-20 lg:py-28">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Capabilities" title="Four core capability areas" />
            <Link href="/capabilities" className="link-arrow">
              Capabilities overview <Arrow />
            </Link>
          </div>
          <ol className="mt-12 border-t border-navy/15">
            {caps.map((c) => (
              <li key={c.slug} className="border-b border-navy/15">
                <Link href={`/capabilities/${c.slug}`} className="group grid gap-4 py-8 md:grid-cols-12 md:gap-8">
                  <span className="font-mono text-sm text-teal md:col-span-1">{c.index}</span>
                  <h3 className="text-2xl font-semibold leading-snug group-hover:text-teal md:col-span-4">{c.name}</h3>
                  <div className="md:col-span-6">
                    <p className="leading-relaxed text-slate-600">{c.summary}</p>
                    <p className="mt-3 text-sm text-slate-500">{c.services.slice(0, 3).map((s) => s.name).join(" · ")}</p>
                  </div>
                  <span className="hidden items-start justify-end text-navy group-hover:text-teal md:col-span-1 md:flex">
                    <Arrow className="mt-2 h-5 w-5" />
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
          <SectionHeading eyebrow="Markets" title="Markets served" intro="We support government customers directly and as a teaming partner to prime contractors." />
          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {markets.map((m) => (
              <Link key={m.slug} href={`/markets/${m.slug}`} className="group border-t-2 border-navy pt-5 hover:border-teal">
                <h3 className="text-lg font-semibold group-hover:text-teal">{m.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{m.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Delivery approach */}
      <section className="relative overflow-hidden bg-navy py-20 lg:py-28">
        <div className="texture-facet absolute inset-0" aria-hidden="true" />
        <div className="container-site relative grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading dark eyebrow="How we deliver" title="Operational discipline, by design." intro="The qualities contracting officers and primes tell us matter most are the ones we hold ourselves to." />
          </div>
          <div className="grid gap-px bg-white/10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {differentiators.map((d, i) => (
              <div key={d.title} className="bg-navy p-7">
                <span className="font-mono text-xs text-teal-300">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold text-white">{d.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-300">{d.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Government contracting information */}
      <section className="py-20 lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Government contracting" title="Information for contracting officers" intro="Identifiers, NAICS codes and contacts in one place, with a procurement inquiry form for requirements and RFIs." />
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
              <tbody className="divide-y divide-slate-200 border-y border-slate-200">
                <tr>
                  <th scope="row" className="py-3.5 pr-4 font-medium text-slate-500">Legal name</th>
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
                    <a href={`mailto:${company.email}`} className="text-teal hover:underline">{company.email}</a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. Teaming invitation */}
      <section className="border-y border-slate-200 bg-mist">
        <div className="container-site grid lg:grid-cols-2">
          <div className="py-16 lg:py-20 lg:pr-16">
            <p className="eyebrow mb-3">Partner with us</p>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">Building teams that win — and perform.</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              We team with prime contractors and complementary firms where our capabilities strengthen the solution. Share an opportunity and we will give you a clear answer on fit.
            </p>
            <Link href="/partner-with-us" className="btn-primary mt-8">
              Partner With Us <Arrow />
            </Link>
          </div>
          <ul className="divide-y divide-slate-200 border-t border-slate-200 lg:border-l lg:border-t-0">
            {[
              ["Teaming opportunities", "/partner-with-us/teaming", "Joint pursuits with defined roles and workshare."],
              ["Subcontracting", "/partner-with-us/subcontracting", "Scoped workstreams under a prime's program management."],
              ["Strategic partnerships", "/partner-with-us/strategic-partnerships", "Long-term relationships with complementary firms."],
            ].map(([t, h, d]) => (
              <li key={h}>
                <Link href={h} className="group flex items-center justify-between gap-6 py-7 lg:px-10">
                  <span>
                    <span className="block text-lg font-semibold text-navy group-hover:text-teal">{t}</span>
                    <span className="mt-1 block text-[15px] text-slate-600">{d}</span>
                  </span>
                  <Arrow className="h-5 w-5 shrink-0 text-navy group-hover:text-teal" />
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
              <SectionHeading eyebrow="Insights" title="Perspectives for government programs" />
              <Link href="/insights" className="link-arrow">
                All insights <Arrow />
              </Link>
            </div>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {insights.slice(0, 3).map((a) => (
                <Link key={a.slug} href={`/insights/${a.slug}`} className="group border-t border-slate-300 pt-6">
                  <span className="eyebrow">{a.topic}</span>
                  <h3 className="mt-3 text-xl font-semibold leading-snug group-hover:text-teal">{a.title}</h3>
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
