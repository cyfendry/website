import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, CtaBand, PageHero } from "@/components/ui";
import { company, divisions } from "@/lib/company";
import { publishedCapabilities } from "@/lib/capabilities";

export const metadata: Metadata = {
  title: "About Us",
  description: "Cyfendry Group LLC is a Dallas-based technology and professional services firm working across cybersecurity, governance, artificial intelligence and modernization for commercial and public-sector organizations.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="Our company" intro="Cyfendry is a technology and professional services firm at the intersection of technology, intelligence, security and trust." crumbs={[{ label: "About" }]} />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="prose-site lg:col-span-7">
            <p className="!text-xl !leading-relaxed !text-carbon">
              Cyfendry was founded on a simple belief: organizations should not have to choose between moving forward and staying secure. Progress without compromise.
            </p>
            <p>
              We work with commercial organizations and with federal, state and local government, directly and alongside prime contractors and technology partners. The questions are similar in both worlds: how to adopt new technology, govern it with evidence and protect what matters. </p>
            <p>
              We keep our scope deliberate. Cyfendry concentrates on four capabilities, delivers them through practitioners with relevant professional credentials, and describes what we do accurately, including where a requirement falls outside it. </p>
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <dl className="divide-y divide-carbon/10 border-y border-carbon/10 text-[15px]">
              {[
                ["Legal entity", company.legalName],
                ["Headquarters", company.headquarters],
                ["Brands", `Cyfendry · ${divisions.crestwell.name}`],
                ["Focus", "Cybersecurity, governance, AI and technology modernization"],
                ["Serving", "Commercial and public sector"],
                ["Tagline", company.tagline],
              ].map(([k, v]) => (
                <div key={k} className="py-3.5">
                  <dt className="text-sm text-graphite-500">{k}</dt>
                  <dd className="mt-1 font-semibold text-carbon">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>
      <section className="border-t border-carbon/10 bg-chalk py-16 lg:py-20">
        <div className="container-site">
          <h2 className="type-h2 font-semibold">What we do</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {publishedCapabilities().map((c) => (
              <Link key={c.slug} href={`/capabilities/${c.slug}`} className="group border-t-2 border-carbon pt-5 transition-colors hover:border-teal-700">
                <h3 className="text-lg font-semibold transition-colors group-hover:text-teal-700">{c.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-graphite-600">{c.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-x-10 gap-y-2 md:grid-cols-2">
          {[
            ["/about/leadership", "Leadership", "How engagements are led and how we keep individual credentials distinct from company qualifications."],
            ["/academy", "Cyfendry Academy", "Workforce development, professional education and corporate training."],
            ["/about/mission-vision-values", "Mission, Vision & Values", "The principles that guide how we work with clients and partners."],
            ["/about/operating-divisions", "Operating Divisions", "Cyfendry Group LLC operates the Cyfendry and Crestwell Services brands."],
          ].map(([href, t, d]) => (
            <Link key={href} href={href} className="group border-t border-carbon/15 py-6 transition-colors hover:border-carbon/40">
              <h2 className="text-xl font-semibold transition-colors group-hover:text-teal-700">{t}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-graphite-600">{d}</p>
              <span className="link-arrow mt-4">Read more <Arrow /></span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
