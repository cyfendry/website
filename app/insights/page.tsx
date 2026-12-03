import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import { insights } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Insights",
  description: "Perspectives from Cyfendry Group on cybersecurity, risk management, AI governance and government teaming.",
  alternates: { canonical: "/insights" },
};

const fmt = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

export default function InsightsPage() {
  return (
    <>
      <PageHero eyebrow="Insights" title="Perspectives for government programs" intro="Practical guidance on security, risk, AI governance and contracting for program offices and partners." crumbs={[{ label: "Insights" }]} />
      <section className="py-16 lg:py-20">
        <div className="container-site">
          <ul className="divide-y divide-slate-200 border-y border-slate-200">
            {insights.map((a) => (
              <li key={a.slug}>
                <Link href={`/insights/${a.slug}`} className="group grid gap-3 py-8 md:grid-cols-12">
                  <div className="md:col-span-3">
                    <span className="eyebrow">{a.topic}</span>
                    <p className="mt-2 text-sm text-slate-500">{fmt(a.date)} · {a.readingTime}</p>
                  </div>
                  <div className="md:col-span-8">
                    <h2 className="text-2xl font-semibold leading-snug group-hover:text-teal">{a.title}</h2>
                    <p className="mt-2 leading-relaxed text-slate-600">{a.dek}</p>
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
