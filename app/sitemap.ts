import type { MetadataRoute } from "next";
import { SITE_URL, publishedLeaders } from "@/lib/company";
import { serviceHref, services } from "@/lib/services";
import { marketHref, markets } from "@/lib/markets";
import { insights } from "@/lib/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services",
    ...services.map(serviceHref),
    "/who-we-serve",
    "/government",
    ...markets.map(marketHref),
    "/government/mission-support",
    "/government/procurement",
    "/government/teaming",
    "/about",
    "/about/leadership",
    ...publishedLeaders().map((l) => `/about/leadership/${l.slug}`),
    "/about/purpose",
    "/about/partnerships",
    "/insights",
    ...insights.map((i) => `/insights/${i.slug}`),
    "/careers",
    "/contact",
    "/privacy-policy",
    "/accessibility",
  ];
  return paths.map((p) => ({ url: `${SITE_URL}${p === "/" ? "" : p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : p.split("/").length > 2 ? 0.6 : 0.8 }));
}
