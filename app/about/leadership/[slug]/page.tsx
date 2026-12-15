import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, Breadcrumbs, CtaBand, JsonLd } from "@/components/ui";
import { SITE_URL, company, getLeader, publishedLeaders } from "@/lib/company";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publishedLeaders().map((l) => ({ slug: l.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = getLeader((await params).slug);
  if (!l) return {};
  return {
    title: `${l.name}, ${l.title}`,
    description: l.bio[0],
    alternates: { canonical: `/about/leadership/${l.slug}` },
    openGraph: { images: [{ url: l.photo }] },
  };
}

export default async function LeaderPage({ params }: Props) {
  const l = getLeader((await params).slug);
  if (!l) notFound();
  const first = l.name.split(" ")[0];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: l.name,
          jobTitle: l.title,
          image: `${SITE_URL}${l.photo}`,
          worksFor: { "@type": "Organization", name: company.shortName, url: SITE_URL },
          ...(l.linkedin ? { sameAs: [l.linkedin] } : {}),
        }}
      />
      <section className="bg-carbon">
        <div className="container-site pt-10 lg:pt-14">
          <Breadcrumbs items={[{ label: "About Us", href: "/about" }, { label: "Leadership", href: "/about/leadership" }, { label: l.name }]} />
        </div>
        <div className="container-site grid items-end gap-10 pb-16 pt-10 lg:grid-cols-12 lg:gap-12 lg:pb-24 lg:pt-14">
          <div className="lg:col-span-6 lg:pb-6">
            <h1 className="type-display font-semibold text-white">{l.name}</h1>
            <p className="mt-4 text-xl text-graphite-300 sm:text-2xl">{l.title}</p>
            {l.linkedin && (
              <a href={l.linkedin} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-teal-400 hover:text-teal-400">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.83v1.5h.05c.53-1 1.84-1.75 3.62-1.75 3.87 0 4.5 2.4 4.5 5.53v5.72h-4v-5.07c0-1.21-.02-2.77-1.69-2.77-1.69 0-1.95 1.32-1.95 2.68v5.16h-4v-11Z" /></svg>
                <span className="sr-only">{l.name} on LinkedIn (opens in a new tab)</span>
              </a>
            )}
          </div>
          <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden bg-carbon-700 lg:col-span-5 lg:col-start-8 lg:max-w-none">
            <Image src={l.photo} alt={`Portrait of ${l.name}`} fill priority sizes="(min-width: 1024px) 40vw, 28rem" className="object-cover object-top grayscale" />
          </div>
        </div>
        <div className="container-site grid gap-10 border-t border-white/10 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-4">
            <h2 className="type-h2 text-white">About {first}</h2>
            {l.credentials.length > 0 && (
              <div className="mt-10 border-t border-white/10 pt-8">
                <h3 className="eyebrow-dark">Qualifications</h3>
                <ul className="mt-5 space-y-3">
                  {l.credentials.map((c) => (
                    <li key={c} className="border-l-2 border-teal-400/60 pl-4 leading-snug text-white">{c}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-graphite-300 lg:col-span-7 lg:col-start-6">
            {l.bio.map((p) => <p key={p}>{p}</p>)}
            <Link href="/about/leadership" className="link-arrow-dark !mt-10 text-base">All leadership <Arrow /></Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
