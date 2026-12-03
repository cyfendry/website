import type { Metadata } from "next";
import { CheckList, PageHero } from "@/components/ui";
import InquiryForm from "@/components/InquiryForm";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "Careers",
  description: "Careers at Cyfendry Group: cybersecurity, risk and compliance, IT, AI governance and program management roles supporting government programs.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Do mission-focused work with a disciplined team" intro="Cyfendry staffs government programs with practitioners who take pride in rigorous, standards-based work. Join our talent network to be considered for current and upcoming requirements." crumbs={[{ label: "Careers" }]} />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-semibold">How we hire</h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Many of our positions are tied to specific contracts and proposals. When we pursue a requirement, we identify qualified candidates for its labor categories — often before the award. Joining our talent network ensures you are considered when a matching role arises.
            </p>
            <h3 className="eyebrow mb-4 mt-10">Disciplines we recruit</h3>
            <CheckList items={["Cybersecurity, RMF and security control assessment", "Governance, risk and compliance", "IT program and project management", "Cloud governance and IT controls", "AI governance and data governance", "Technical writing, policy and process improvement"]} />
            <h3 className="eyebrow mb-4 mt-10">What we look for</h3>
            <CheckList items={["Relevant professional credentials and verifiable experience", "Ability to meet contract requirements, including any clearance or suitability requirements", "Clear written communication", "Commitment to accuracy and accountability"]} />
            <p className="mt-10 text-sm leading-relaxed text-slate-500">
              {company.legalName} is an equal opportunity employer. Employment decisions are made without regard to race, color, religion, sex, sexual orientation, gender identity, national origin, disability, veteran status or any other protected characteristic.
            </p>
          </div>
          <div className="bg-mist p-6 sm:p-8 lg:col-span-7 lg:col-start-6">
            <h2 className="text-2xl font-semibold">Join our talent network</h2>
            <p className="mb-6 mt-2 text-sm text-slate-600">There are no open positions posted at this time. Submissions are kept on file for upcoming requirements.</p>
            <InquiryForm type="careers" fallbackEmail={company.email} />
          </div>
        </div>
      </section>
    </>
  );
}
