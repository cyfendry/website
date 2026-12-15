import type { Metadata } from "next";
import { CheckList, PageHero } from "@/components/ui";
import InquiryForm from "@/components/InquiryForm";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "Careers",
  description: "Careers at Cyfendry, an AI, business and technology consulting company working across AI and data, modernization, cybersecurity, governance and professional education.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <PageHero title="Find your place at Cyfendry" intro="We're interested in people who ask good questions, enjoy solving difficult problems and care about the quality of their work. Join our talent network to be considered for current and upcoming roles." crumbs={[{ label: "Careers" }]} />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="type-h2">How we hire</h2>
            <p className="mt-4 leading-relaxed text-graphite-600">
              We hire around the work in front of us, so we often talk with people before a role is posted. Joining the talent network puts you in that conversation.
            </p>
            <h3 className="subhead mb-4 mt-10">Where you might fit</h3>
            <CheckList items={["AI strategy, agents and automation", "Data and AI governance", "Technology modernization and cloud", "Cybersecurity and resilience", "Governance, risk and compliance", "Training and instructional design", "Program and change management"]} />
            <h3 className="subhead mb-4 mt-10">What we look for</h3>
            <CheckList items={["Curiosity, and the habit of asking why", "Real depth in your field, and an appetite to keep learning", "Clear writing and plain speaking", "Care for accuracy and for the people you work with"]} />
            <p className="mt-10 text-sm leading-relaxed text-graphite-600">
              {company.shortName} is an equal opportunity employer. Employment decisions are made without regard to race, color, religion, sex, sexual orientation, gender identity, national origin, disability, veteran status or any other protected characteristic.
            </p>
          </div>
          <div className="bg-chalk p-6 sm:p-8 lg:col-span-7 lg:col-start-6">
            <h2 className="text-2xl font-medium">Join our talent network</h2>
            <p className="mb-6 mt-2 text-sm text-graphite-600">There are no open positions posted at this time. Submissions are kept on file for future roles.</p>
            <InquiryForm type="careers" />
          </div>
        </div>
      </section>
    </>
  );
}
