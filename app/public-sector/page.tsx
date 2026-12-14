import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow, PageHero } from "@/components/ui";
import Photo from "@/components/Photo";
import { marketHref, publicMarkets } from "@/lib/markets";
import { missionSupport } from "@/lib/public-sector";
import { getService, serviceHref } from "@/lib/services";

export const metadata: Metadata = {
  title: "Public Sector",
  description:
    "Cyfendry brings expertise in AI, modernization, cybersecurity, governance and workforce development to federal, state and local government.",
  alternates: { canonical: "/public-sector" },
};

/** What public institutions are working toward, and the service that helps. */
const objectives = [
  { title: "Modernization", slug: "technology-modernization" },
  { title: "Responsible AI in public service", slug: "ai-data" },
  { title: "Security", slug: "cybersecurity-resilience" },
  { title: "Institutional performance", slug: "governance-risk-compliance" },
  { title: "Workforce capability", slug: "professional-education" },
];

export default function PublicSectorPage() {
  return (
    <>
      <PageHero
        title="Better technology for the *public good*"
        intro="The institutions we depend on have an extraordinary responsibility to get technology right. Cyfendry brings expertise in AI, modernization, cybersecurity, governance and workforce development to the challenges of public service."
        crumbs={[{ label: "Who We Serve", href: "/who-we-serve" }, { label: "Public Sector" }]}
        visual={
          <Photo
            src="/images/public-columns.jpg"
            alt="Classical columns on a public building"
            className="aspect-[4/3] lg:aspect-[4/5]"
            position="50% 35%"
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
        }
      >
        <a href="#capabilities" className="link-arrow-dark text-base">
          Explore our capabilities <Arrow />
        </a>
      </PageHero>

      <section id="capabilities" className="scroll-mt-8 py-20 lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="type-h2">How we help public institutions</h2>
            <p className="mt-5 text-lg leading-relaxed text-graphite-600">
              Five services, applied to what public organizations are working toward.
            </p>
          </div>
          <ul className="lg:col-span-7 lg:col-start-6">
            {objectives.map((o) => {
              const s = getService(o.slug);
              if (!s) return null;
              return (
                <li key={o.slug} className="border-t border-carbon/15 last:border-b">
                  <Link href={serviceHref(s)} className="group grid gap-2 py-7 sm:grid-cols-12 sm:gap-6">
                    <span className="text-xl font-medium text-carbon transition-colors group-hover:text-teal-700 sm:col-span-5">{o.title}</span>
                    <span className="sm:col-span-7">
                      <span className="block leading-relaxed text-graphite-600">{s.forPublic}</span>
                      <span className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-teal-700">
                        {s.name} <Arrow className="arrow-nudge h-3.5 w-3.5" />
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-chalk py-20 lg:py-28">
        <div className="container-site">
          <h2 className="type-h2">Supporting the work that matters</h2>
          <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {publicMarkets().map((m) => (
              <li key={m.slug}>
                <Link href={marketHref(m)} className="group block">
                  <span className="relative block aspect-[4/3] overflow-hidden bg-carbon-700">
                    <Image
                      src={m.image.src}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover grayscale transition-transform duration-slow group-hover:scale-[1.03]"
                      style={{ objectPosition: m.image.position }}
                    />
                  </span>
                  <span className="mt-6 block text-2xl font-medium tracking-tight text-carbon transition-colors group-hover:text-teal-700">{m.name}</span>
                  <span className="mt-3 block text-lg leading-relaxed text-graphite-600">{m.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-14 border-t border-carbon/15 pt-6 text-graphite-600">
            For program offices: <Link href="/public-sector/mission-support" className="font-semibold text-carbon underline decoration-teal underline-offset-4 hover:text-teal-700">{missionSupport.name.toLowerCase()}</Link>, including program management, process improvement and documentation.
          </p>
        </div>
      </section>

      <section id="contracting" className="on-teal scroll-mt-8 bg-teal py-20 text-carbon lg:py-24">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <h2 className="type-h2">Public sector contracting</h2>
            <p className="mt-5 max-w-[46ch] text-lg leading-relaxed">
              Procurement inquiries, capability briefings, and teaming and subcontracting, for contracting officers and industry.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:justify-end">
            <Link href="/public-sector/procurement" className="btn-carbon">
              Procurement inquiries <Arrow />
            </Link>
            <Link href="/public-sector/teaming" className="btn-outline">
              Teaming &amp; subcontracting
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
