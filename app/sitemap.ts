import type { MetadataRoute } from "next";
import { SITE_URL, publishedLeaders } from "@/lib/company";
import { serviceHref, services } from "@/lib/services";
import { marketHref, markets } from "@/lib/markets";
import { insights } from "@/lib/insights";
import { industries, industryHref } from "@/lib/industries";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services",
    ...services.map(serviceHref),
    "/services/readiness-assessments",
    "/industries",
    ...industries.map(industryHref),
    "/public-sector",
    ...markets.filter((m) => m.sector === "public").map(marketHref),
    "/public-sector/mission-support",
    "/public-sector/procurement",
    "/public-sector/teaming",
    "/about",
    "/about/leadership",
    ...publishedLeaders().map((l) => `/about/leadership/${l.slug}`),
    "/about/purpose",
    "/partners",
    "/insights",
    ...insights.map((i) => `/insights/${i.slug}`),
    "/careers",
    "/contact",
    "/privacy-policy",
    "/accessibility",
  ];
  return paths.map((p) => ({ url: `${SITE_URL}${p === "/" ? "" : p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : p.split("/").length > 2 ? 0.6 : 0.8 }));
}
