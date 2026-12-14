import type { Metadata } from "next";
import HomeHero from "@/components/HomeHero";

/**
 * Alternative campaign headline for comparison with the live homepage hero.
 * Not linked from the site, not in the sitemap and excluded from search.
 * "Business as unusual" is a known phrase with an existing trademark (Beazley plc),
 * so it is a concept for review only, not cleared campaign language.
 */
export const metadata: Metadata = {
  title: "Hero concept: Business as unusual",
  robots: { index: false, follow: false },
};

export default function BusinessAsUnusualConcept() {
  return (
    <>
      <HomeHero headline={<>Business as <em className="hl">unusual</em></>} />
      <section className="py-16">
        <div className="container-site max-w-3xl text-graphite-600">
          <p className="text-sm font-semibold text-teal-700">Review only</p>
          <p className="mt-3 text-lg leading-relaxed">
            This page compares an alternative campaign headline with the homepage hero, which uses &ldquo;AI means business&rdquo;. The supporting headline, narrative and call to action are identical so the headlines can be judged on their own.
          </p>
        </div>
      </section>
    </>
  );
}
