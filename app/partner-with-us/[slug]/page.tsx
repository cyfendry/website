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
      <PageHero eyebrow="Partner With Us" title={p.name} intro={p.summary} crumbs={[{ label: "Partner With Us", href: "/partner-with-us" }, { label: p.name }]} />
      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="prose-site lg:col-span-7">
            {p.intro.map((t) => <p key={t} className="!text-lg">{t}</p>)}
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="border-l-2 border-teal bg-mist p-6">
              <h2 className="eyebrow mb-4">What we look for</h2>
              <CheckList items={p.whatWeLookFor} />
            </div>
          </aside>
        </div>
      </section>
      <section className="border-t border-slate-200 py-16">
        <div className="container-site">
          <h2 className="text-3xl font-semibold">What Cyfendry brings</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {p.whatWeBring.map((w) => (
              <div key={w.title} className="border-t-2 border-navy pt-5">
                <h3 className="text-lg font-semibold">{w.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{w.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-navy py-16">
        <div className="texture-grid absolute inset-0" aria-hidden="true" />
        <div className="container-site relative">
          <h2 className="text-3xl font-semibold text-white">Process</h2>
          <ol className="mt-8 grid gap-px bg-white/10 md:grid-cols-4">
            {p.process.map((s, i) => (
              <li key={s.step} className="bg-navy p-6">
                <span className="font-mono text-xs text-teal-300">Step {i + 1}</span>
                <h3 className="mt-2 font-semibold text-white">{s.step}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{s.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-mist py-16 lg:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-3xl font-semibold leading-tight">Start the conversation</h2>
            <p className="mt-4 leading-relaxed text-slate-600">Share what you can at this stage. Please do not send proprietary or source-selection information until an NDA is in place.</p>
            <h3 className="eyebrow mb-3 mt-10">Other ways to partner</h3>
            <ul className="space-y-2">
              {others.map((o) => <li key={o.slug}><Link href={`/partner-with-us/${o.slug}`} className="font-semibold text-navy hover:text-teal">{o.name}</Link></li>)}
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
