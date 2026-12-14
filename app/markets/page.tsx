import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, CtaBand, PageHero } from "@/components/ui";
import { markets } from "@/lib/markets";

export const metadata: Metadata = {
  title: "Who We Serve",
  description: "Cyfendry serves commercial and enterprise organizations, federal civilian agencies, defense and national security organizations, state and local governments, and prime contractors.",
  alternates: { canonical: "/markets" },
};

export default function MarketsPage() {
  return (
    <>
      <PageHero
        title="Who we serve"
        intro="Commercial companies and government agencies answer to different rules, but they bring us similar questions: is this system secure, who owns the risk, and can we show it? We shape the work to the requirements each market carries."
        crumbs={[{ label: "Who We Serve" }]}
      />
      <section className="py-20">
        <div className="container-site">
        <div className="grid gap-px bg-carbon/10 md:grid-cols-2">
          <Link href="/public-sector" className="group flex flex-col bg-carbon p-8 md:col-span-2 lg:p-10">
            <h2 className="text-2xl font-semibold text-white group-hover:text-teal-400">Public Sector contracting</h2>
            <p className="mt-3 max-w-[70ch] leading-relaxed text-graphite-300">Cybersecurity, governance, AI and mission support for federal, state and local agencies.</p>
            <span className="link-arrow-dark mt-6">Public Sector <Arrow /></span>
          </Link>
          {markets.map((m) => (
            <Link key={m.slug} href={`/markets/${m.slug}`} className="group flex flex-col bg-white p-8 md:last:col-span-2 lg:p-10">
              <h2 className="text-2xl font-semibold group-hover:text-teal-700">{m.name}</h2>
              <p className="mt-3 leading-relaxed text-graphite-600">{m.intro[0]}</p>
              <span className="link-arrow mt-6">Explore {m.name} <Arrow /></span>
            </Link>
          ))}
        </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
