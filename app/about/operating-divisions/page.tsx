import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, PageHero } from "@/components/ui";
import { company, divisions } from "@/lib/company";

export const metadata: Metadata = {
  title: "Operating Divisions",
  description: "Cyfendry Group LLC operates two brands: Cyfendry for government technology and professional services, and Crestwell Services for commercial cleaning and facility services.",
  alternates: { canonical: "/about/operating-divisions" },
};

export default function DivisionsPage() {
  const cw = divisions.crestwell;
  return (
    <>
      <PageHero eyebrow="About" title="Operating divisions" intro={`${company.legalName} operates two distinct brands, each focused on its own customers and services.`} crumbs={[{ label: "About", href: "/about" }, { label: "Operating Divisions" }]} />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-px bg-slate-200 md:grid-cols-2">
          <article className="bg-white p-8 lg:p-10">
            <p className="eyebrow mb-3">Government technology &amp; professional services</p>
            <h2 className="text-2xl font-semibold">Cyfendry</h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Cybersecurity, risk and compliance; IT and modernization; AI and data governance; and professional and mission support for government agencies and federal contracting partners.
            </p>
            <Link href="/capabilities" className="link-arrow mt-6">Cyfendry capabilities <Arrow /></Link>
          </article>
          <article className="bg-white p-8 lg:p-10">
            <p className="eyebrow mb-3">Commercial cleaning &amp; facility services</p>
            <h2 className="text-2xl font-semibold">{cw.name}</h2>
            <p className="mt-4 leading-relaxed text-slate-600">{cw.description}</p>
            {cw.url ? (
              <a href={cw.url} className="link-arrow mt-6" rel="noopener">
                Visit Crestwell Services <Arrow />
              </a>
            ) : (
              <p className="mt-6 text-sm text-slate-500">Crestwell Services website launching soon.</p>
            )}
          </article>
        </div>
        <div className="container-site mt-12 max-w-3xl">
          <h2 className="text-xl font-semibold">Legal structure</h2>
          <p className="mt-3 leading-relaxed text-slate-600">
            Crestwell Services is a registered DBA (assumed name) of {company.legalName}. It is not a separately incorporated company. Both brands operate under the same legal entity and the same SAM.gov registration, UEI and CAGE code.
          </p>
        </div>
      </section>
    </>
  );
}
