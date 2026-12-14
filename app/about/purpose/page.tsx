import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Our Purpose",
  description: "Cyfendry's mission, vision and values: what we work toward and how we behave on the way.",
  alternates: { canonical: "/about/purpose" },
};

const values = [
  { title: "Integrity", desc: "We describe what we do accurately and tell clients what they need to hear, including when it is not what they hoped." },
  { title: "Precision", desc: "We check our work against the source, whether that is the data, the requirement or the text of the regulation." },
  { title: "Accountability", desc: "Each engagement has a named lead who owns the result and answers for it." },
  { title: "Resilience", desc: "We plan for the day a control fails as carefully as the day a system launches." },
];

const principles = [
  { title: "Client objectives first", desc: "We test each recommendation against what the client is trying to achieve." },
  { title: "Expertise matched to the work", desc: "People join an engagement for what they know about the problem, not to fill a seat." },
  { title: "Transparent communication", desc: "We report risk, progress and setbacks as they happen." },
  { title: "Always learning", desc: "What technology can do keeps changing, so we keep investing in what our people know." },
];

export default function MissionPage() {
  return (
    <>
      <PageHero title="Our purpose" intro="What we are working toward, and how we behave on the way there." crumbs={[{ label: "About Us", href: "/about" }, { label: "Our Purpose" }]} />
      <section className="py-16 lg:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div className="border-t-2 border-carbon pt-6">
            <h2 className="subhead mb-4 text-teal-700">Mission</h2>
            <p className="text-2xl font-medium tracking-tight leading-snug text-carbon sm:text-3xl">
              To help organizations make change worth making: putting technology to work on what matters, with the expertise, security and governance to make it last.
            </p>
          </div>
          <div className="border-t-2 border-teal pt-6">
            <h2 className="subhead mb-4 text-teal-700">Vision</h2>
            <p className="text-2xl font-medium tracking-tight leading-snug text-carbon sm:text-3xl">
              To be the company leaders call when they want technology to do more for their business, and to be known for doing what we said we would do.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-carbon py-16 lg:py-20">
        <div className="container-site">
          <h2 className="type-h2 text-white">What we hold ourselves to</h2>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="border-t border-white/15 pt-6">
                <h3 className="text-xl font-medium text-white">{v.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-graphite-300">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 lg:py-20">
        <div className="container-site">
          <h2 className="type-h2">Operating principles</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="border-t border-carbon/15 pt-5">
                <h3 className="text-lg font-medium">{p.title}</h3>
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
