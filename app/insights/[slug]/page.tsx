import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, Breadcrumbs, JsonLd } from "@/components/ui";
import Photo from "@/components/Photo";
import InsightCard, { formatInsightDate } from "@/components/InsightCard";
import { getInsight, insights, type Block } from "@/lib/insights";
import { serviceHref, services } from "@/lib/services";
import { SITE_URL } from "@/lib/company";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getInsight((await params).slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.dek,
    alternates: { canonical: `/insights/${a.slug}` },
    openGraph: { type: "article", title: a.title, description: a.dek, publishedTime: a.date, images: [{ url: a.image, alt: a.imageAlt }] },
    twitter: { card: "summary_large_image", title: a.title, description: a.dek, images: [a.image] },
  };
}

function BodyBlock({ b }: { b: Block }) {
  switch (b.type) {
    case "h2":
      return <h2 className="mb-4 mt-14 text-[1.75rem] font-medium leading-tight tracking-tight text-carbon">{b.text}</h2>;
    case "ul":
      return (
        <ul className="mb-7 space-y-3">
          {b.items.map((it) => (
            <li key={it} className="flex gap-4 leading-relaxed text-graphite">
              <span className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 bg-teal" aria-hidden="true" />
              {it}
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="my-12 border-l-2 border-teal pl-6 font-serif text-[clamp(1.7rem,1.3rem+1.2vw,2.3rem)] italic leading-[1.15] text-carbon">
          {b.text}
        </blockquote>
      );
    case "steps":
      return (
        <ol className="my-8 grid gap-px overflow-hidden bg-carbon/10">
          {b.items.map((s, n) => (
            <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-4 bg-white p-6 sm:grid-cols-[4rem_1fr]">
              <span className="font-serif text-4xl italic leading-none text-teal-700" aria-hidden="true">{n + 1}</span>
              <div>
                <h3 className="text-lg font-semibold text-carbon"><span className="sr-only">Step {n + 1}: </span>{s.title}</h3>
                <p className="mt-2 leading-relaxed text-graphite">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      );
    default:
      return <p className="mb-6 leading-[1.75] text-graphite">{b.text}</p>;
  }
}

export default async function InsightPage({ params }: Props) {
  const a = getInsight((await params).slug);
  if (!a) notFound();
  const service = services.find((s) => s.slug === a.service) ?? services[0];
  const others = insights.filter((i) => i.slug !== a.slug);
  const related = [...others.filter((i) => i.service === a.service), ...others.filter((i) => i.service !== a.service)].slice(0, 3);
  const date = formatInsightDate(a.date);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          description: a.dek,
          image: `${SITE_URL}${a.image}`,
          datePublished: a.date,
          author: { "@type": "Organization", name: "Cyfendry" },
          publisher: { "@type": "Organization", name: "Cyfendry" },
          mainEntityOfPage: `${SITE_URL}/insights/${a.slug}`,
        }}
      />
      <article>
        <header className="bg-chalk">
          <div className="container-site pb-12 pt-10 lg:pb-16 lg:pt-14">
            <Breadcrumbs dark={false} items={[{ label: "Insights", href: "/insights" }, { label: a.topic }]} />
            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.12em] text-teal-700">{a.topic}</p>
            <h1 className="type-h1 mt-4 max-w-[22ch]">{a.title}</h1>
            <p className="mt-6 max-w-[60ch] text-xl leading-relaxed text-graphite-600">{a.dek}</p>
            <p className="mt-8 text-sm text-graphite-600">
              By <span className="font-semibold text-carbon">Cyfendry</span> · <time dateTime={a.date}>{date}</time> · {a.readingTime}
            </p>
          </div>
        </header>
        <div className="container-site">
          <Photo src={a.image} alt={a.imageAlt} className="aspect-[16/9] lg:aspect-[21/9]" sizes="(min-width: 1440px) 1360px, 100vw" />
        </div>

        <div className="container-site grid gap-14 py-14 lg:grid-cols-12 lg:gap-10 lg:py-20">
          <div className="text-[17.5px] lg:col-span-7 lg:col-start-1">
            <section aria-labelledby="tldr" className="mb-12 border-t-2 border-teal bg-chalk p-7 sm:p-8">
              <h2 id="tldr" className="text-sm font-semibold uppercase tracking-[0.12em] text-carbon">At a glance</h2>
              <ul className="mt-5 space-y-4">
                {a.takeaways.map((t) => (
                  <li key={t} className="flex gap-4 leading-relaxed text-carbon">
                    <span className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 bg-teal" aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </section>
            {a.body.map((b, i) => (
              <BodyBlock key={i} b={b} />
            ))}
            <p className="mt-12 border-t border-carbon/10 pt-6 text-sm text-graphite-600">
              This article shares Cyfendry&rsquo;s perspective and general guidance. It is not legal, regulatory or compliance advice for a specific situation.
            </p>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-28">
              <div className="on-dark bg-carbon p-8 text-white">
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-teal-400">How we can help</p>
                <p className="mt-4 text-2xl font-medium leading-snug tracking-tight">{service.name}</p>
                <p className="mt-3 leading-relaxed text-graphite-300">{service.summary}</p>
                <Link href={serviceHref(service)} className="btn-lum mt-7">
                  Explore {service.short} <Arrow />
                </Link>
              </div>
              <div className="mt-6 border-t border-carbon/15 pt-6">
                <p className="font-medium text-carbon">Want to talk this through?</p>
                <Link href="/contact" className="link-arrow mt-3">
                  Get in touch <Arrow />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </article>

      <section className="border-t border-carbon/10 bg-chalk py-16 lg:py-24">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className="type-h3">You might also like</h2>
            <Link href="/insights" className="link-arrow">All insights <Arrow /></Link>
          </div>
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <InsightCard key={r.slug} insight={r} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
