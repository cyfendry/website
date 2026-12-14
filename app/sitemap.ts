import type { MetadataRoute } from "next";
import { SITE_URL, publishedLeaders } from "@/lib/company";
import { publishedCapabilities } from "@/lib/capabilities";
import { markets } from "@/lib/markets";
import { partnerPaths } from "@/lib/partners";
import { insights } from "@/lib/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/capabilities",
    ...publishedCapabilities().map((c) => `/capabilities/${c.slug}`),
    "/markets",
    ...markets.map((m) => `/markets/${m.slug}`),
    "/public-sector",
    "/public-sector/mission-support",
    "/government-contracting/procurement-contact",
    "/about",
    "/about/leadership",
    ...publishedLeaders().map((l) => `/about/leadership/${l.slug}`),
    "/about/mission-vision-values",
    "/academy",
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
