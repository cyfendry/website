import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import InquiryForm from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "Procurement Inquiries",
  description: "Contact Cyfendry about RFIs, sources-sought notices, solicitations and capability briefings.",
  alternates: { canonical: "/government/procurement" },
};

export default function ProcurementPage() {
  return (
    <>
      <PageHero title="Procurement inquiries" intro="For contracting officers, contract specialists and program offices. Send RFIs, sources-sought notices and solicitations to our government team, or ask for a capability briefing." crumbs={[{ label: "Who We Serve", href: "/who-we-serve" }, { label: "Government & Public Services", href: "/government" }, { label: "Procurement Inquiries" }]} />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <h2 className="type-h3">What to include</h2>
            <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-graphite-600">
              <li>The agency or program office and your role</li>
              <li>The notice type: RFI, sources-sought or solicitation</li>
              <li>The solicitation number and response date, if available</li>
              <li>A short summary of the requirement</li>
            </ul>
            <p className="mt-8 border-t border-carbon/15 pt-6 text-sm leading-relaxed text-graphite-600">
              Putting a team together? See <Link href="/government/teaming" className="text-teal-700 underline underline-offset-2 hover:text-carbon">teaming and subcontracting</Link>.
            </p>
          </aside>
          <div className="bg-chalk p-6 sm:p-8 lg:col-span-7 lg:col-start-6">
            <InquiryForm type="procurement" title="Procurement inquiry" />
          </div>
        </div>
      </section>
    </>
  );
}
