import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { JsonLd } from "@/components/ui";
import { SITE_URL, company } from "@/lib/company";

const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Inter_Tight({ subsets: ["latin"], variable: "--font-display", display: "swap", weight: ["500", "600", "700"] });

const description =
  "Cyfendry secures, governs and modernizes the systems organizations run on, including AI, for commercial companies and public-sector agencies.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Cyfendry | Cybersecurity, Governance, AI & Modernization", template: "%s | Cyfendry" },
  description,
  applicationName: "Cyfendry",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "Cyfendry", locale: "en_US", url: SITE_URL, title: "Cyfendry: technology decisions that hold up", description },
  twitter: { card: "summary_large_image", title: "Cyfendry: technology decisions that hold up", description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#101010" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.brand,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/cyfendry-logo-color.png`,
    slogan: company.tagline,
    address: { "@type": "PostalAddress", addressLocality: "Dallas", addressRegion: "TX", addressCountry: "US" },
  };
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>
        <JsonLd data={org} />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
