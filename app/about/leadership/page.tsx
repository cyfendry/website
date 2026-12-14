import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow, CheckList, CtaBand, PageHero } from "@/components/ui";
import { publishedLeaders } from "@/lib/company";

export const metadata: Metadata = {
  title: "Leadership",
  description: "Who leads Cyfendry and how leadership stays close to client work.",
  alternates: { canonical: "/about/leadership" },
};

export default function LeadershipPage() {
  const leaders = publishedLeaders();
  return (
    <>
      <PageHero title="Our leadership" intro="Cyfendry is led by practitioners who stay close to the work, from the first conversation to the final deliverable." crumbs={[{ label: "About Us", href: "/about" }, { label: "Leadership" }]} />

      {leaders.length > 0 && (
        <section className="bg-carbon pb-20 lg:pb-28">
          <div className="container-site">
            <div className="flex flex-wrap items-end justify-between gap-6 border-t border-white/10 pt-12">
              <h2 className="type-h2 text-white">Our leaders</h2>
              <Link href="/contact" className="link-arrow-dark text-base">Contact us <Arrow /></Link>
            </div>
            <ul className="mt-12 grid gap-x-10 gap-y-12 lg:grid-cols-2">
              {leaders.map((l) => (
                <li key={l.slug}>
                  <Link href={`/about/leadership/${l.slug}`} className="group grid grid-cols-[minmax(0,10rem)_1fr] gap-6 sm:grid-cols-[minmax(0,15rem)_1fr]">
                    <span className="relative block aspect-[3/4] overflow-hidden bg-carbon-700">
                      <Image src={l.photo} alt={`Portrait of ${l.name}`} fill sizes="(min-width: 640px) 240px, 160px" className="object-cover object-top grayscale transition-transform duration-slow group-hover:scale-[1.02]" />
                    </span>
                    <span className="flex flex-col py-1">
                      <span className="text-2xl font-medium text-white sm:text-[1.75rem]">{l.name}</span>
                      <span className="mt-3 text-graphite-300">{l.title}</span>
                      <span className="link-arrow-dark mt-auto pt-6 text-base">View profile <Arrow /></span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="py-16 lg:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <h2 className="type-h2 lg:col-span-5">Leadership close to the work</h2>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-lg leading-relaxed text-graphite-600">
              Every engagement has a named lead who is accountable for scope, schedule, quality and communication. Leads know the discipline inside out; they are not account managers.
            </p>
            <div className="mt-8">
              <CheckList
                items={[
                  "A named lead with the authority to make decisions",
                  "Quality review before anything reaches you",
                  "The team you meet is the team that does the work",
                  "Direct access to company leadership throughout",
                ]}
              />
            </div>
          </div>
        </div>
      </section>
      <CtaBand title="Ask who would lead your work" body="We introduce the proposed team when we scope the work together." primary={{ label: "Contact Us", href: "/contact" }} secondary={null} />
    </>
  );
}
