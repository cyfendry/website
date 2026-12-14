import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import { insights } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Insights",
  description: "Perspectives from Cyfendry on cybersecurity, risk management, AI governance and technology modernization.",
  alternates: { canonical: "/insights" },
};

const fmt = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

export default function InsightsPage() {
  return (
    <>
      <PageHero title="Perspectives" intro="Practical thinking from the Cyfendry team on AI agents, enterprise AI adoption, workforce readiness, technology modernization, cybersecurity and governance." crumbs={[{ label: "Insights" }]} />
      <section className="py-16 lg:py-20">
        <div className="container-site">
          <ul className="divide-y divide-carbon/10 border-y border-carbon/10">
            {insights.map((a) => (
              <li key={a.slug}>
                <Link href={`/insights/${a.slug}`} className="group grid gap-3 py-8 md:grid-cols-12">
                  <div className="md:col-span-3">
                    <span className="eyebrow">{a.topic}</span>
                    <p className="mt-2 text-sm text-graphite-600">{fmt(a.date)} · {a.readingTime}</p>
                  </div>
                  <div className="md:col-span-8">
                    <h2 className="text-2xl font-medium leading-snug group-hover:text-teal-700">{a.title}</h2>
                    <p className="mt-2 leading-relaxed text-graphite-600">{a.dek}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
