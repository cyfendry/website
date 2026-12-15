import Link from "next/link";
import { Arrow } from "@/components/ui";
import HomeHero from "@/components/HomeHero";
import Motif, { type MotifKind } from "@/components/graphics/Motif";
import { flagship, offerId, serviceHref, services } from "@/lib/services";
import Image from "next/image";
import { industries, industryHref } from "@/lib/industries";
import { insights } from "@/lib/insights";
import { assessments } from "@/lib/assessments";
import InsightCard from "@/components/InsightCard";

export const metadata = { alternates: { canonical: "/" } };

/**
 * The four parts of the AI & Data service featured on the homepage. Copy restates
 * offers listed in lib/services.ts; each links to that offer on the service page.
 */
const aiFeatures: { title: string; body: string; cta: string; offer: string; motif: MotifKind }[] = [
  {
    title: "AI strategy and adoption",
    body: "Find where AI will pay off first, put the data, policy and skills in place, then roll out approved tools with the training and monitoring that let adoption grow without surprises.",
    cta: "Explore AI strategy",
    offer: "AI strategy and readiness",
    motif: "direction",
  },
  {
    title: "AI agents and automation",
    body: "Agents and automated workflows designed around specific processes in your business, with people in the loop where it matters.",
    cta: "Explore agents and automation",
    offer: "AI agents and automation",
    motif: "agents",
  },
  {
    title: "AI governance and responsible adoption",
    body: "Policy, roles, intake and review built on the NIST AI RMF and ISO/IEC 42001, with oversight sized to the risk of each use.",
    cta: "Explore AI governance",
    offer: "AI governance programs",
    motif: "governance",
  },
  {
    title: "Data governance",
    body: "Ownership, quality, classification and lifecycle practices that analytics and AI can rely on.",
    cta: "Explore data governance",
    offer: "Data governance",
    motif: "data",
  },
];

