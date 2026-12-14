import Link from "next/link";
import { Arrow } from "@/components/ui";
import IntelligenceMesh from "@/components/mesh/IntelligenceMesh";
import MeshFallback from "@/components/mesh/MeshFallback";
import { flagship, practices } from "@/lib/practices";
import { industries } from "@/lib/nav";
import { insights } from "@/lib/insights";

export const metadata = { alternates: { canonical: "/" } };

const formatDate = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

/** Hero headline, set word by word so each word can rise in turn. */
const HEADLINE = ["AI", "means", "business."];

export default function HomePage() {
  const others = practices.filter((p) => p.key !== flagship.key);
  const [lead, ...rest] = [...insights].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden bg-carbon lg:min-h-[calc(100svh-72px)]">
        <IntelligenceMesh className="-z-10" controlLabel="background animation" />
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(16,16,16,0.88)_0%,rgba(16,16,16,0.4)_50%,transparent_75%)] max-md:bg-[linear-gradient(0deg,rgba(16,16,16,0.95)_35%,rgba(16,16,16,0.2)_80%)]"
          aria-hidden="true"
        />
        <div className="container-site pb-20 pt-40 sm:pb-24 lg:pb-32">
          <h1 className="type-hero max-w-[9ch] font-semibold text-white" aria-label={HEADLINE.join(" ")}>
            {HEADLINE.map((w, i) => (
              <span key={w} aria-hidden="true" className="inline-block animate-rise" style={{ animationDelay: `${120 + i * 110}ms` }}>
                {i === HEADLINE.length - 1 ? <span className="text-teal-400">{w}</span> : w}
                {i < HEADLINE.length - 1 && " "}
              </span>
            ))}
          </h1>
          <p className="mt-8 max-w-[48ch] animate-rise text-lg leading-relaxed text-graphite-300 [animation-delay:520ms] sm:text-xl">
            Cyfendry is a business and technology consulting firm. We help organizations turn AI into results, and build the data, technology, security, governance and skills to sustain them.
          </p>
          <div className="mt-10 flex animate-rise flex-col gap-3 [animation-delay:640ms] sm:flex-row">
            <Link href="/capabilities" className="btn bg-teal text-carbon hover:bg-teal-400">
              Explore our services <Arrow />
            </Link>
            <Link href="/contact" className="btn-outline-light">
              Contact us
            </Link>
          </div>
        </div>
      </section>

      {/* Perspective */}
      <section className="bg-chalk py-24 lg:py-40">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
          <h2 className="type-display max-w-[11ch] font-semibold lg:col-span-6">The model is the easy part.</h2>
          <div className="max-w-[54ch] space-y-5 text-lg leading-relaxed text-graphite-600 lg:col-span-5 lg:col-start-8 lg:pt-3">
            <p>
              What AI is worth to a business depends on everything around it: the data underneath, the systems it connects to, the controls that keep it safe and the people who use it every day.
            </p>
            <p>
              Cyfendry brings those disciplines into one firm. The team that shapes the strategy is the team that sees it through.
            </p>
            <Link href="/about" className="link-arrow !mt-8 text-base">
              About Cyfendry <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section aria-labelledby="services" className="bg-white">
        <div className="container-site flex flex-col justify-between gap-6 pb-14 pt-24 md:flex-row md:items-end lg:pb-20 lg:pt-32">
          <h2 id="services" className="type-display font-semibold">Services</h2>
          <p className="max-w-[42ch] text-lg leading-relaxed text-graphite-600">
            Five practices, each with its own depth, that work as one team when the problem calls for it.
          </p>
        </div>

        <article className="bg-teal py-20 lg:py-28">
          <div className="container-site grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-sm text-carbon">{flagship.index}</p>
              <h3 className="type-display mt-6 max-w-[13ch] font-semibold text-carbon">{flagship.name}</h3>
            </div>
            <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
              <p className="text-lg leading-relaxed text-carbon">{flagship.line}</p>
              <ul className="mt-6 space-y-2 border-t border-carbon/30 pt-5 text-[15px] text-carbon">
                {flagship.offers.map((o) => <li key={o}>{o}</li>)}
              </ul>
              <Link href={flagship.href} className="btn-carbon mt-8">
                Explore AI &amp; Data <Arrow />
              </Link>
            </div>
          </div>
        </article>

        <div className="container-site grid gap-x-16 pb-24 pt-6 md:grid-cols-2 lg:pb-32">
          {others.map((p) => (
            <Link key={p.key} href={p.href} className="group mt-14 block border-t border-carbon/15 pt-8">
              <article>
                <p className="font-mono text-sm text-graphite-500">{p.index}</p>
                <h3 className="type-h2 mt-4 max-w-[16ch] font-semibold transition-colors group-hover:text-teal-700">{p.name}</h3>
                <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-graphite-600">{p.line}</p>
                <span className="link-arrow mt-6 text-base">
                  Explore <span className="sr-only">{p.name}</span> <Arrow />
                </span>
              </article>
            </Link>
          ))}
        </div>
      </section>

      {/* Industries */}
      <section aria-labelledby="industries" className="bg-carbon py-24 lg:py-32">
        <div className="container-site">
          <h2 id="industries" className="type-display font-semibold text-white">Industries</h2>
          <ul className="mt-16 grid gap-px bg-white/10 md:grid-cols-3">
            {industries.map((ind) => (
              <li key={ind.href} className="bg-carbon md:pl-8 md:first:pl-0">
                <Link href={ind.href} className="group flex h-full flex-col pb-10 pt-8 md:pr-8">
                  <h3 className="type-h3 font-semibold text-white transition-colors group-hover:text-teal-400">{ind.label}</h3>
                  <p className="mt-4 max-w-[40ch] leading-relaxed text-graphite-300">{ind.description}</p>
                  <span className="link-arrow-dark mt-8 text-base">
                    Learn more <span className="sr-only">about {ind.label}</span> <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Insights */}
      {lead && (
        <section aria-labelledby="insights" className="bg-chalk py-24 lg:py-32">
          <div className="container-site">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h2 id="insights" className="type-display font-semibold">Insights</h2>
              <Link href="/insights" className="link-arrow text-base">All insights <Arrow /></Link>
            </div>
            <div className="mt-14 grid gap-12 lg:grid-cols-12">
              <Link href={`/insights/${lead.slug}`} className="group lg:col-span-7">
                <article className="border-t-2 border-carbon pt-6">
                  <p className="text-sm text-graphite-600">{lead.topic} · <time dateTime={lead.date}>{formatDate(lead.date)}</time></p>
                  <h3 className="type-h2 mt-4 font-semibold transition-colors group-hover:text-teal-700">{lead.title}</h3>
                  <p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-graphite-600">{lead.dek}</p>
                </article>
              </Link>
              <ul className="lg:col-span-4 lg:col-start-9">
                {rest.map((i) => (
                  <li key={i.slug} className="border-t border-carbon/20 py-6 first:pt-6">
                    <Link href={`/insights/${i.slug}`} className="group block">
                      <p className="text-sm text-graphite-600">{i.topic}</p>
                      <h3 className="mt-2 text-xl font-semibold leading-snug transition-colors group-hover:text-teal-700">{i.title}</h3>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Careers */}
      <section aria-labelledby="careers" className="bg-white py-24 lg:py-32">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <h2 id="careers" className="type-display font-semibold lg:col-span-6">Careers</h2>
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-3">
            <p className="text-lg leading-relaxed text-graphite-600">
              We look for people with depth in AI, technology, security, governance and education, and the judgment to connect them. Join our talent network to hear about upcoming roles.
            </p>
            <Link href="/careers" className="link-arrow mt-7 text-base">Careers at Cyfendry <Arrow /></Link>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative isolate overflow-hidden bg-carbon py-28 lg:py-40">
        <MeshFallback id="closing-mesh" className="-z-10 opacity-70" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(16,16,16,0.95)_20%,transparent_80%)]" aria-hidden="true" />
        <div className="container-site">
          <h2 className="type-display max-w-[12ch] font-semibold text-white">
            AI means business. <span className="text-teal-400">So do we.</span>
          </h2>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn bg-teal text-carbon hover:bg-teal-400">
              Contact us <Arrow />
            </Link>
            <Link href="/capabilities" className="btn-outline-light">
              Explore our services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
