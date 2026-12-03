import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Mission, Vision & Values",
  description: "The mission, vision and values of Cyfendry Group: integrity, precision, accountability and mission focus.",
  alternates: { canonical: "/about/mission-vision-values" },
};

const values = [
  { title: "Integrity", desc: "We hold ourselves to the highest standards of honesty and ethics in every engagement. We represent our capabilities accurately and we tell customers what they need to hear." },
  { title: "Precision", desc: "Technical and analytical rigor is central to our delivery. We verify, validate and document before we advise." },
  { title: "Accountability", desc: "We own outcomes, not just activities. Customers measure us on results that advance their mission objectives, and so do we." },
  { title: "Mission focus", desc: "Government work carries real stakes. We approach every project as an extension of the customer's mission responsibility." },
];

const principles = [
  { title: "Customer mission first", desc: "Every recommendation is tested against one question: does this serve the customer's mission?" },
  { title: "Credentialed delivery", desc: "Engagements are staffed with practitioners who hold relevant credentials and experience for the work." },
  { title: "Transparent communication", desc: "We communicate risk, progress and setbacks directly. Customers are informed, not surprised." },
  { title: "Continuous development", desc: "We invest in our people with structured learning and professional development so that our expertise stays current." },
];

export default function MissionPage() {
  return (
    <>
      <PageHero eyebrow="About" title="Mission, vision & values" crumbs={[{ label: "About", href: "/about" }, { label: "Mission, Vision & Values" }]} />
      <section className="py-16 lg:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div className="border-t-2 border-navy pt-6">
            <p className="eyebrow mb-4">Mission</p>
            <p className="font-display text-2xl font-medium leading-snug text-navy sm:text-3xl">
              To deliver rigorous cybersecurity, technology and mission support services that help government organizations protect their systems, govern new technology and execute their missions.
            </p>
          </div>
          <div className="border-t-2 border-teal pt-6">
            <p className="eyebrow mb-4">Vision</p>
            <p className="font-display text-2xl font-medium leading-snug text-navy sm:text-3xl">
              To be a trusted, mission-ready partner to government agencies and prime contractors — known for disciplined delivery and for doing exactly what we say we will do.
            </p>
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-navy py-16 lg:py-20">
        <div className="texture-facet absolute inset-0" aria-hidden="true" />
        <div className="container-site relative">
          <p className="eyebrow-dark mb-3">Values</p>
          <h2 className="text-3xl font-semibold text-white">What we hold ourselves to</h2>
          <div className="mt-10 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <div key={v.title} className="bg-navy p-7">
                <span className="font-mono text-xs text-teal-300">0{i + 1}</span>
                <h3 className="mt-3 text-xl font-semibold text-white">{v.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-300">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 lg:py-20">
        <div className="container-site">
          <h2 className="text-3xl font-semibold">Operating principles</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="border-t border-slate-300 pt-5">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
