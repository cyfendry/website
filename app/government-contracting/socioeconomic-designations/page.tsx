import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui";
import { publishedDesignations } from "@/lib/company";

export const metadata: Metadata = {
  title: "Socioeconomic Designations",
  description: "Verified socioeconomic designations for Cyfendry Group LLC.",
  alternates: { canonical: "/government-contracting/socioeconomic-designations" },
};

const kindLabel = { "sba-certified": "SBA certification", "self-represented": "Self-represented in SAM.gov", "third-party": "Third-party certification" };

/** Hidden (404) until at least one designation is verified in lib/company.ts. */
export default function DesignationsPage() {
  const list = publishedDesignations();
  if (!list.length) notFound();
  return (
    <>
      <PageHero eyebrow="Government Contracting" title="Socioeconomic designations" intro="Designations below are listed only where current supporting documentation is on file." crumbs={[{ label: "Government Contracting", href: "/government-contracting" }, { label: "Socioeconomic Designations" }]} />
      <section className="py-16">
        <div className="container-site">
          <ul className="divide-y divide-slate-200 border-y border-slate-200">
            {list.map((d) => (
              <li key={d.name} className="grid gap-2 py-6 md:grid-cols-12">
                <h2 className="text-xl font-semibold md:col-span-5">{d.name}</h2>
                <p className="text-slate-600 md:col-span-4">{kindLabel[d.kind]}</p>
                <p className="text-sm text-slate-500 md:col-span-3">{d.certifyingBody}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
