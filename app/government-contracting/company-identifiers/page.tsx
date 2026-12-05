import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/ui";
import { company, divisions, publishedIdentifiers, samRegistration, primaryNaics } from "@/lib/company";

export const metadata: Metadata = {
  title: "Company Identifiers",
  description: "Cyfendry Group LLC company identifiers: legal name, DBA, Unique Entity ID (UEI), CAGE code and SAM.gov registration.",
  alternates: { canonical: "/government-contracting/company-identifiers" },
};

export default function IdentifiersPage() {
  const ids = publishedIdentifiers();
  const naics = primaryNaics();
  const rows: [string, string, string, boolean?][] = [
    ["Legal business name", company.legalName, "The legal entity that contracts, invoices and is registered in SAM.gov."],
    ["Doing business as (DBA)", divisions.crestwell.name, "Registered DBA of Cyfendry Group LLC for commercial cleaning and facility services. Crestwell is not a separate company."],
    ["Brand", company.brand, "Brand used for government technology and professional services."],
    ...ids.map((i): [string, string, string, boolean] => [i.label, i.value, i.label.includes("UEI") ? "The SAM.gov-issued identifier used across federal award systems." : "Commercial and Government Entity code assigned by the Defense Logistics Agency.", true]),
    ["SAM.gov registration", samRegistration.lastVerified ? `${samRegistration.status} — verified ${samRegistration.lastVerified}` : "Registered", "Registration status can be confirmed at any time in SAM.gov's entity search using the UEI above."],
    ...(naics ? [["Primary NAICS", `${naics.code} — ${naics.title}`, "See the NAICS page for supporting codes.", false] as [string, string, string, boolean]] : []),
    ["State of organization", company.stateOfOrganization, "Limited liability company."],
    ["Headquarters", company.headquarters, ""],
  ];
  return (
    <>
      <PageHero title="Company identifiers" intro="Identifiers for Cyfendry Group LLC, the legal entity behind the Cyfendry and Crestwell Services brands." crumbs={[{ label: "Government Contracting", href: "/government-contracting" }, { label: "Company Identifiers" }]} />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <table className="w-full text-left">
              <caption className="sr-only">Cyfendry Group LLC identifiers</caption>
              <tbody className="block divide-y divide-navy/10 border-y border-navy/10 sm:table-row-group">
                {rows.map(([k, v, note, mono]) => (
                  <tr key={k} className="block align-top sm:table-row">
                    <th scope="row" className="block pb-1 pt-5 text-sm font-medium text-slate-500 sm:table-cell sm:w-1/3 sm:py-5 sm:pr-6">{k}</th>
                    <td className="block pb-5 sm:table-cell sm:py-5">
                      <div className={`text-lg text-navy ${mono ? "font-mono tracking-wider" : "font-semibold"}`}>{v}</div>
                      {note && <p className="mt-1 text-sm text-slate-500">{note}</p>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <aside className="lg:col-span-3 lg:col-start-10">
            <div className="border-t border-navy/15 pt-6 text-[15px] leading-relaxed text-slate-600">
              <h2 className="subhead mb-3">One entity, two brands</h2>
              <p>Cyfendry and Crestwell Services share a single legal entity, UEI and CAGE code. Awards to either brand are made to {company.legalName}.</p>
              <Link href="/about/operating-divisions" className="link-arrow mt-4">Operating divisions</Link>
            </div>
          </aside>
        </div>
      </section>
      <CtaBand title="Need a W-9, capability statement or other documentation?" body="Contact our procurement team and we will provide what you need for vendor onboarding or market research." primary={{ label: "Procurement Contact", href: "/government-contracting/procurement-contact" }} secondary={null} />
    </>
  );
}
