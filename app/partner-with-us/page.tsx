import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, CheckList, PageHero } from "@/components/ui";
import InquiryForm from "@/components/InquiryForm";
import { partnerPaths } from "@/lib/partners";
import { procurementEmail } from "@/lib/company";

export const metadata: Metadata = {
  title: "Partner With Us",
  description: "Teaming, subcontracting and strategic partnership opportunities with Cyfendry Group for government cybersecurity, IT, AI governance and mission support requirements.",
  alternates: { canonical: "/partner-with-us" },
};

export default function PartnerPage() {
  return (
    <>
      <PageHero
        eyebrow="Partner With Us"
        title="Teaming and partnership for government requirements"
        intro="Cyfendry Group partners with prime contractors and complementary firms where our capabilities strengthen the solution and our capacity supports performance."
        crumbs={[{ label: "Partner With Us" }]}
      />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-px bg-slate-200 md:grid-cols-3">
          {partnerPaths.map((p) => (
            <Link key={p.slug} href={`/partner-with-us/${p.slug}`} className="group flex flex-col bg-white p-8">
              <h2 className="text-2xl font-semibold group-hover:text-teal">{p.name}</h2>
              <p className="mt-3 flex-1 leading-relaxed text-slate-600">{p.summary}</p>
              <span className="link-arrow mt-6">Learn more <Arrow /></span>
            </Link>
          ))}
        </div>
      </section>
      <section className="border-t border-slate-200 bg-mist py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-3xl font-semibold leading-tight">What partners can expect</h2>
            <div className="mt-6">
              <CheckList
                items={[
                  "A clear answer on fit, typically within a few business days",
                  "Mutual NDA before proprietary information is exchanged",
                  "Defined roles and workshare in a written teaming agreement",
                  "Compliance with limitations on subcontracting and flow-down clauses",
                  "Accurate representation of our capabilities in proposals",
                ]}
              />
            </div>
          </div>
          <div className="bg-white p-6 sm:p-8 lg:col-span-7 lg:col-start-6">
            <InquiryForm type="teaming" fallbackEmail={procurementEmail()} title="Share an opportunity" />
          </div>
        </div>
      </section>
    </>
  );
}
