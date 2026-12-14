import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow, CtaBand, PageHero } from "@/components/ui";
import { audiences } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Who We Serve",
  description:
    "Cyfendry works with commercial organizations and with federal, state and local government.",
  alternates: { canonical: "/who-we-serve" },
};

export default function WhoWeServePage() {
  return (
    <>
      <PageHero
        title="Who we serve"
        intro="Companies and public institutions bring us similar questions: where AI should do real work, what to modernize first and how to keep it all secure. We bring the same expertise to both."
        crumbs={[{ label: "Who We Serve" }]}
      />
      <section className="py-20 lg:py-28">
        <div className="container-site grid gap-12 md:grid-cols-2 md:gap-10">
          {audiences.map((a) => (
            <Link key={a.href} href={a.href} className="group block">
              {a.image && (
                <span className="relative block aspect-[4/3] overflow-hidden bg-carbon-700">
                  <Image src={a.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover grayscale transition-transform duration-slow group-hover:scale-[1.03]" />
                </span>
              )}
              <h2 className="type-h2 mt-8 transition-colors group-hover:text-teal-700">{a.label}</h2>
              <p className="mt-3 text-lg leading-relaxed text-graphite-600">{a.description}</p>
              <span className="link-arrow mt-5">Explore {a.label} <Arrow /></span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
