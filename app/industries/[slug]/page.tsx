import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, CtaBand, PageHero } from "@/components/ui";
import Photo from "@/components/Photo";
import { getIndustry, industries, industryHref } from "@/lib/industries";
import { getAssessment } from "@/lib/assessments";
import { serviceHref, services } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = getIndustry((await params).slug);
  if (!i) return {};
  return { title: `${i.name} Consulting`, description: i.intro, alternates: { canonical: industryHref(i) }, openGraph: { images: [{ url: i.image, alt: i.imageAlt }] } };
}

/** How Cyfendry engages, the same in every industry. */
const ways = [
  { title: "Assess", body: "Find out where you stand, what matters most and what to do first." },
  { title: "Build", body: "Design and implement AI, automation and modernized systems that hold up in daily work." },
  { title: "Govern and secure", body: "Put the policy, controls and oversight in place that keep it safe and compliant." },
  { title: "Enable", body: "Train your people, or lead the program with you while your team builds capability." },
];

export default async function IndustryPage({ params }: Props) {
  const i = getIndustry((await params).slug);
  if (!i) notFound();
  const svcName = (slug: string) => services.find((s) => s.slug === slug);
  const others = industries.filter((o) => o.slug !== i.slug);

  return (
    <>
      <PageHero
        title={i.headline}
        intro={i.intro}
        crumbs={[{ label: "Industries", href: "/industries" }, { label: i.name }]}
        visual={<Photo src={i.image} alt={i.imageAlt} className="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" />}
      >
        <Link href="/contact" className="btn-lum">Talk to us <Arrow /></Link>
      </PageHero>

      {/* By the numbers */}
      <section className="py-20 lg:py-28">
        <div className="container-site">
          <p className="eyebrow">{i.name} by the numbers</p>
          <div className={`mt-10 grid gap-px bg-carbon/10 ${i.stats.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            {i.stats.map((s) => (
              <figure key={s.value + s.label} className="flex flex-col bg-white p-8 lg:p-10">
                <p className="font-serif text-[clamp(3.4rem,2.4rem+3vw,5.2rem)] italic leading-none text-teal-700">{s.value}</p>
                <figcaption className="mt-5 flex flex-1 flex-col">
                  <span className="text-lg leading-relaxed text-carbon">{s.label}</span>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="mt-5 text-sm text-graphite-600 underline decoration-carbon/25 underline-offset-4 hover:text-teal-700">
                    Source: {s.source}<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-sm text-graphite-600">Figures are published by the organizations named and describe the industry as a whole, not Cyfendry clients.</p>
        </div>
      </section>

      {/* Pressures */}
      <section className="bg-chalk py-20 lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2 className="type-h2">What&rsquo;s changing</h2>
          </div>
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            {i.pressures.map((p) => (
              <div key={p.title} className="border-t-2 border-carbon pt-5">
                <h3 className="text-xl font-medium tracking-tight">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-graphite-600">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we come in */}
      <section className="on-dark bg-carbon py-20 lg:py-28">
        <div className="container-site">
          <h2 className="type-h2 max-w-[20ch] text-white">How we <em className="hl">work with you</em></h2>
          <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-graphite-300">Start with an assessment, bring us in for a project, or have us lead alongside your team. Most engagements combine several of these.</p>
          <ol className="mt-12 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {ways.map((w) => (
              <li key={w.title} className="bg-carbon p-7">
                <h3 className="text-xl font-medium text-white">{w.title}</h3>
                <p className="mt-3 leading-relaxed text-graphite-300">{w.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Tailored services */}
      <section className="py-20 lg:py-28">
        <div className="container-site">
          <h2 className="type-h2 max-w-[22ch]">Services for {i.name.toLowerCase().startsWith("technology") ? "technology companies" : i.name.toLowerCase()}</h2>
          <div className="mt-12 grid gap-x-10 gap-y-2 md:grid-cols-2">
            {i.services.map((s) => {
              const svc = svcName(s.service);
              return (
                <Link key={s.title} href={svc ? serviceHref(svc) : "/services"} className="group border-t border-carbon/15 py-7">
                  <h3 className="text-xl font-medium tracking-tight transition-colors group-hover:text-teal-700">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-graphite-600">{s.body}</p>
                  {svc && <span className="mt-3 block text-sm font-semibold text-teal-700">{svc.name}</span>}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Readiness assessments */}
      <section className="bg-chalk py-20 lg:py-28">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className="type-h2">Where to <em className="hl">start</em></h2>
            <Link href="/services/readiness-assessments" className="link-arrow">All readiness assessments <Arrow /></Link>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {i.assessments.map((id) => {
              const a = getAssessment(id);
              if (!a) return null;
              return (
                <Link key={id} href={`/services/readiness-assessments#${a.id}`} className="group flex flex-col bg-white p-8 transition-colors hover:bg-teal-100">
                  <p className="text-sm font-semibold uppercase tracking-[0.12em] text-teal-700">{a.outcome}</p>
                  <h3 className="mt-4 text-xl font-medium tracking-tight">{a.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-graphite-600">{a.summary}</p>
                  <span className="link-arrow mt-6">Learn more <span className="sr-only">about {a.title}</span> <Arrow /></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Other industries */}
      <section className="border-t border-carbon/10 py-16 lg:py-20">
        <div className="container-site">
          <h2 className="type-h3">Other industries</h2>
          <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-6">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={industryHref(o)} className="group block">
                  <span className="relative block aspect-[4/3] overflow-hidden bg-carbon-700">
                    <Image src={o.image} alt="" fill sizes="(min-width: 1024px) 16vw, 50vw" className="object-cover grayscale transition-transform duration-700 group-hover:scale-[1.04]" />
                  </span>
                  <span className="mt-3 block font-medium transition-colors group-hover:text-teal-700">{o.name}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/public-sector" className="group block">
                <span className="relative block aspect-[4/3] overflow-hidden bg-carbon-700">
                  <Image src="/images/public-columns.jpg" alt="" fill sizes="(min-width: 1024px) 16vw, 50vw" className="object-cover grayscale transition-transform duration-700 group-hover:scale-[1.04]" />
                </span>
                <span className="mt-3 block font-medium transition-colors group-hover:text-teal-700">Public Sector</span>
              </Link>
            </li>
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
