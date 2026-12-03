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
      <PageHero eyebrow="About" title="Built for the mission." intro="Cyfendry Group is a government technology and professional services company focused on cybersecurity, information technology, AI governance and mission support." crumbs={[{ label: "About" }]} />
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
            <dl className="divide-y divide-slate-200 border-y border-slate-200 text-[15px]">
              {[
                ["Legal entity", company.legalName],
                ["Headquarters", company.headquarters],
                ["Brands", `Cyfendry · ${divisions.crestwell.name}`],
                ["Focus", "Government technology, cybersecurity & mission support"],
                ["Tagline", company.tagline],
              ].map(([k, v]) => (
                <div key={k} className="py-3.5">
                  <dt className="text-xs uppercase tracking-wider text-slate-500">{k}</dt>
                  <dd className="mt-1 font-semibold text-navy">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>
      <section className="border-t border-slate-200 bg-mist py-16 lg:py-20">
        <div className="container-site">
          <h2 className="text-3xl font-semibold">What we do</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {publishedCapabilities().map((c) => (
              <Link key={c.slug} href={`/capabilities/${c.slug}`} className="group border-t-2 border-navy pt-5 hover:border-teal">
                <span className="font-mono text-xs text-teal">{c.index}</span>
                <h3 className="mt-2 text-lg font-semibold group-hover:text-teal">{c.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{c.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-px bg-slate-200 md:grid-cols-3">
          {[
            ["/about/leadership", "Leadership", "How engagements are led and how we keep individual credentials distinct from company qualifications."],
            ["/about/mission-vision-values", "Mission, Vision & Values", "The principles that guide how we work with government customers and partners."],
            ["/about/operating-divisions", "Operating Divisions", "Cyfendry Group LLC operates the Cyfendry and Crestwell Services brands."],
          ].map(([href, t, d]) => (
            <Link key={href} href={href} className="group bg-white p-8">
              <h2 className="text-xl font-semibold group-hover:text-teal">{t}</h2>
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
