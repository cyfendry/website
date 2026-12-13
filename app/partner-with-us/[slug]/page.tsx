import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckList, PageHero } from "@/components/ui";
import InquiryForm from "@/components/InquiryForm";
import { getPartnerPath, partnerPaths } from "@/lib/partners";
import { procurementEmail } from "@/lib/company";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return partnerPaths.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPartnerPath((await params).slug);
  if (!p) return {};
  return { title: p.name, description: p.summary, alternates: { canonical: `/partner-with-us/${p.slug}` } };
}

export default async function PartnerPathPage({ params }: Props) {
  const p = getPartnerPath((await params).slug);
  if (!p) notFound();
  const others = partnerPaths.filter((o) => o.slug !== p.slug);
  return (
    <>
      <PageHero title={p.name} intro={p.summary} crumbs={[{ label: "Partner With Us", href: "/partner-with-us" }, { label: p.name }]} />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="prose-site lg:col-span-7">
            {p.intro.map((t) => <p key={t} className="!text-lg">{t}</p>)}
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="border-t border-carbon/15 pt-6">
              <h2 className="subhead mb-4">What we look for</h2>
              <CheckList items={p.whatWeLookFor} />
            </div>
          </aside>
        </div>
      </section>
      <section className="border-t border-carbon/10 py-16">
        <div className="container-site">
          <h2 className="type-h2 font-semibold">What Cyfendry brings</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {p.whatWeBring.map((w) => (
              <div key={w.title} className="border-t-2 border-carbon pt-5">
                <h3 className="text-lg font-semibold">{w.title}</h3>
                <p className="mt-2 leading-relaxed text-graphite-600">{w.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-carbon py-16">
        <div className="container-site">
          <h2 className="type-h2 font-semibold text-white">Process</h2>
          <ol className="mt-8 grid gap-x-8 gap-y-8 md:grid-cols-4">
            {p.process.map((s, i) => (
              <li key={s.step} className="border-t border-white/15 pt-6">
                <span className="font-mono text-xs text-teal-300">Step {i + 1}</span>
                <h3 className="mt-2 font-semibold text-white">{s.step}</h3>
                <p className="mt-2 text-sm leading-relaxed text-graphite-300">{s.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-chalk py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="type-h2 font-semibold">Start the conversation</h2>
            <p className="mt-4 leading-relaxed text-graphite-600">Share what you can at this stage. Please do not send proprietary or source-selection information until an NDA is in place.</p>
            <h3 className="subhead mb-3 mt-10">Other ways to partner</h3>
            <ul className="space-y-2">
              {others.map((o) => <li key={o.slug}><Link href={`/partner-with-us/${o.slug}`} className="font-semibold text-carbon transition-colors hover:text-teal-700">{o.name}</Link></li>)}
            </ul>
          </div>
          <div className="bg-white p-6 sm:p-8 lg:col-span-7 lg:col-start-6">
            <InquiryForm type={p.formType} fallbackEmail={procurementEmail()} />
          </div>
        </div>
      </section>
    </>
  );
}
