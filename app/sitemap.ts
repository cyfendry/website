import type { MetadataRoute } from "next";
import { SITE_URL, publishedLeaders } from "@/lib/company";
import { serviceHref, services } from "@/lib/services";
import { marketHref, markets } from "@/lib/markets";
import { partnerPaths } from "@/lib/partners";
import { insights } from "@/lib/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services",
    ...services.map(serviceHref),
    "/who-we-serve",
    "/public-sector",
    ...markets.map(marketHref),
    "/public-sector/mission-support",
    "/public-sector/procurement",
    "/about",
    "/about/leadership",
    ...publishedLeaders().map((l) => `/about/leadership/${l.slug}`),
    "/about/mission-vision-values",
    "/partner-with-us",
    ...partnerPaths.map((p) => `/partner-with-us/${p.slug}`),
    "/insights",
    ...insights.map((i) => `/insights/${i.slug}`),
    "/careers",
    "/contact",
    "/privacy-policy",
    "/accessibility",
  ];
  return paths.map((p) => ({ url: `${SITE_URL}${p === "/" ? "" : p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : p.split("/").length > 2 ? 0.6 : 0.8 }));
}
