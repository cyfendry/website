import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, Breadcrumbs, CtaBand, JsonLd } from "@/components/ui";
import { getInsight, insights } from "@/lib/insights";
import { SITE_URL } from "@/lib/company";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getInsight((await params).slug);
  if (!a) return {};
  return { title: a.title, description: a.dek, alternates: { canonical: `/insights/${a.slug}` }, openGraph: { type: "article", title: a.title, description: a.dek, publishedTime: a.date } };
}

export default async function InsightPage({ params }: Props) {
  const a = getInsight((await params).slug);
  if (!a) notFound();
  const more = insights.filter((i) => i.slug !== a.slug);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.dek, datePublished: a.date, author: { "@type": "Organization", name: "Cyfendry Group" }, publisher: { "@type": "Organization", name: "Cyfendry Group" }, mainEntityOfPage: `${SITE_URL}/insights/${a.slug}` }} />
      <article>
        <header className="border-b border-slate-200 bg-mist">
          <div className="container-site max-w-4xl py-14 lg:py-20">
            <Breadcrumbs dark={false} items={[{ label: "Insights", href: "/insights" }, { label: a.topic }]} />
            <p className="eyebrow mb-4">{a.topic}</p>
            <h1 className="text-[2rem] font-semibold leading-tight sm:text-5xl">{a.title}</h1>
            <p className="mt-5 text-xl leading-relaxed text-slate-600">{a.dek}</p>
            <p className="mt-6 text-sm text-slate-500">Cyfendry Group · {new Date(a.date + "T12:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })} · {a.readingTime}</p>
          </div>
        </header>
        <div className="container-site max-w-3xl py-14 text-[17px]">
          <div className="prose-site">
            {a.body.map((b, i) =>
              b.type === "h2" ? <h2 key={i}>{b.text}</h2> : b.type === "ul" ? <ul key={i}>{b.items.map((it) => <li key={it}>{it}</li>)}</ul> : <p key={i}>{b.text}</p>
            )}
          </div>
          <p className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-500">This article is general information, not legal or contractual advice. Refer to the cited publications and your contracting officer for requirements that apply to a specific acquisition.</p>
        </div>
      </article>
      <section className="border-t border-slate-200 bg-mist py-14">
        <div className="container-site">
          <h2 className="eyebrow mb-6">More insights</h2>
          <div className="grid gap-8 md:grid-cols-2">
            {more.map((m) => (
              <Link key={m.slug} href={`/insights/${m.slug}`} className="group border-t border-navy/20 pt-4">
                <span className="text-lg font-semibold text-navy group-hover:text-teal">{m.title}</span>
                <span className="link-arrow mt-2 flex">Read <Arrow /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
