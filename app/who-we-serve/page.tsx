import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, CtaBand, PageHero } from "@/components/ui";
import { audiences } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Who We Serve",
  description:
    "Cyfendry works with businesses and enterprises, and with the federal, state and local organizations that run public services.",
  alternates: { canonical: "/who-we-serve" },
};

export default function WhoWeServePage() {
  return (
    <>
      <PageHero
        title="Who we serve"
        intro="Businesses and governments play by different rules, but they bring us similar questions: where should AI do real work, is this system secure, and can we prove it? We shape the work to the rules each one plays by."
        crumbs={[{ label: "Who We Serve" }]}
      />
      <section className="py-20 lg:py-28">
        <div className="container-site grid gap-10 md:grid-cols-2 md:gap-14">
          {audiences.map((a, i) => (
            <Link key={a.href} href={a.href} className="group flex flex-col border-t-2 border-carbon pt-6 transition-colors hover:border-teal">
              <span className="text-sm font-semibold text-teal-700" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="type-h3 mt-4 transition-colors group-hover:text-teal-700">{a.label}</h2>
              <p className="mt-4 flex-1 leading-relaxed text-graphite-600">{a.description}</p>
              <span className="link-arrow mt-6">Explore {a.label} <Arrow /></span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
