import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, CtaBand, PageHero } from "@/components/ui";
import { company } from "@/lib/company";
import { publishedCapabilities } from "@/lib/capabilities";
import Photo from "@/components/Photo";

export const metadata: Metadata = {
  title: "About Us",
  description: "Cyfendry is a Dallas-based technology and professional services firm working across cybersecurity, governance, artificial intelligence and modernization for commercial and public-sector organizations.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="Our company" intro="Cyfendry is a technology firm working across cybersecurity, governance, AI and modernization for commercial companies and public-sector agencies." crumbs={[{ label: "About" }]} />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="prose-site lg:col-span-7">
            <p className="!text-xl !leading-relaxed !text-carbon">
              Cyfendry was founded on a practical observation: the conflict between speed and security usually comes from decisions made too late. Security added after launch, or AI policy written after the tools are in use, costs more and protects less. We work early, while those decisions are still inexpensive to get right.
            </p>
            <p>
              We work with commercial organizations and with federal, state and local government, directly and alongside prime contractors and technology partners. The questions are similar in both: is this system secure, who owns the risk, and can we show it? </p>
            <p>
              We keep our scope deliberate. Cyfendry concentrates on four practices, staffs them with credentialed practitioners, and says plainly when a requirement falls outside them. </p>
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <dl className="divide-y divide-carbon/10 border-y border-carbon/10 text-[15px]">
              {[
                ["Headquarters", company.headquarters],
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
      <Photo src="/images/team-working-session.jpg" alt="A team working together around a table" position="50% 45%" />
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
            ["/about/leadership", "Leadership", "Who leads Cyfendry and how leadership stays involved in client work."],
            ["/academy", "Cyfendry Academy", "Training in AI agents, AI governance and professional certifications."],
            ["/about/mission-vision-values", "Mission, Vision & Values", "What we are working toward and the standards we hold ourselves to."],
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
