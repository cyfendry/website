import Link from "next/link";
import { Arrow } from "@/components/ui";
import IntelligenceMesh from "@/components/mesh/IntelligenceMesh";
import MeshFallback from "@/components/mesh/MeshFallback";
import Intersection from "@/components/Intersection";
import Photo from "@/components/Photo";
import { publishedCapabilities, publishedServices } from "@/lib/capabilities";
import { insights } from "@/lib/insights";

export const metadata = { alternates: { canonical: "/" } };

const pillars = [
  { word: "Innovation", line: "New technology, adopted with intent." },
  { word: "Governance", line: "Decisions that can be explained and defended." },
  { word: "Resilience", line: "Security that holds when it is tested." },
  { word: "Transformation", line: "Change that lasts beyond the project." },
];

const formatDate = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

export default function HomePage() {
  const caps = publishedCapabilities();
  const [lead, ...rest] = [...insights].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      {/* 1. Hero */}
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden bg-carbon lg:min-h-[calc(100svh-72px)]">
        <IntelligenceMesh className="-z-10" controlLabel="background animation" />
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(16,16,16,0.85)_0%,rgba(16,16,16,0.35)_45%,transparent_70%)] max-md:bg-[linear-gradient(0deg,rgba(16,16,16,0.95)_30%,rgba(16,16,16,0.2)_75%)]"
          aria-hidden="true"
        />
        <div className="container-site pb-20 pt-40 sm:pb-24 lg:pb-32">
          <h1 className="type-hero max-w-[11ch] font-semibold text-white">Progress without compromise.</h1>
          <p className="mt-8 max-w-[46ch] text-lg leading-relaxed text-graphite-300 sm:text-xl">
            We bring together technology, security and intelligence to help organizations navigate complexity, embrace change and build what comes next.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/capabilities" className="btn bg-teal text-carbon hover:bg-teal-400">
              Explore what we do <Arrow />
            </Link>
            <Link href="/contact" className="btn-outline-light">
              Connect with us
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Philosophy */}
      <section className="bg-chalk py-24 lg:py-36">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h2 className="type-display max-w-[14ch] font-semibold">The future demands more than technology.</h2>
            <div className="mt-10 max-w-[56ch] space-y-5 text-lg leading-relaxed text-graphite-600">
              <p>
                New technology creates value only when it can be trusted. Innovation without governance invites risk. Security without a plan for change slows the business down. Transformation that ignores resilience does not last.
              </p>
              <p>
                Cyfendry works where these meet. We help leaders adopt new technology, govern it with evidence and protect what matters, as one discipline rather than four separate conversations.
              </p>
            </div>
          </div>
          <figure className="lg:col-span-5 lg:pt-4">
            <Intersection className="h-auto w-full" />
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6">
              {pillars.map((p) => (
                <div key={p.word} className="border-t border-carbon/20 pt-3">
                  <dt className="font-display text-lg font-semibold text-carbon">{p.word}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-graphite-600">{p.line}</dd>
                </div>
              ))}
            </dl>
          </figure>
        </div>
      </section>

      {/* 3. What we do */}
      <section aria-labelledby="what-we-do" className="bg-white">
        <div className="container-site flex flex-col justify-between gap-6 pb-6 pt-24 md:flex-row md:items-end lg:pt-32">
          <h2 id="what-we-do" className="type-display max-w-[12ch] font-semibold">What we do</h2>
          <p className="max-w-[44ch] text-lg leading-relaxed text-graphite-600">
            Four capabilities, delivered by one team, for commercial and public-sector organizations.
          </p>
        </div>
        {caps.map((c, i) => {
          const services = publishedServices(c).slice(0, 4);
          if (i === 2) {
            // One full-teal band breaks the rhythm.
            return (
              <article key={c.slug} className="mt-16 bg-teal py-20 lg:py-28">
                <div className="container-site grid gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <p className="font-mono text-sm text-carbon">{c.index} / {c.name}</p>
                    <h3 className="type-display mt-6 max-w-[16ch] font-semibold text-carbon">{c.statement}</h3>
                  </div>
                  <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
                    <p className="text-lg leading-relaxed text-carbon">{c.summary}</p>
                    <ul className="mt-6 space-y-2 border-t border-carbon/30 pt-5 text-[15px] text-carbon">
                      {services.map((s) => <li key={s.name}>{s.name}</li>)}
                    </ul>
                    <Link href={`/capabilities/${c.slug}`} className="btn-carbon mt-8">
                      {c.name} <Arrow />
                    </Link>
                  </div>
                </div>
              </article>
            );
          }
          const flip = i % 2 === 1;
          return (
            <article key={c.slug} className={i === 3 ? "pb-24 pt-20 lg:pb-32 lg:pt-28" : "pt-16 lg:pt-24"}>
              <div className="container-site">
                <div className={`grid gap-10 border-t border-carbon/15 pt-10 lg:grid-cols-12`}>
                  <div className={`lg:col-span-6 ${flip ? "lg:order-2 lg:col-start-7" : ""}`}>
                    <p className="font-mono text-sm text-graphite-500">{c.index} / {c.name}</p>
                    <h3 className="type-h2 mt-5 max-w-[18ch] font-semibold">{c.statement}</h3>
                  </div>
                  <div className={`lg:col-span-5 ${flip ? "lg:order-1" : "lg:col-start-8"}`}>
                    <p className="text-lg leading-relaxed text-graphite-600">{c.summary}</p>
                    <ul className="mt-6 grid gap-x-6 gap-y-2 text-[15px] text-carbon sm:grid-cols-2">
                      {services.map((s) => (
                        <li key={s.name} className="flex gap-2.5">
                          <span className="mt-[9px] h-px w-3 shrink-0 bg-teal" aria-hidden="true" />
                          {s.name}
                        </li>
                      ))}
                    </ul>
                    <Link href={`/capabilities/${c.slug}`} className="link-arrow mt-7 text-base">
                      Explore {c.name} <Arrow />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <Photo src="/images/architecture.jpg" alt="Glass office towers seen from street level" position="50% 40%" className="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[3/1]" />

      {/* 4. Who we serve */}
      <section aria-labelledby="who-we-serve" className="bg-carbon py-24 lg:py-32">
        <div className="container-site">
          <h2 id="who-we-serve" className="type-display font-semibold text-white">Who we serve</h2>
          <div className="mt-16 grid gap-px bg-white/10 md:grid-cols-2">
            <Link href="/markets/commercial-enterprise" className="group bg-carbon pb-10 pt-8 md:pr-12">
              <h3 className="type-h2 font-semibold text-white transition-colors group-hover:text-teal-400">Commercial</h3>
              <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-graphite-300">
                Growing companies and enterprises facing customer due diligence, audits and the pressure to adopt AI responsibly. We bring governance, security and AI expertise without the overhead of a large firm.
              </p>
              <span className="link-arrow-dark mt-8 text-base">Commercial &amp; Enterprise <Arrow /></span>
            </Link>
            <Link href="/public-sector" className="group bg-carbon pb-10 pt-8 md:pl-12">
              <h3 className="type-h2 font-semibold text-white transition-colors group-hover:text-teal-400">Public Sector</h3>
              <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-graphite-300">
                Federal, state and local agencies, directly and through prime contractors. Contracting information, NAICS codes, our capability statement and mission support are all in one place.
              </p>
              <span className="link-arrow-dark mt-8 text-base">Public Sector <Arrow /></span>
            </Link>
          </div>
          <p className="mt-12 text-graphite-300">
            Prime contractor or technology partner?{" "}
            <Link href="/markets/prime-contractors" className="font-semibold text-white underline decoration-teal-400 underline-offset-4 hover:text-teal-400">
              Explore teaming and partnerships
            </Link>
          </p>
        </div>
      </section>

      {/* 5. Insights */}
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

      {/* 6. Cyfendry Academy */}
      <section aria-labelledby="academy" className="bg-white py-24 lg:py-32">
        <div className="container-site grid items-center gap-12 lg:grid-cols-12">
          <Photo src="/images/training-room.jpg" alt="A training session in a classroom" className="aspect-[4/3] lg:col-span-6" sizes="(min-width: 1024px) 50vw, 100vw" />
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 id="academy" className="type-h2 font-semibold">Cyfendry Academy</h2>
            <p className="mt-6 text-lg leading-relaxed text-graphite-600">
              Technology only moves as fast as the people who use it. Cyfendry Academy is our workforce development practice: training on AI agents and AI governance, certification preparation and corporate training for teams adopting new technology and the governance that comes with it.
            </p>
            <Link href="/academy" className="link-arrow mt-7 text-base">About Cyfendry Academy <Arrow /></Link>
          </div>
        </div>
      </section>

      {/* 7. Closing */}
      <section className="relative isolate overflow-hidden bg-carbon py-28 lg:py-40">
        <MeshFallback id="closing-mesh" className="-z-10 opacity-70" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(16,16,16,0.95)_20%,transparent_80%)]" aria-hidden="true" />
        <div className="container-site">
          <h2 className="type-display max-w-[14ch] font-semibold text-white">
            Build what comes next. <span className="text-teal-400">With confidence.</span>
          </h2>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn bg-teal text-carbon hover:bg-teal-400">
              Connect with us <Arrow />
            </Link>
            <Link href="/capabilities" className="btn-outline-light">
              Explore what we do
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
