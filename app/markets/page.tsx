import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, CtaBand, PageHero } from "@/components/ui";
import { markets } from "@/lib/markets";

export const metadata: Metadata = {
  title: "Markets",
  description: "Cyfendry Group supports federal civilian agencies, defense and national security organizations, state and local governments, and prime contractors.",
  alternates: { canonical: "/markets" },
};

export default function MarketsPage() {
  return (
    <>
      <PageHero
        eyebrow="Markets"
        title="Supporting public-sector missions at every level"
        intro="Government customers share common obligations — security, accountability and responsible use of technology — but each market has its own requirements. Our support is shaped accordingly."
        crumbs={[{ label: "Markets" }]}
      />
      <section className="py-20">
        <div className="container-site grid gap-px bg-slate-200 md:grid-cols-2">
          {markets.map((m) => (
            <Link key={m.slug} href={`/markets/${m.slug}`} className="group flex flex-col bg-white p-8 lg:p-10">
              <h2 className="text-2xl font-semibold group-hover:text-teal">{m.name}</h2>
              <p className="mt-3 leading-relaxed text-slate-600">{m.intro[0]}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {m.priorities.map((p) => (
                  <li key={p.title} className="border border-slate-200 px-2.5 py-1 text-xs text-slate-600">{p.title}</li>
                ))}
              </ul>
              <span className="link-arrow mt-6">Explore {m.name} <Arrow /></span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
