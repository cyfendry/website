import Link from "next/link";
import Image from "next/image";
import { Arrow, Rich } from "@/components/ui";
import IntelligenceMesh from "@/components/mesh/IntelligenceMesh";
import { flagship, serviceHref, services } from "@/lib/services";
import { audiences } from "@/lib/nav";
import { insights } from "@/lib/insights";

export const metadata = { alternates: { canonical: "/" } };

const formatDate = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

/** The four stages of the AI & Data service, as shown on the homepage. */
const aiFlow = [
  { stage: "Decide", name: "AI strategy and readiness", line: "Where AI will pay off first" },
  { stage: "Build", name: "AI agents and automation", line: "Designed around real workflows" },
  { stage: "Govern", name: "AI governance", line: "Review and monitoring in proportion to risk" },
  { stage: "Sustain", name: "Data governance", line: "Data that AI can depend on" },
];

export default function HomePage() {
  const rest = services.filter((s) => s.slug !== flagship.slug);
  const latest = [...insights].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 2);

  return (
    <>
      {/* 1. Hero: motion sits behind the headline at every size */}
      <section className="on-dark relative isolate flex -mt-16 min-h-[100svh] items-end overflow-hidden bg-signature lg:-mt-[72px]">
        <div className="pointer-events-none absolute -bottom-1/3 -left-1/4 -z-10 h-[60rem] w-[60rem] max-w-none rounded-full bg-[radial-gradient(circle,rgba(2,26,98,0.55),transparent_62%)]" aria-hidden="true" />
        <IntelligenceMesh className="-z-10" color="#008D83" highlight="#53D5C3" controlLabel="background animation" />
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(17,19,19,0.9)_0%,rgba(17,19,19,0.35)_55%,transparent_80%)] max-md:bg-[linear-gradient(0deg,rgba(17,19,19,0.92)_30%,rgba(17,19,19,0.15)_85%)]"
          aria-hidden="true"
        />
        <div className="container-site pb-20 pt-40 sm:pb-24 sm:pt-48 lg:pb-32 lg:pt-56">
          <h1 className="type-hero max-w-[10ch] animate-rise text-white">
            AI means <em className="hl">business</em>
          </h1>
          <div className="mt-14 max-w-[34rem] animate-rise [animation-delay:200ms] sm:ml-[18%] lg:mt-20 lg:ml-[38%]">
            <span className="block h-1.5 w-20 bg-teal-400" aria-hidden="true" />
            <p className="mt-8 text-xl font-semibold text-white sm:text-2xl">A business and technology consulting company</p>
            <p className="mt-5 text-lg leading-relaxed text-graphite-300 sm:text-xl">
              We help organizations turn AI plans into working systems, and keep the rest of their technology moving with them.
            </p>
            <Link href="/services" className="group mt-10 inline-flex items-center gap-5 text-lg font-semibold text-white">
              Explore our services
              <span className="inline-flex h-12 w-12 items-center justify-center bg-teal-400 text-carbon transition-colors group-hover:bg-white">
                <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Who we are */}
      <section className="bg-chalk py-24 lg:py-36">
        <div className="container-site grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2 className="type-display max-w-[12ch]">Built to get things <em className="hl">moving</em></h2>
            <p className="mt-8 max-w-[50ch] text-lg leading-relaxed text-graphite-600">
              We bring a bias for momentum. We work with leaders to decide what matters most, then take on the delivery: the roadmap, the build, the controls and the training that make a change stick.
            </p>
            <Link href="/about" className="link-arrow mt-8">
              About Cyfendry <Arrow />
            </Link>
          </div>
          <div className="relative lg:col-span-6 lg:col-start-7">
            <div className="relative aspect-[4/3] w-[88%] overflow-hidden">
              <Image src="/images/architecture.jpg" alt="" fill sizes="(min-width: 1024px) 45vw, 88vw" className="object-cover" />
            </div>
            <div className="relative -mt-[22%] ml-auto aspect-[4/3] w-[52%] overflow-hidden border-[6px] border-chalk">
              <Image src="/images/team-working-session.jpg" alt="A team working together around a table" fill sizes="(min-width: 1024px) 28vw, 52vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured service: AI & Data */}
      <section className="on-dark relative isolate overflow-hidden bg-carbon py-24 lg:py-36">
        <div className="pointer-events-none absolute -right-48 -top-48 -z-10 h-[44rem] w-[44rem] rounded-full bg-[radial-gradient(circle,rgba(83,213,195,0.2),transparent_65%)]" aria-hidden="true" />
        <div className="container-site">
          <p className="eyebrow">{flagship.name}</p>
          <h2 className="type-display mt-5 max-w-[14ch] text-white"><Rich text={flagship.headline} /></h2>
          <p className="mt-8 max-w-[56ch] text-lg leading-relaxed text-graphite-300 sm:text-xl">
            We design and build AI agents and automation around specific work in your organization, with the access controls and human oversight that let you expand them safely.
          </p>
          <ol className="mt-16 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {aiFlow.map((f) => (
              <li key={f.stage} className="relative bg-carbon pb-2 pt-10 sm:pr-8 lg:pt-12">
                <span className="absolute left-0 top-0 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-teal-400 shadow-[0_0_0_6px_rgba(83,213,195,0.15)]" aria-hidden="true" />
                <span className="eyebrow">{f.stage}</span>
                <span className="mt-3 block text-xl font-medium text-white">{f.name}</span>
                <span className="mt-2 block text-[15px] leading-relaxed text-graphite-300">{f.line}</span>
              </li>
            ))}
          </ol>
          <Link href={serviceHref(flagship)} className="btn-lum mt-14">
            Explore AI &amp; Data <Arrow />
          </Link>
        </div>
      </section>

      {/* 4. The other services */}
      <section className="bg-chalk py-24 lg:py-36">
        <div className="container-site">
          <h2 className="type-display max-w-[14ch]">The rest of the <em className="hl">stack</em></h2>
          <div className="mt-16 grid gap-px bg-carbon/15 md:grid-cols-2">
            {rest.map((s) => (
              <Link key={s.slug} href={serviceHref(s)} className="group flex flex-col bg-chalk py-10 md:odd:pr-12 md:even:pl-12">
                <span className="text-sm font-semibold text-teal-700">{s.name}</span>
                <h3 className="type-h3 mt-4 max-w-[20ch] transition-colors group-hover:text-teal-800"><Rich text={s.headline} /></h3>
                <p className="mt-4 flex-1 max-w-[46ch] leading-relaxed text-graphite-600">{s.line}</p>
                <span className="link-arrow mt-6">Explore {s.short} <Arrow /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Who we serve */}
      <section className="py-24 lg:py-32">
        <div className="container-site">
          <h2 className="type-display">Who we <em className="hl">serve</em></h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {audiences.map((a) => (
              <Link key={a.href} href={a.href} className="group flex flex-col border-t-2 border-carbon pt-6 transition-colors hover:border-teal">
                <h3 className="text-2xl font-medium tracking-tight transition-colors group-hover:text-teal-700">{a.label}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-graphite-600">{a.description}</p>
                <span className="link-arrow mt-6">Explore <span className="sr-only">{a.label}</span> <Arrow /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Insights */}
      <section className="border-t border-carbon/10 py-24 lg:py-32">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className="type-display">Perspectives</h2>
            <Link href="/insights" className="link-arrow">All insights <Arrow /></Link>
          </div>
          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            {latest.map((i, n) => (
              <Link
                key={i.slug}
                href={`/insights/${i.slug}`}
                className={`group flex min-h-[20rem] flex-col justify-between p-8 transition-colors lg:p-10 ${n === 0 ? "on-dark bg-signature text-white" : "bg-chalk text-carbon hover:bg-chalk-200"}`}
              >
                <span className="eyebrow">{i.topic}</span>
                <span>
                  <span className={`block text-2xl font-medium leading-snug tracking-tight sm:text-3xl ${n === 0 ? "group-hover:text-teal-300" : "group-hover:text-teal-800"}`}>{i.title}</span>
                  <span className={`mt-5 block text-sm ${n === 0 ? "text-graphite-300" : "text-graphite-600"}`}>
                    <time dateTime={i.date}>{formatDate(i.date)}</time> · {i.readingTime}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Purpose */}
      <section className="on-teal bg-teal-400 py-24 lg:py-32">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-end">
          <h2 className="type-display max-w-[12ch] text-carbon lg:col-span-6">Initiative is a <em className="hl">habit</em></h2>
          <p className="max-w-[48ch] text-lg leading-relaxed text-carbon sm:text-xl lg:col-span-5 lg:col-start-8">
            We look for the next problem while it is still small and cheap to solve. That habit shapes everything from the first conversation to the training we leave behind.
          </p>
        </div>
      </section>

      {/* 8. Careers */}
      <section className="py-24 lg:py-32">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-end">
          <h2 className="type-display max-w-[12ch] lg:col-span-6">Bring your <em className="hl">initiative</em></h2>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="max-w-[48ch] text-lg leading-relaxed text-graphite-600">
              We hire people who see what needs doing and get on with it. Join our talent network to hear about upcoming roles.
            </p>
            <Link href="/careers" className="link-arrow mt-6">Careers at Cyfendry <Arrow /></Link>
          </div>
        </div>
      </section>

      {/* 9. Contact */}
      <section className="on-dark bg-signature-soft">
        <div className="container-site py-24 lg:py-36">
          <h2 className="type-display max-w-[14ch] text-white">Where should we <em className="hl">start?</em></h2>
          <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-graphite-300">Tell us what you are working on. A few lines is plenty.</p>
          <Link href="/contact" className="btn-lum mt-10">
            Contact us <Arrow />
          </Link>
        </div>
      </section>
    </>
  );
}