export default function HomePage() {
  const others = services.filter((s) => s.slug !== flagship.slug);
  const latest = insights.slice(0, 3);

  return (
    <>
      {/* 1. Hero: campaign line, point of view, narrative */}
      <HomeHero />

      {/* 2. Company introduction */}
      <section className="py-24 lg:py-36">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10" data-reveal>
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-teal-700">About Cyfendry</p>
            <h2 className="mt-6 max-w-[15ch] text-[clamp(2.6rem,1.6rem+3.6vw,4.75rem)] font-medium leading-[1] tracking-[-0.045em]">
              A company with an appetite for better
            </h2>
          </div>
          <div className="flex flex-col justify-end lg:col-span-4 lg:col-start-9">
            <p className="text-xl leading-relaxed text-graphite sm:text-[1.375rem]">
              Cyfendry is an AI, business and technology consulting company. We bring together curious minds and specialist expertise to help organizations put AI to work, and to get the data, systems, security and skills underneath it right.
            </p>
            <Link href="/about" className="btn-carbon mt-9 self-start">
              More about us <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Featured: AI & Data */}
      <section className="on-dark bg-carbon py-24 lg:py-36">
        <div className="container-site">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end" data-reveal>
            <div className="lg:col-span-7">
              <p className="eyebrow">{flagship.name}</p>
              <h2 className="type-display mt-5 max-w-[13ch] text-white">AI with a job to do</h2>
            </div>
            <p className="max-w-[44ch] text-xl leading-relaxed text-graphite-200 lg:col-span-4 lg:col-start-9">
              There&rsquo;s plenty of conversation about AI. We&rsquo;re interested in what it can actually do for your business.
            </p>
          </div>
          <div className="mt-16 grid gap-6 lg:mt-20 lg:grid-cols-3">
            {aiFeatures.map((a, i) => (
              <Link
                key={a.title}
                href={`${serviceHref(flagship)}#${offerId(a.offer)}`}
                className={`group flex flex-col overflow-hidden border border-white/10 bg-carbon-800 transition-colors hover:border-teal-400/60 ${i === 0 ? "lg:col-span-3 lg:flex-row" : ""}`}
                data-reveal
              >
                <div className={`relative overflow-hidden bg-carbon-900 ${i === 0 ? "aspect-[16/10] lg:aspect-auto lg:min-h-[26rem] lg:w-3/5" : "aspect-[16/10]"}`}>
                  <Motif kind={a.motif} className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className={`flex flex-1 flex-col p-7 sm:p-9 ${i === 0 ? "lg:justify-end lg:p-12" : ""}`}>
                  <h3 className={`font-medium tracking-tight text-white ${i === 0 ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{a.title}</h3>
                  <p className="mt-4 flex-1 text-lg leading-relaxed text-graphite-300">{a.body}</p>
                  <span className="link-arrow-dark mt-7 text-base">{a.cta} <Arrow /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. The other four services */}
      <section className="py-24 lg:py-36">
        <div className="container-site">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end" data-reveal>
            <h2 className="type-display max-w-[14ch] lg:col-span-7">Good ideas need good company</h2>
            <p className="max-w-[40ch] text-xl leading-relaxed text-graphite-600 lg:col-span-4 lg:col-start-9">
              Different challenges call for different expertise. Here&rsquo;s where we can help.
            </p>
          </div>
          <ol className="mt-16 border-t-2 border-carbon lg:mt-20">
            {others.map((s) => (
              <li key={s.slug} className="border-b border-carbon/15" data-reveal>
                <Link href={serviceHref(s)} className="group grid gap-3 py-9 lg:grid-cols-12 lg:items-baseline lg:gap-10 lg:py-11">
                  <span className="text-sm font-semibold text-teal-700 lg:col-span-3">{s.name}</span>
                  <span className="text-[clamp(1.6rem,1.2rem+1.4vw,2.5rem)] font-medium leading-tight tracking-[-0.03em] transition-colors group-hover:text-teal-700 lg:col-span-6">
                    {s.headline}
                  </span>
                  <span className="flex items-start justify-between gap-6 text-lg leading-relaxed text-graphite-600 lg:col-span-3">
                    {s.line}
                    <Arrow className="arrow-nudge mt-2 h-5 w-5 shrink-0 text-carbon transition-colors group-hover:text-teal-700" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Readiness assessments */}
      <section className="border-t border-carbon/10 py-24 lg:py-32">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4" data-reveal>
            <p className="eyebrow">Readiness assessments</p>
            <h2 className="type-h2 mt-4">Know where you <em className="hl">stand</em></h2>
            <p className="mt-5 text-lg leading-relaxed text-graphite-600">Start from the outcome you&rsquo;re after. We&rsquo;ll show you what&rsquo;s ready, what isn&rsquo;t and what to do first.</p>
            <Link href="/services/readiness-assessments" className="btn-carbon mt-8">Explore assessments <Arrow /></Link>
          </div>
          <ul className="grid self-end sm:grid-cols-2 lg:col-span-7 lg:col-start-6" data-reveal>
            {assessments.map((a) => (
              <li key={a.id} className="border-t border-carbon/15">
                <Link href={`/services/readiness-assessments#${a.id}`} className="group flex items-center justify-between gap-4 py-5 pr-4">
                  <span className="text-lg font-medium transition-colors group-hover:text-teal-700">{a.outcome}</span>
                  <span className="arrow-nudge text-teal-700" aria-hidden="true">&rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Industries */}
      <section className="bg-chalk py-24 lg:py-32">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-5" data-reveal>
            <h2 className="type-h2">Industries we serve</h2>
            <Link href="/industries" className="link-arrow">All industries <Arrow /></Link>
          </div>
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((i) => (
              <Link key={i.slug} href={industryHref(i)} className="group block" data-reveal>
                <span className="relative block aspect-[3/2] overflow-hidden bg-carbon-700">
                  <Image src={i.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover grayscale transition-transform duration-700 group-hover:scale-[1.03]" />
                </span>
                <h3 className="mt-5 text-2xl font-medium tracking-tight transition-colors group-hover:text-teal-700">{i.name}</h3>
                <p className="mt-2 leading-relaxed text-graphite-600">{i.menuLine}</p>
              </Link>
            ))}
          </div>
          <Link href="/public-sector" className="group mt-14 flex flex-wrap items-center justify-between gap-4 border-t-2 border-carbon pt-6 transition-colors hover:border-teal" data-reveal>
            <span>
              <span className="block text-2xl font-medium tracking-tight transition-colors group-hover:text-teal-700">Public Sector</span>
              <span className="mt-1 block text-graphite-600">Federal, state and local government.</span>
            </span>
            <span className="link-arrow">Explore Public Sector <Arrow /></span>
          </Link>
        </div>
      </section>

      {/* 6. Insights */}
      <section className="py-24 lg:py-32">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-5" data-reveal>
            <h2 className="type-h2">Featured <em className="hl">insights</em></h2>
            <Link href="/insights" className="link-arrow">All insights <Arrow /></Link>
          </div>
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((i) => (
              <div key={i.slug} data-reveal>
                <InsightCard insight={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Brand philosophy */}
      <section className="on-dark relative isolate overflow-hidden bg-carbon">
        <Motif kind="connectivity" className="absolute inset-y-0 right-0 -z-10 h-full w-full opacity-25 lg:w-[38%] lg:opacity-60" />
        <div className="container-site py-28 lg:py-44" data-reveal>
          <h2 className="max-w-[18ch] font-serif lg:max-w-[60%] text-[clamp(2.5rem,1.4rem+4.2vw,5.5rem)] font-normal leading-[1.02] tracking-[-0.02em] text-white">
            We believe the best technology conversations begin with <em className="text-teal-400">a little curiosity</em>
          </h2>
          <div className="mt-12 max-w-[46ch] lg:ml-[8%]">
            <p className="text-xl leading-relaxed text-graphite-200">
              Understanding how your business works, asking better questions and being willing to challenge familiar ways of thinking are all part of finding a better answer.
            </p>
            <Link href="/about" className="btn-lum mt-9">
              Get to know Cyfendry <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Careers */}
      <section className="py-24 lg:py-32">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-end" data-reveal>
          <h2 className="type-h2 max-w-[14ch] lg:col-span-6">Good work takes curious minds</h2>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="max-w-[48ch] text-xl leading-relaxed text-graphite-600">
              We&rsquo;re interested in people who ask good questions, enjoy solving difficult problems and care about the quality of their work. Join our talent network to hear about upcoming roles.
            </p>
            <Link href="/careers" className="link-arrow mt-7 text-base">Find your place at Cyfendry <Arrow /></Link>
          </div>
        </div>
      </section>

      {/* 9. Closing call to action */}
      <section className="on-teal bg-teal">
        <div className="container-site grid gap-10 py-24 lg:grid-cols-12 lg:items-end lg:py-32" data-reveal>
          <div className="lg:col-span-8">
            <h2 className="type-display max-w-[14ch] text-carbon">What&rsquo;s on your mind?</h2>
            <p className="mt-6 max-w-[46ch] text-xl leading-relaxed text-carbon">
              A business challenge, a big idea or something you&rsquo;re still figuring out. We&rsquo;d love to hear about it.
            </p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link href="/contact" className="btn-carbon">
              Let&rsquo;s talk <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
