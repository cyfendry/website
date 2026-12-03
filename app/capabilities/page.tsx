import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { publishedCapabilities } from "@/lib/capabilities";

export const metadata: Metadata = {
  title: "Capabilities",
  description: "Cyfendry Group capabilities: cybersecurity, risk & compliance; IT & modernization; AI & data governance; and professional & mission support for government programs.",
  alternates: { canonical: "/capabilities" },
};

export default function CapabilitiesPage() {
  const caps = publishedCapabilities();
  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title="Capabilities aligned to government mission requirements"
        intro="Cyfendry organizes its work into four capability areas. Each is delivered with standards-based methods, practitioner leadership and the program discipline government customers expect."
        crumbs={[{ label: "Capabilities" }]}
      />
      <section className="py-20">
        <div className="container-site space-y-20">
          {caps.map((c) => (
            <article key={c.slug} id={c.slug} className="grid gap-10 border-t border-navy/15 pt-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="font-mono text-sm text-teal">{c.index}</span>
                <h2 className="mt-2 text-3xl font-semibold leading-tight">{c.name}</h2>
                <p className="mt-4 text-lg leading-relaxed text-slate-600">{c.summary}</p>
                <Link href={`/capabilities/${c.slug}`} className="btn-outline mt-7">
                  View {c.short} <Arrow />
                </Link>
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <h3 className="eyebrow mb-4">Areas of support</h3>
                <ul className="grid gap-x-8 sm:grid-cols-2">
                  {c.services.map((s) => (
                    <li key={s.name} className="border-b border-slate-200 py-3 text-[15px] text-navy">{s.name}</li>
                  ))}
                </ul>
                <p className="mt-5 text-sm text-slate-500">Reference frameworks: {c.frameworks.slice(0, 4).join(", ")}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-mist py-16">
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:items-center">
          <SectionHeading className="lg:col-span-7" eyebrow="A note on scope" title="We publish what we deliver." intro="Our capability descriptions reflect the work Cyfendry is prepared to perform. We will tell you directly if a requirement falls outside them, and we do not represent prior contract history we do not have." />
          <div className="lg:col-span-4 lg:col-start-9">
            <Link href="/government-contracting/naics-codes" className="link-arrow">See NAICS codes by capability <Arrow /></Link>
          </div>
        </div>
      </section>
      <CtaBand title="Request a capability briefing." primary={{ label: "Request a Briefing", href: "/contact" }} secondary={{ label: "Capability Statement", href: "/government-contracting/capability-statement" }} />
    </>
  );
}
