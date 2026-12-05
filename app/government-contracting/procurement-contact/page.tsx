import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import InquiryForm from "@/components/InquiryForm";
import { company, procurementEmail, publishedIdentifiers } from "@/lib/company";

export const metadata: Metadata = {
  title: "Procurement Contact",
  description: "Contact Cyfendry Group about RFIs, sources-sought notices, solicitations and capability briefings.",
  alternates: { canonical: "/government-contracting/procurement-contact" },
};

export default function ProcurementContactPage() {
  return (
    <>
      <PageHero title="Procurement contact" intro="For contracting officers, contract specialists, small business specialists and program offices. Send RFIs, sources-sought notices and solicitations directly to our team." crumbs={[{ label: "Government Contracting", href: "/government-contracting" }, { label: "Procurement Contact" }]} />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <aside className="space-y-8 lg:col-span-4">
            <div>
              <h2 className="mb-1.5 text-sm font-medium text-slate-500">Direct contact</h2>
              <p><a href={`mailto:${procurementEmail()}`} className="text-lg font-semibold text-navy hover:text-teal">{procurementEmail()}</a></p>
              <p><a href={company.phoneHref} className="text-lg text-navy hover:text-teal">{company.phone}</a></p>
              <p className="text-slate-600">{company.headquarters}</p>
            </div>
            <div>
              <h2 className="mb-1.5 text-sm font-medium text-slate-500">Reference</h2>
              <dl className="space-y-2 text-[15px]">
                <div><dt className="text-slate-500">Legal name</dt><dd className="font-semibold text-navy">{company.legalName}</dd></div>
                {publishedIdentifiers().map((i) => (
                  <div key={i.label}><dt className="text-slate-500">{i.label}</dt><dd className="font-mono text-navy">{i.value}</dd></div>
                ))}
              </dl>
            </div>
            <div className="border-t border-navy/15 pt-5 text-sm leading-relaxed text-slate-600">
              Prime contractors seeking a teaming partner can use the <Link href="/partner-with-us/teaming" className="text-teal-700 underline underline-offset-2 hover:text-navy">teaming inquiry form</Link>.
            </div>
          </aside>
          <div className="bg-mist p-6 sm:p-8 lg:col-span-7 lg:col-start-6">
            <InquiryForm type="procurement" fallbackEmail={procurementEmail()} title="Procurement inquiry" />
          </div>
        </div>
      </section>
    </>
  );
}
