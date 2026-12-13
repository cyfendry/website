import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/ui";
import ScrollX from "@/components/ScrollX";
import { publishedNaics } from "@/lib/company";
import { publishedCapabilities } from "@/lib/capabilities";

export const metadata: Metadata = {
  title: "NAICS Codes",
  description: "NAICS codes for Cyfendry Group LLC, including primary NAICS 541512, mapped to cybersecurity, IT, AI governance and mission support capabilities.",
  alternates: { canonical: "/government-contracting/naics-codes" },
};

export default function NaicsPage() {
  const codes = publishedNaics();
  const caps = publishedCapabilities();
  return (
    <>
      <PageHero title="NAICS codes" intro="The North American Industry Classification System codes under which Cyfendry Group pursues government technology and professional services work." crumbs={[{ label: "Public Sector", href: "/public-sector" }, { label: "NAICS Codes" }]} />
      <section className="py-16 lg:py-20">
        <div className="container-site">
          <ScrollX label="NAICS codes table">
            <table className="w-full min-w-[640px] text-left">
              <caption className="sr-only">NAICS codes and supported capabilities</caption>
              <thead>
                <tr className="border-b-2 border-carbon text-xs uppercase tracking-wider text-graphite-500">
                  <th scope="col" className="py-3 pr-6 font-semibold">Code</th>
                  <th scope="col" className="py-3 pr-6 font-semibold">Title</th>
                  <th scope="col" className="py-3 pr-6 font-semibold">Supports</th>
                  <th scope="col" className="py-3 font-semibold">Capability areas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-carbon/10">
                {codes.map((n) => (
                  <tr key={n.code} className="align-top">
                    <td className="py-5 pr-6 font-mono text-lg text-carbon">
                      {n.code}
                      {n.primary && <span className="mt-1 block font-sans text-[11px] font-semibold uppercase tracking-wider text-teal-700">Primary</span>}
                    </td>
                    <td className="py-5 pr-6 font-semibold text-carbon">{n.title}</td>
                    <td className="py-5 pr-6 text-[15px] text-graphite-600">{n.supports}</td>
                    <td className="py-5 text-[15px]">
                      {caps.filter((c) => c.naics.includes(n.code)).map((c) => (
                        <Link key={c.slug} href={`/capabilities/${c.slug}`} className="block py-1 text-carbon transition-colors hover:text-teal-700">{c.short}</Link>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollX>
          <p className="mt-10 max-w-2xl text-sm leading-relaxed text-graphite-500">
            Size standards are set by the SBA for each NAICS code. Current registration details, including the codes listed in SAM.gov, can be confirmed through SAM.gov entity search.
          </p>
        </div>
      </section>
      <CtaBand title="Conducting market research?" body="Send us your sources-sought notice or RFI. We respond to requirements that align with our capabilities." primary={{ label: "Procurement Contact", href: "/government-contracting/procurement-contact" }} secondary={{ label: "Capability Statement", href: "/government-contracting/capability-statement" }} />
    </>
  );
}
