import Link from "next/link";
import Photo from "@/components/Photo";
import type { Insight } from "@/lib/insights";

export const formatInsightDate = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

/**
 * Editorial card: photograph, topic, headline, and on larger cards the dek.
 * `size="lead"` is the featured story at the top of the index.
 */
export default function InsightCard({ insight: i, size = "standard", headingLevel = "h3" }: { insight: Insight; size?: "lead" | "standard"; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  const lead = size === "lead";
  return (
    <Link href={`/insights/${i.slug}`} className={`group block ${lead ? "lg:grid lg:grid-cols-12 lg:items-center lg:gap-10" : ""}`}>
      <div className={`overflow-hidden ${lead ? "lg:col-span-7" : ""}`}>
        <Photo
          src={i.image}
          alt=""
          className={`${lead ? "aspect-[16/10]" : "aspect-[3/2]"} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
          sizes={lead ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
        />
      </div>
      <div className={lead ? "mt-6 lg:col-span-5 lg:mt-0" : "mt-5"}>
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-teal-700">{i.topic}</p>
        <H className={`mt-3 font-medium tracking-tight text-carbon decoration-teal decoration-2 underline-offset-4 group-hover:underline ${lead ? "text-[clamp(1.9rem,1.3rem+1.8vw,2.9rem)] leading-[1.05]" : "text-xl leading-snug sm:text-[1.45rem]"}`}>
          {i.title}
        </H>
        {lead && <p className="mt-5 text-lg leading-relaxed text-graphite-600">{i.dek}</p>}
        <p className="mt-4 text-sm text-graphite-600">
          <time dateTime={i.date}>{formatInsightDate(i.date)}</time> · {i.readingTime}
        </p>
      </div>
    </Link>
  );
}
