import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, CheckList, PageHero } from "@/components/ui";
import InquiryForm from "@/components/InquiryForm";
import { capabilityStatement, procurementEmail } from "@/lib/company";

export const metadata: Metadata = {
  title: "Capability Statement",
  description: "Download or request the Cyfendry Group capability statement: core competencies, differentiators, NAICS codes, company identifiers and contracting contact.",
  alternates: { canonical: "/government-contracting/capability-statement" },
};

export default function CapabilityStatementPage() {
  const approved = capabilityStatement.approved;
  return (
    <>
      <PageHero
        eyebrow="Government Contracting"
        title="Capability statement"
        intro="A one-page summary of Cyfendry Group's competencies, differentiators, NAICS codes, identifiers and contracting contact — formatted for market research files and teaming discussions."
        crumbs={[{ label: "Government Contracting", href: "/government-contracting" }, { label: "Capability Statement" }]}
      >
        {approved ? (
          <Link href="/government-contracting/capability-statement/document" className="btn-primary">Download Capability Statement <Arrow /></Link>
        ) : (
          <a href="#request" className="btn-primary">Request Capability Statement <Arrow /></a>
        )}
      </PageHero>
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-semibold">What it includes</h2>
            <div className="mt-6">
              <CheckList items={["Corporate overview", "Core competencies across four capability areas", "Differentiators", "NAICS codes, with primary code identified", "UEI, CAGE code, legal name and DBA", "Contracting contact information", "Verified past performance, where available"]} />
            </div>
            <p className="mt-8 text-sm leading-relaxed text-slate-500">
              Requirement-specific versions — highlighting the capabilities, NAICS codes and experience most relevant to a particular solicitation — are available on request.
            </p>
          </div>
          <div id="request" className="scroll-mt-24 bg-mist p-6 sm:p-8 lg:col-span-7 lg:col-start-6">
            {approved ? (
              <>
                <h2 className="text-2xl font-semibold">Download</h2>
                <p className="mt-3 text-slate-600">Open the capability statement and use your browser&apos;s Print → Save as PDF to keep a copy.</p>
                <Link href="/government-contracting/capability-statement/document" className="btn-navy mt-6">Open capability statement <Arrow /></Link>
                <hr className="my-8 border-slate-200" />
                <InquiryForm type="capability" fallbackEmail={procurementEmail()} title="Request a tailored version" />
              </>
            ) : (
              <InquiryForm type="capability" fallbackEmail={procurementEmail()} title="Request the capability statement" />
            )}
          </div>
        </div>
      </section>
    </>
  );
}
