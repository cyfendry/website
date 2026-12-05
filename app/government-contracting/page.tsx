import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, CtaBand, PageHero } from "@/components/ui";
import { company, publishedIdentifiers, publishedNaics, publishedDesignations, samRegistration, divisions } from "@/lib/company";

export const metadata: Metadata = {
  title: "Government Contracting",
  description: "Government contracting information for Cyfendry Group LLC: UEI, CAGE code, NAICS codes, capability statement and procurement contact.",
  alternates: { canonical: "/government-contracting" },
};

export default function ContractingOverview() {
  const ids = publishedIdentifiers();
  const designations = publishedDesignations();
  const sections = [
    { href: "/government-contracting/company-identifiers", title: "Company identifiers", body: "Legal name, DBA, UEI, CAGE code and SAM.gov registration details." },
    { href: "/government-contracting/naics-codes", title: "NAICS codes", body: "Primary and supporting NAICS codes mapped to our capability areas." },
    ...(designations.length ? [{ href: "/government-contracting/socioeconomic-designations", title: "Socioeconomic designations", body: "Verified socioeconomic status and certifications." }] : []),
    { href: "/government-contracting/capability-statement", title: "Capability statement", body: "A one-page summary of competencies, identifiers and contacts." },
    { href: "/government-contracting/procurement-contact", title: "Procurement contact", body: "Submit RFIs, sources-sought notices and requirements directly." },
    { href: "/partner-with-us/teaming", title: "Teaming inquiry", body: "Propose a teaming or subcontracting arrangement." },
  ];
  return (
    <>
      <PageHero
        title="Contracting with Cyfendry Group"
        intro="Everything a contracting officer, small business specialist or prime contractor needs to identify, evaluate and contact Cyfendry Group."
        crumbs={[{ label: "Government Contracting" }]}
      >
        <Link href="/government-contracting/procurement-contact" className="btn-primary">Procurement inquiry <Arrow /></Link>
        <Link href="/government-contracting/capability-statement" className="btn-outline-light">Capability Statement</Link>
      </PageHero>

      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="type-h2 font-semibold">At a glance</h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              {company.legalName} is a {company.stateOfOrganization} limited liability company headquartered in {company.headquarters}. It operates two brands: Cyfendry, for government technology and professional services, and Crestwell Services, a registered DBA for commercial cleaning and facility services. Both operate under the same legal entity and SAM.gov registration.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <dl className="divide-y divide-navy/10 border-y border-navy/10 text-[15px]">
              <Row k="Legal business name" v={company.legalName} />
              <Row k="DBA" v={divisions.crestwell.name} />
              {ids.map((i) => <Row key={i.label} k={i.label} v={i.value} mono />)}
              <Row k="SAM.gov registration" v={samRegistration.lastVerified ? `${samRegistration.status} (verified ${samRegistration.lastVerified})` : "Registered — confirm current status at SAM.gov using the UEI"} />
              <Row k="NAICS codes" v={publishedNaics().map((n) => n.code).join(", ")} mono />
              <Row k="Headquarters" v={company.headquarters} />
            </dl>
          </div>
        </div>
      </section>

      <section className="border-t border-navy/10 py-16 lg:py-20">
        <div className="container-site">
          <h2 className="type-h2 font-semibold">Contracting resources</h2>
          <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
            {sections.map((s) => (
              <li key={s.href} className="border-t border-navy/15">
                <Link href={s.href} className="group flex items-start justify-between gap-6 py-6">
                  <span>
                    <span className="block text-lg font-semibold text-navy transition-colors group-hover:text-teal">{s.title}</span>
                    <span className="mt-1.5 block text-[15px] leading-relaxed text-slate-600">{s.body}</span>
                  </span>
                  <Arrow className="arrow-nudge mt-1.5 h-4 w-4 shrink-0 text-navy transition-colors group-hover:text-teal" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">How we engage</h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              We respond to sources-sought notices, RFIs and solicitations that align with our capabilities, and we welcome capability briefings with program offices and small business specialists. We pursue work as a prime where requirement size and scope fit our capacity, and as a subcontractor or team member to prime contractors.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">Past performance</h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Cyfendry publishes past performance only when it is verified and releasable. Information about relevant experience of our team, and references where available, can be provided in response to a specific requirement.
            </p>
          </div>
        </div>
      </section>
      <CtaBand title="Have a requirement or sources-sought notice?" primary={{ label: "Procurement Contact", href: "/government-contracting/procurement-contact" }} />
    </>
  );
}

function Row({ k, v, mono }: { k: string; v: string; mono?: boolean }) {
  return (
    <div className="grid gap-1 py-3.5 sm:grid-cols-5 sm:gap-4">
      <dt className="text-sm font-medium text-slate-500 sm:col-span-2 sm:text-[15px]">{k}</dt>
      <dd className={`text-navy sm:col-span-3 ${mono ? "font-mono" : ""}`}>{v}</dd>
    </div>
  );
}
