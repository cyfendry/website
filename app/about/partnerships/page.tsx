import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, PageHero } from "@/components/ui";
import InquiryForm from "@/components/InquiryForm";
import Photo from "@/components/Photo";
import { collaborationAreas } from "@/lib/partners";

export const metadata: Metadata = {
  title: "Partnerships",
  description:
    "Cyfendry collaborates across technology, business and education: technology partnerships, strategic collaborations and public sector partnerships.",
  alternates: { canonical: "/about/partnerships" },
};

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        title="Good thinking *travels further*"
        intro="Interesting things happen when different perspectives come together. We believe collaboration across technology, business and education creates new possibilities for the organizations we serve."
        crumbs={[{ label: "About Us", href: "/about" }, { label: "Partnerships" }]}
        visual={
          <Photo
            src="/images/collaboration.jpg"
            alt="People working together around a table and a wall of notes"
            className="aspect-[4/3] lg:aspect-[4/5]"
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
        }
      >
        <a href="#connect" className="btn-lum">
          Connect with us <Arrow />
        </a>
      </PageHero>

      <section className="py-20 lg:py-28">
        <div className="container-site">
          <h2 className="type-h2">Areas of collaboration</h2>
          <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-3">
            {collaborationAreas.map((a) => (
              <article key={a.id} id={a.id} className="flex flex-col border-t-2 border-carbon pt-6">
                <h3 className="type-h3">{a.name}</h3>
                <p className="mt-4 flex-1 text-lg leading-relaxed text-graphite-600">{a.summary}</p>
                {a.link && (
                  <Link href={a.link.href} className="link-arrow mt-6">
                    {a.link.label} <Arrow />
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="connect" className="scroll-mt-8 bg-chalk py-20 lg:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="type-h2 max-w-[14ch]">Let&rsquo;s explore what&rsquo;s possible</h2>
            <p className="mt-5 max-w-[36ch] text-lg leading-relaxed text-graphite-600">Have an idea for working together? We&rsquo;d like to hear it.</p>
          </div>
          <div className="bg-white p-6 sm:p-8 lg:col-span-7">
            <InquiryForm type="partnership" title="Connect with us" />
          </div>
        </div>
      </section>
    </>
  );
}
