import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Mission, Vision & Values",
  description: "The mission, vision and values of Cyfendry: integrity, precision, accountability and resilience.",
  alternates: { canonical: "/about/mission-vision-values" },
};

const values = [
  { title: "Integrity", desc: "We describe our capabilities accurately and tell clients what they need to hear, including when it is not what they hoped." },
  { title: "Precision", desc: "We check our work against the source: the control, the artifact, the text of the framework." },
  { title: "Accountability", desc: "Each engagement has a named lead who owns the result and answers for it." },
  { title: "Resilience", desc: "We plan for the day a control fails as carefully as the day a system launches." },
];

const principles = [
  { title: "Client objectives first", desc: "We test each recommendation against what the client is trying to achieve." },
  { title: "Credentialed delivery", desc: "Engagements are staffed with practitioners who hold relevant credentials and experience for the work." },
  { title: "Transparent communication", desc: "We report risk, progress and setbacks as they happen." },
  { title: "Continuous development", desc: "Our people keep their credentials and training current, and Cyfendry Academy supports that." },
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
              To help organizations adopt new technology with the security, governance and evidence it needs from the start.
            </p>
          </div>
          <div className="border-t-2 border-teal pt-6">
            <h2 className="subhead mb-4 text-teal-700">Vision</h2>
            <p className="font-display text-2xl font-medium leading-snug text-carbon sm:text-3xl">
              To be the firm leaders call when a system has to be secure, governed and explainable, and to be known for doing what we said we would do.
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
