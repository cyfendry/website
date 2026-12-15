import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/ui";
import AssessmentExplorer from "@/components/AssessmentExplorer";
import { assessments } from "@/lib/assessments";
import { serviceHref, services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Readiness Assessments",
  description: "Readiness assessments from Cyfendry: AI readiness, compliance and audit readiness, security program, AI governance and security, authorization and modernization.",
  alternates: { canonical: "/services/readiness-assessments" },
};

const steps = [
  { title: "Scope", body: "Agree on the outcome, the framework if there is one, and what is in and out of scope." },
  { title: "Review", body: "Interviews, document review and testing where it matters, with as little disruption as possible." },
  { title: "Report", body: "Prioritized findings in plain language, with owners and a realistic sequence." },
  { title: "Roadmap", body: "A plan you can act on yourself, or with us." },
];

export default function ReadinessPage() {
  const serviceLinks = Object.fromEntries(services.map((s) => [s.slug, { href: serviceHref(s), name: s.name }]));
  return (
    <>
      <PageHero
        title="Know where you *stand*"
        intro="Before you invest, find out what is ready, what isn't and what to do first. Each readiness assessment starts from the outcome you're after and ends with a plan."
        crumbs={[{ label: "Services", href: "/services" }, { label: "Readiness Assessments" }]}
      />
      <section className="py-16 lg:py-24">
        <div className="container-site">
          <AssessmentExplorer items={assessments} serviceLinks={serviceLinks} />
        </div>
      </section>
      <section className="bg-chalk py-20 lg:py-28">
        <div className="container-site">
          <h2 className="type-h2">How an assessment works</h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, n) => (
              <li key={s.title} className="border-t-2 border-carbon pt-5">
                <span className="font-serif text-4xl italic text-teal-700" aria-hidden="true">{n + 1}</span>
                <h3 className="mt-3 text-xl font-medium">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-graphite-600">{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-12 max-w-3xl text-sm text-graphite-600">Readiness assessments prepare you for an audit, certification or authorization. Independent auditors and assessors perform the attestation itself.</p>
        </div>
      </section>
      <CtaBand title="Not sure which one you need?" body="Tell us what you're trying to achieve and we'll suggest where to start." />
    </>
  );
}
