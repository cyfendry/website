import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, PageHero, Rich } from "@/components/ui";
import InquiryForm from "@/components/InquiryForm";
import Photo from "@/components/Photo";
import { partnerTracks } from "@/lib/partners";

export const metadata: Metadata = {
  title: "Partners",
  description:
    "Partner with Cyfendry: audit and assurance partnerships, technology and implementation partnerships, government teaming, and referral and co-delivery for service providers.",
  alternates: { canonical: "/partners" },
};

const sections = [
  { id: "ecosystem", label: "Partner ecosystem" },
  ...partnerTracks.map((t) => ({ id: t.id, label: t.short })),
];

/** Background for each track, so the page alternates without a fixed pattern. */
const tone: Record<string, "white" | "dark" | "chalk"> = { audit: "dark", technology: "white", government: "chalk", channel: "dark" };

export default function PartnersPage() {
  return (
    <>
      <PageHero
        title="Good thinking *travels further*"
        intro="Interesting things happen when different perspectives come together. We believe collaboration across technology, business and education creates new possibilities for the organizations we serve."
        crumbs={[{ label: "Partners" }]}
        visual={
          <Photo
            src="/images/collaboration.jpg"
            alt="People working together around a table and a wall of notes"
            className="aspect-[4/3] lg:aspect-[4/5]"
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
        }
      >
        <a href="#connect" className="btn-lum">
          Become a partner <Arrow />
        </a>
      </PageHero>

      {/* Section navigation */}
      <nav aria-label="On this page" className="sticky top-0 z-30 border-b border-carbon/10 bg-white/95 backdrop-blur">
        <div className="container-site">
          <ul className="scroll-x -mx-1 flex gap-1 py-3">
            {sections.map((s) => (
              <li key={s.id} className="shrink-0">
                <a href={`#${s.id}`} className="inline-block rounded-[2px] px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-carbon transition-colors hover:bg-teal hover:text-carbon">
                  {s.label}
                </a>
              </li>
            ))}
            <li className="shrink-0">
              <a href="#connect" className="inline-block rounded-[2px] bg-carbon px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-teal hover:text-carbon">
                Get in touch
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Ecosystem overview */}
      <section id="ecosystem" className="scroll-mt-16 py-20 lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow">Partner ecosystem</p>
            <h2 className="type-h2 mt-4 max-w-[14ch]">One team, <em className="hl">many strengths</em></h2>
            <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-graphite-600">
              No single firm does everything well. We build partnerships where each side brings something the other doesn&rsquo;t, so clients get the full picture: readiness and assurance, tools and the expertise to use them, and teams sized to the mission.
            </p>
            <p className="mt-6 max-w-[46ch] text-sm text-graphite-600">We name partners here once agreements are in place.</p>
          </div>
          <ul className="grid gap-px self-end bg-carbon/10 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {partnerTracks.map((t) => (
              <li key={t.id} className="bg-white">
                <a href={`#${t.id}`} className="group flex h-full flex-col p-7 transition-colors hover:bg-chalk">
                  <span className="text-xl font-medium tracking-tight transition-colors group-hover:text-teal-700">{t.name}</span>
                  <span className="mt-3 flex-1 leading-relaxed text-graphite-600">{t.who.slice(0, 2).join("; ")}.</span>
                  <span className="link-arrow mt-5">Learn more <span className="sr-only">about {t.name}</span> <Arrow /></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tracks */}
      {partnerTracks.map((t) => {
        const dark = tone[t.id] === "dark";
        return (
          <section
            key={t.id}
            id={t.id}
            className={`scroll-mt-16 py-20 lg:py-28 ${dark ? "on-dark bg-carbon text-white" : tone[t.id] === "chalk" ? "bg-chalk" : "border-t border-carbon/10"}`}
          >
            <div className="container-site">
              <p className="eyebrow">{t.name}</p>
              <h2 className={`type-h2 mt-4 max-w-[20ch] ${dark ? "text-white" : ""}`}><Rich text={t.headline} /></h2>
              <p className={`mt-6 max-w-[60ch] text-lg leading-relaxed ${dark ? "text-graphite-300" : "text-graphite-600"}`}>{t.summary}</p>
              <div className="mt-12 grid gap-10 md:grid-cols-2 lg:gap-16">
                <div>
                  <h3 className={`text-sm font-semibold uppercase tracking-[0.12em] ${dark ? "text-white" : "text-carbon"}`}>Who we work with</h3>
                  <ul className="mt-5 space-y-4">
                    {t.who.map((w) => (
                      <li key={w} className={`flex gap-4 text-lg leading-relaxed ${dark ? "text-graphite-200" : "text-graphite"}`}>
                        <span className={`mt-[0.7rem] h-1.5 w-1.5 shrink-0 ${dark ? "bg-teal-400" : "bg-teal"}`} aria-hidden="true" />
                        {w}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className={`text-sm font-semibold uppercase tracking-[0.12em] ${dark ? "text-white" : "text-carbon"}`}>How it works</h3>
                  <ul className="mt-5 space-y-4">
                    {t.how.map((w) => (
                      <li key={w} className={`flex gap-4 text-lg leading-relaxed ${dark ? "text-graphite-200" : "text-graphite"}`}>
                        <span className={`mt-[0.7rem] h-1.5 w-1.5 shrink-0 ${dark ? "bg-teal-400" : "bg-teal"}`} aria-hidden="true" />
                        {w}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-12 flex flex-wrap gap-4">
                {t.link ? (
                  <Link href={t.link.href} className={dark ? "btn-lum" : "btn-carbon"}>{t.link.label} <Arrow /></Link>
                ) : (
                  <a href="#connect" className={dark ? "btn-lum" : "btn-carbon"}>{t.id === "channel" ? "Become a partner" : `Talk to us about ${t.short.toLowerCase()}`} <Arrow /></a>
                )}
              </div>
            </div>
          </section>
        );
      })}

      <section id="connect" className="scroll-mt-16 bg-teal py-20 lg:py-24 on-teal">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="type-h2 max-w-[14ch] text-carbon">Let&rsquo;s combine <em className="hl">strengths</em></h2>
            <p className="mt-5 max-w-[36ch] text-lg leading-relaxed text-carbon">Tell us about your organization and the kind of partnership you have in mind. We&rsquo;ll get back to you.</p>
          </div>
          <div className="bg-white p-6 sm:p-8 lg:col-span-7">
            <InquiryForm type="partnership" title="Partner with us" />
          </div>
        </div>
      </section>
    </>
  );
}
