import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow, CheckList, CtaBand, PageHero } from "@/components/ui";
import { publishedLeaders, teamCredentials } from "@/lib/company";

export const metadata: Metadata = {
  title: "Leadership",
  description: "Who leads Cyfendry, how leadership stays involved in client work, and the professional credentials our team holds.",
  alternates: { canonical: "/about/leadership" },
};

export default function LeadershipPage() {
  const leaders = publishedLeaders();
  return (
    <>
      <PageHero title="Leadership" intro="Cyfendry is led by practitioners. Leadership is accountable for every engagement, from the accuracy of the proposal to the quality of the final deliverable." crumbs={[{ label: "About Us", href: "/about" }, { label: "Leadership" }]} />

      {leaders.length > 0 && (
        <section className="bg-carbon pb-20 lg:pb-28">
          <div className="container-site">
            <div className="flex flex-wrap items-end justify-between gap-6 border-t border-white/10 pt-12">
              <h2 className="type-h2 font-semibold text-white">Our leaders</h2>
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
                      <span className="text-2xl font-semibold text-white sm:text-[1.75rem]">{l.name}</span>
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

      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="type-h2 font-semibold">How leadership is involved in delivery</h2>
            <p className="mt-4 leading-relaxed text-graphite-600">
              Every engagement has a named Cyfendry lead who is accountable to the customer for scope, schedule, quality and communication. Leads are practitioners in the relevant discipline, not account managers.
            </p>
            <div className="mt-8">
              <CheckList
                items={[
                  "A named engagement lead with authority to resolve issues",
                  "Leadership review of proposals for accuracy of capability and staffing claims",
                  "Quality review of deliverables before submission to the customer",
                  "Named team members stay on the engagement unless you approve a change",
                  "Direct access to company leadership throughout the engagement",
                ]}
              />
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="bg-white p-7 ring-1 ring-carbon/10">
              <h2 className="subhead mb-3">Professional credentials</h2>
              <p className="leading-relaxed text-graphite-600">
                Credentials such as CISM and CISA belong to the people who earn them. We list them as individual qualifications, never as certifications of the firm.
              </p>
              {teamCredentials.published && (
                <>
                  <p className="mt-5 text-sm font-semibold text-carbon">Credentials held by members of the Cyfendry team</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {teamCredentials.items.map((c) => (
                      <li key={c} className="border border-carbon/15 px-2.5 py-1 font-mono text-xs text-carbon">{c}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
      <CtaBand title="Ask who would lead your engagement." body="We share the proposed team and their qualifications when we scope the work." primary={{ label: "Contact Us", href: "/contact" }} secondary={null} />
    </>
  );
}
