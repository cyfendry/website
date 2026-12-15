import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow, CtaBand, PageHero } from "@/components/ui";
import { industries, industryHref } from "@/lib/industries";

export const metadata: Metadata = {
  title: "Industries",
  description: "How Cyfendry applies AI, business and technology consulting to financial services, healthcare, higher education, manufacturing, technology and professional services, and to the public sector.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        title="Industries"
        intro="Every industry is putting AI to work under its own rules, risks and pressures. We bring the same expertise in AI, modernization, security, governance and skills, shaped to the realities of yours."
        crumbs={[{ label: "Industries" }]}
      />
      <section className="py-20 lg:py-28">
        <div className="container-site grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => (
            <Link key={i.slug} href={industryHref(i)} className="group block">
              <span className="relative block aspect-[4/3] overflow-hidden bg-carbon-700">
                <Image src={i.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover grayscale transition-transform duration-700 group-hover:scale-[1.03]" />
              </span>
              <h2 className="mt-6 text-[1.75rem] font-medium tracking-tight transition-colors group-hover:text-teal-700">{i.name}</h2>
              <p className="mt-2 text-lg leading-relaxed text-graphite-600">{i.menuLine}</p>
              <span className="link-arrow mt-4">Explore <span className="sr-only">{i.name}</span> <Arrow /></span>
            </Link>
          ))}
        </div>
      </section>
      <section className="on-dark bg-carbon py-20 lg:py-24">
        <div className="container-site grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">Public Sector</p>
            <h2 className="type-h2 mt-4 text-white">Better technology for the <em className="hl">public good</em></h2>
            <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-graphite-300">Federal, state and local government, with procurement and teaming in one place.</p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:justify-self-end">
            <Link href="/public-sector" className="btn-lum">Explore Public Sector <Arrow /></Link>
          </div>
        </div>
      </section>
      <CtaBand title="Don't see your industry?" body="The questions are often the same: where AI should do real work, what to modernize first and how to keep it secure. Tell us about yours." />
    </>
  );
}
