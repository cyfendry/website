import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, CtaBand, PageHero } from "@/components/ui";
import { company, divisions } from "@/lib/company";
import { publishedCapabilities } from "@/lib/capabilities";

export const metadata: Metadata = {
  title: "About Cyfendry Group",
  description: "Cyfendry Group LLC is a Dallas-based government technology and professional services company providing cybersecurity, IT, AI governance and mission support.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="Built for the mission." intro="Cyfendry Group is a government technology and professional services company focused on cybersecurity, information technology, AI governance and mission support." crumbs={[{ label: "About" }]} />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="prose-site lg:col-span-7">
            <p className="!text-xl !leading-relaxed !text-navy">
              Cyfendry was founded on the belief that focused, disciplined firms can deliver high-quality cybersecurity, technology and advisory work to the agencies and programs that need it most.
            </p>
            <p>
              We serve federal civilian, defense, and state and local government customers directly and as a partner to prime contractors. Our work centers on the requirements that define modern government operations: protecting information systems, governing new technology such as AI, modernizing IT responsibly and keeping programs on course.
            </p>
            <p>
              We keep our scope deliberate. Cyfendry concentrates on four capability areas, delivers them through practitioners with relevant professional credentials, and describes what we do accurately — including what we do not do. That discipline is what makes us a reliable teaming partner and a straightforward contractor to work with.
            </p>
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <dl className="divide-y divide-navy/10 border-y border-navy/10 text-[15px]">
              {[
                ["Legal entity", company.legalName],
                ["Headquarters", company.headquarters],
                ["Brands", `Cyfendry · ${divisions.crestwell.name}`],
                ["Focus", "Government technology, cybersecurity & mission support"],
                ["Tagline", company.tagline],
              ].map(([k, v]) => (
                <div key={k} className="py-3.5">
                  <dt className="text-sm text-slate-500">{k}</dt>
                  <dd className="mt-1 font-semibold text-navy">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>
      <section className="border-t border-navy/10 bg-mist py-16 lg:py-20">
        <div className="container-site">
          <h2 className="type-h2 font-semibold">What we do</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {publishedCapabilities().map((c) => (
              <Link key={c.slug} href={`/capabilities/${c.slug}`} className="group border-t-2 border-navy pt-5 transition-colors hover:border-teal">
                <h3 className="text-lg font-semibold transition-colors group-hover:text-teal">{c.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{c.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-x-10 gap-y-2 md:grid-cols-3">
          {[
            ["/about/leadership", "Leadership", "How engagements are led and how we keep individual credentials distinct from company qualifications."],
            ["/about/mission-vision-values", "Mission, Vision & Values", "The principles that guide how we work with government customers and partners."],
            ["/about/operating-divisions", "Operating Divisions", "Cyfendry Group LLC operates the Cyfendry and Crestwell Services brands."],
          ].map(([href, t, d]) => (
            <Link key={href} href={href} className="group border-t border-navy/15 py-6 transition-colors hover:border-navy/40">
              <h2 className="text-xl font-semibold transition-colors group-hover:text-teal">{t}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{d}</p>
              <span className="link-arrow mt-4">Read more <Arrow /></span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
