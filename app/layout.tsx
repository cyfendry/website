import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { JsonLd } from "@/components/ui";
import { SITE_URL, company, publishedIdentifiers, publishedNaics } from "@/lib/company";

const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Inter_Tight({ subsets: ["latin"], variable: "--font-display", display: "swap", weight: ["500", "600", "700"] });

const description =
  "Cyfendry is a technology and professional services firm bringing together cybersecurity, governance, artificial intelligence and modernization for commercial and public-sector organizations.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Cyfendry | Technology, Security & Intelligence", template: "%s | Cyfendry" },
  description,
  applicationName: "Cyfendry",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "Cyfendry", locale: "en_US", url: SITE_URL, title: "Cyfendry — Progress without compromise.", description },
  twitter: { card: "summary_large_image", title: "Cyfendry — Progress without compromise.", description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#101010" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const ids = publishedIdentifiers();
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.brand,
    legalName: company.legalName,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/cyfendry-logo-color.png`,
    slogan: company.tagline,
    email: company.email,
    telephone: "+1-945-248-8808",
    address: { "@type": "PostalAddress", addressLocality: "Dallas", addressRegion: "TX", addressCountry: "US" },
    naics: publishedNaics().map((n) => n.code).join(", "),
    identifier: ids.map((i) => ({ "@type": "PropertyValue", name: i.label, value: i.value })),
    department: { "@type": "Organization", name: "Crestwell Services", description: "Commercial cleaning and facility services operating brand of Cyfendry Group LLC" },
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
