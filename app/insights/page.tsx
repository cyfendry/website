import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/ui";
import InsightCard from "@/components/InsightCard";
import { insights } from "@/lib/insights";

export const metadata: Metadata = {
  title: "AI Insights",
  description: "Practical thinking from Cyfendry on AI strategy, AI agents, governance, data and the skills that make AI work.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  const [lead, ...rest] = insights;
  return (
    <>
      <PageHero
        title="Insights"
        intro="Practical thinking on putting AI to work: strategy, agents, governance, data and the skills that hold it all together."
        crumbs={[{ label: "Insights" }]}
      />
      <section className="py-16 lg:py-24">
        <div className="container-site">
          <h2 className="sr-only">Featured</h2>
          <InsightCard insight={lead} size="lead" />
        </div>
      </section>
      <section className="border-t border-carbon/10 py-16 lg:py-24">
        <div className="container-site">
          <h2 className="type-h3">Latest thinking</h2>
          <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2">
            {rest.slice(0, 2).map((i) => (
              <InsightCard key={i.slug} insight={i} />
            ))}
          </div>
          <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {rest.slice(2).map((i) => (
              <InsightCard key={i.slug} insight={i} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
