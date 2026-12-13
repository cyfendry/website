import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import InquiryForm from "@/components/InquiryForm";
import { company, publishedIdentifiers } from "@/lib/company";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Cyfendry Group about government requirements, capability briefings, teaming and partnerships.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Cyfendry Group" intro="We welcome inquiries from contracting officers, program managers, procurement teams, prime contractors and prospective teaming partners." crumbs={[{ label: "Contact" }]} />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <aside className="space-y-8 lg:col-span-4">
            <div>
              <h2 className="mb-1.5 text-sm font-medium text-graphite-500">Email</h2>
              <a href={`mailto:${company.email}`} className="text-lg font-semibold text-carbon hover:text-teal-700">{company.email}</a>
            </div>
            <div>
              <h2 className="mb-1.5 text-sm font-medium text-graphite-500">Phone</h2>
              <a href={company.phoneHref} className="text-lg font-semibold text-carbon hover:text-teal-700">{company.phone}</a>
            </div>
            <div>
              <h2 className="mb-1.5 text-sm font-medium text-graphite-500">Headquarters</h2>
              <p className="text-lg text-carbon">{company.headquarters}</p>
            </div>
            <div className="border-t border-carbon/10 pt-6">
              <h2 className="mb-1.5 text-sm font-medium text-graphite-500">Direct routes</h2>
              <ul className="space-y-2 text-[15px]">
                <li><Link href="/government-contracting/procurement-contact" className="text-carbon hover:text-teal-700">Procurement inquiries &amp; RFIs</Link></li>
                <li><Link href="/partner-with-us/teaming" className="text-carbon hover:text-teal-700">Teaming opportunities</Link></li>
                <li><Link href="/government-contracting/capability-statement" className="text-carbon hover:text-teal-700">Capability statement</Link></li>
                <li><Link href="/careers" className="text-carbon hover:text-teal-700">Careers</Link></li>
              </ul>
            </div>
            <dl className="space-y-1 border-t border-carbon/10 pt-6 text-sm">
              {publishedIdentifiers().map((i) => (
                <div key={i.label} className="flex gap-2"><dt className="text-graphite-500">{i.label}:</dt><dd className="font-mono text-carbon">{i.value}</dd></div>
              ))}
            </dl>
          </aside>
          <div className="bg-chalk p-6 sm:p-8 lg:col-span-7 lg:col-start-6">
            <InquiryForm type="contact" fallbackEmail={company.email} title="Send an inquiry" />
          </div>
        </div>
      </section>
    </>
  );
}
