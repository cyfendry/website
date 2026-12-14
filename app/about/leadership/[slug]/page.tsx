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
        }}
      />
      <section className="bg-carbon">
        <div className="container-site pb-14 pt-10 lg:pt-14">
          <Breadcrumbs items={[{ label: "About Us", href: "/about" }, { label: "Leadership", href: "/about/leadership" }, { label: l.name }]} />
          <h1 className="type-display mt-10 font-semibold text-white lg:mt-14">{l.name}</h1>
          <p className="mt-4 text-xl text-graphite-300 sm:text-2xl">{l.title}</p>
        </div>
        <div className="container-site">
          <div className="relative aspect-[4/3] overflow-hidden bg-carbon-700 sm:aspect-[16/9] lg:aspect-[21/9]">
            <Image src={l.photo} alt={`Portrait of ${l.name}`} fill priority sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover object-[50%_22%] grayscale" />
          </div>
        </div>
        <div className="container-site grid gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <h2 className="type-h2 font-semibold text-white lg:col-span-4">About {first}</h2>
          <div className="space-y-5 text-lg leading-relaxed text-graphite-300 lg:col-span-7 lg:col-start-6">
            {l.bio.map((p) => <p key={p}>{p}</p>)}
            {l.credentials.length > 0 && (
              <p className="border-t border-white/10 pt-5 text-base">
                <span className="font-semibold text-white">Individual credentials:</span> {l.credentials.join(", ")}
              </p>
            )}
            <Link href="/about/leadership" className="link-arrow-dark !mt-10 text-base">All leadership <Arrow /></Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
