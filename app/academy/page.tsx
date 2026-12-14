import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, CtaBand, PageHero } from "@/components/ui";
import { publishedPrograms } from "@/lib/academy";
import Photo from "@/components/Photo";

export const metadata: Metadata = {
  title: "Cyfendry Academy",
  description: "Cyfendry Academy: workforce training on AI agents and AI governance, professional certification preparation and corporate training.",
  alternates: { canonical: "/academy" },
};

export default function AcademyPage() {
  return (
    <>
      <PageHero
        title="Cyfendry Academy"
        intro="Workforce training on AI agents and AI governance, certification preparation and corporate training, so the people using new technology can govern and secure it too."
        crumbs={[{ label: "About Us", href: "/about" }, { label: "Cyfendry Academy" }]}
      >
        <Link href="/contact" className="btn bg-teal text-carbon hover:bg-teal-400">Ask about training <Arrow /></Link>
      </PageHero>
      <Photo src="/images/training-room.jpg" alt="A training session in a classroom" position="50% 55%" />
      <section className="bg-chalk py-20 lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <p className="type-h2 font-display font-semibold text-carbon lg:col-span-5">Technology only moves as fast as the people who use it.</p>
          <div className="space-y-5 text-lg leading-relaxed text-graphite-600 lg:col-span-6 lg:col-start-7">
            <p>
              Cyfendry Academy is the education practice of Cyfendry Group. It draws on the same expertise as our advisory work in cybersecurity, governance and AI, and turns it into training teams can apply on the job.
            </p>
            <p>
              We deliver training for organizations and their teams, and as part of contracts where a program calls for it. Content is tailored to your systems, policies and roles rather than delivered off the shelf.
            </p>
          </div>
        </div>
      </section>
      <section className="py-20 lg:py-28">
        <div className="container-site">
          <h2 className="type-h2 font-semibold">Program areas</h2>
          <ul className="mt-12">
            {publishedPrograms().map((p) => (
              <li key={p.name} className="grid gap-3 border-t border-carbon/15 py-8 md:grid-cols-12 md:gap-8">
                <h3 className="text-2xl font-semibold leading-snug md:col-span-5">{p.name}</h3>
                <div className="md:col-span-6 md:col-start-7">
                  <p className="text-lg leading-relaxed text-graphite-600">{p.detail}</p>
                  <p className="mt-2 text-sm text-graphite-500">For: {p.audience}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-[64ch] text-graphite-600">
            Formats, schedules and availability are arranged with each organization. <Link href="/contact" className="font-semibold text-teal-700 underline underline-offset-2">Contact us</Link> to discuss what your team needs.
          </p>
        </div>
      </section>
      <CtaBand title="Build capability that lasts." body="Tell us about your team and what it needs to learn. We aim to respond within two business days." primary={{ label: "Ask about training", href: "/contact" }} />
    </>
  );
}
