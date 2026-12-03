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
  "Cyfendry Group provides cybersecurity, information technology, risk management, AI governance and mission support solutions for government agencies and federal contracting partners.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Cyfendry Group | Government Technology, Cybersecurity & Mission Support", template: "%s | Cyfendry Group" },
  description,
  applicationName: "Cyfendry Group",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "Cyfendry Group", locale: "en_US", url: SITE_URL, title: "Cyfendry Group — Always mission-ready.", description },
  twitter: { card: "summary_large_image", title: "Cyfendry Group — Always mission-ready.", description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#0A1633" };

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
