import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Mission, Vision & Values",
  description: "The mission, vision and values of Cyfendry Group: integrity, precision, accountability and resilience.",
  alternates: { canonical: "/about/mission-vision-values" },
};

const values = [
  { title: "Integrity", desc: "We hold ourselves to the highest standards of honesty and ethics in every engagement. We represent our capabilities accurately and we tell customers what they need to hear." },
  { title: "Precision", desc: "Technical and analytical rigor is central to our delivery. We verify, validate and document before we advise." },
  { title: "Accountability", desc: "We own outcomes, not just activities. Clients measure us on results that advance their objectives, and so do we." },
  { title: "Resilience", desc: "The work we support carries real stakes. We design for the day something goes wrong, not only the day it goes live." },
];

const principles = [
  { title: "Client objectives first", desc: "Every recommendation is tested against one question: does this serve what the client is trying to achieve?" },
  { title: "Credentialed delivery", desc: "Engagements are staffed with practitioners who hold relevant credentials and experience for the work." },
  { title: "Transparent communication", desc: "We communicate risk, progress and setbacks directly. Customers are informed, not surprised." },
  { title: "Continuous development", desc: "We invest in our people with structured learning and professional development so that our expertise stays current." },
];

export default function MissionPage() {
  return (
    <>
      <PageHero title="Mission, vision & values" crumbs={[{ label: "About Us", href: "/about" }, { label: "Mission, Vision & Values" }]} />
      <section className="py-16 lg:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div className="border-t-2 border-carbon pt-6">
            <h2 className="subhead mb-4 text-teal-700">Mission</h2>
            <p className="font-display text-2xl font-medium leading-snug text-carbon sm:text-3xl">
              To help organizations adopt new technology, govern it with evidence and protect what matters, so progress never comes at the expense of trust.
            </p>
          </div>
          <div className="border-t-2 border-teal pt-6">
            <h2 className="subhead mb-4 text-teal-700">Vision</h2>
            <p className="font-display text-2xl font-medium leading-snug text-carbon sm:text-3xl">
              To be the firm leaders call when technology, security and intelligence have to work together, known for disciplined delivery and for doing exactly what we say we will do.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-carbon py-16 lg:py-20">
        <div className="container-site">
          <h2 className="type-h2 font-semibold text-white">What we hold ourselves to</h2>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="border-t border-white/15 pt-6">
                <h3 className="text-xl font-semibold text-white">{v.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-graphite-300">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 lg:py-20">
        <div className="container-site">
          <h2 className="type-h2 font-semibold">Operating principles</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="border-t border-carbon/15 pt-5">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-graphite-600">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
