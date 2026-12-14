import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow } from "@/components/ui";
import IntelligenceMesh from "@/components/mesh/IntelligenceMesh";

/**
 * Homepage hero in three layers: a campaign headline, a point of view, and a short
 * narrative that connects the view to what Cyfendry does. The mesh sits behind the
 * words at every size; on phones the hero is only as tall as its content.
 */
export default function HomeHero({ headline }: { headline: ReactNode }) {
  return (
    <section className="on-dark relative isolate -mt-16 overflow-hidden bg-carbon lg:-mt-[72px] lg:flex lg:min-h-[100svh] lg:items-end">
      <IntelligenceMesh className="-z-10" color="#008D83" highlight="#53D5C3" controlLabel="background animation" />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(17,19,19,0.85)_0%,rgba(17,19,19,0.3)_55%,transparent_80%)] max-lg:bg-[linear-gradient(0deg,rgba(17,19,19,0.9)_40%,rgba(17,19,19,0.25)_100%)]"
        aria-hidden="true"
      />
      <div className="container-site w-full pb-16 pt-28 sm:pt-36 lg:pb-28 lg:pt-56">
        <h1 className="type-hero max-w-[10ch] animate-rise text-white">{headline}</h1>
        <div className="mt-10 max-w-[36rem] animate-rise [animation-delay:200ms] lg:ml-[40%] lg:mt-16">
          <p className="text-2xl font-semibold tracking-tight text-white sm:text-[2rem]">Change worth making</p>
          <p className="mt-5 text-lg leading-relaxed text-graphite-200 sm:text-xl">
            The way we work is changing, and so is what technology can do for us. We help organizations decide what&rsquo;s worth changing in their business and bring the expertise to make it happen.
          </p>
          <Link href="/services" className="btn-lum mt-9">
            See what we do <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
