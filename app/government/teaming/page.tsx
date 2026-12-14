import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, CheckList, PageHero } from "@/components/ui";
import InquiryForm from "@/components/InquiryForm";
import { serviceHref, services } from "@/lib/services";
import { missionSupport } from "@/lib/public-sector";

export const metadata: Metadata = {
  title: "Teaming & Subcontracting",
  description:
    "Teaming and subcontracting with Cyfendry on government programs in AI and data, technology modernization, cybersecurity, governance and training.",
  alternates: { canonical: "/government/teaming" },
};

const arrangements = [
  {
    title: "Teaming",
    detail:
      "Joint pursuit of a requirement under a teaming agreement. We lead where the work fits our services and contribute specialist expertise where another company leads. Roles and workshare are agreed in writing before submission.",
  },
  {
    title: "Subcontracting",
    detail:
      "A defined workstream under a subcontract, with clear deliverables, acceptance criteria and reporting from day one.",
  },
];

const steps = [
  { step: "Share the opportunity", detail: "The requirement, the vehicle, the timeline and the roles you have in mind." },
  { step: "Talk about fit", detail: "We'll tell you plainly whether, and where, our expertise strengthens the solution." },
  { step: "Put it in writing", detail: "A mutual NDA, then a teaming agreement or subcontract that sets out roles and workshare." },
  { step: "Pursue and deliver", detail: "Solution, staffing and pricing through submission, then delivery against the agreed scope." },
];

export default function TeamingPage() {
  return (
    <>
      <PageHero
        title="Teaming & subcontracting"
        intro="Some programs need more than one company's expertise. We build teams around the requirement, leading where the work fits our services and joining others where our expertise makes their solution stronger."
        crumbs={[
          { label: "Who We Serve", href: "/who-we-serve" },
          { label: "Government & Public Services", href: "/government" },
          { label: "Teaming & Subcontracting" },
        ]}
      >
        <a href="#start" className="btn-lum">
          Share an opportunity <Arrow />
        </a>
      </PageHero>

      <section className="py-20 lg:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="type-h2">Two ways to work together</h2>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7">
            {arrangements.map((a) => (
              <div key={a.title} className="border-t-2 border-carbon pt-6">
                <h3 className="text-2xl font-medium">{a.title}</h3>
                <p className="mt-3 leading-relaxed text-graphite-600">{a.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-chalk py-20 lg:py-24">
        <div className="container-site">
          <h2 className="type-h2 max-w-[22ch]">What we bring to a team</h2>
          <ul className="mt-12 grid gap-x-12 md:grid-cols-2">
            {services.map((s) => (
              <li key={s.slug} className="border-t border-carbon/15">
                <Link href={serviceHref(s)} className="group flex items-start justify-between gap-6 py-6">
                  <span>
                    <span className="block text-xl font-medium text-carbon transition-colors group-hover:text-teal-700">{s.name}</span>
                    <span className="mt-2 block leading-relaxed text-graphite-600">{s.forPublic}</span>
                  </span>
                  <Arrow className="arrow-nudge mt-2 h-4 w-4 shrink-0 text-carbon" />
                </Link>
              </li>
            ))}
            <li className="border-t border-carbon/15">
              <Link href="/government/mission-support" className="group flex items-start justify-between gap-6 py-6">
                <span>
                  <span className="block text-xl font-medium text-carbon transition-colors group-hover:text-teal-700">Mission Support</span>
                  <span className="mt-2 block leading-relaxed text-graphite-600">{missionSupport.summary}</span>
                </span>
                <Arrow className="arrow-nudge mt-2 h-4 w-4 shrink-0 text-carbon" />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="on-dark bg-carbon py-20 lg:py-24">
        <div className="container-site">
          <h2 className="type-h2 text-white">How it works</h2>
          <ol className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.step} className="border-t border-white/20 pt-6">
                <span className="text-sm font-semibold text-teal-300">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-lg font-medium text-white">{s.step}</h3>
                <p className="mt-2 leading-relaxed text-graphite-300">{s.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="start" className="scroll-mt-8 py-20 lg:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="type-h2">Share an opportunity</h2>
            <p className="mt-4 leading-relaxed text-graphite-600">
              Send what you can at this stage. Please hold back proprietary or source-selection information until an NDA is in place.
            </p>
            <h3 className="subhead mb-4 mt-10">The ground rules</h3>
            <CheckList
              items={[
                "Mutual NDA before proprietary information is exchanged",
                "Roles and workshare agreed in writing",
                "Compliance with limitations on subcontracting and flow-down clauses",
                "Each team member's capabilities represented accurately",
              ]}
            />
          </div>
          <div className="bg-chalk p-6 sm:p-8 lg:col-span-7 lg:col-start-6">
            <InquiryForm type="teaming" title="Teaming inquiry" />
          </div>
        </div>
      </section>
    </>
  );
}
