import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Instrument_Serif } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Reveal from "@/components/Reveal";
import { JsonLd } from "@/components/ui";
import { SITE_URL, company } from "@/lib/company";

const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body", display: "swap", weight: ["400", "500", "600"] });
const serif = Instrument_Serif({ subsets: ["latin"], variable: "--font-serif", display: "swap", weight: "400", style: ["normal", "italic"] });

const description =
  "Cyfendry is an AI, business and technology consulting company. We help organizations turn AI into a practical business advantage, with the data, modernization, cybersecurity, governance and skills that make AI systems work.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Cyfendry | AI, Business and Technology Consulting", template: "%s | Cyfendry" },
  description,
  applicationName: "Cyfendry",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "Cyfendry", locale: "en_US", url: SITE_URL, title: "Cyfendry | AI, Business and Technology Consulting", description, images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Cyfendry, AI, business and technology consulting: Business as unusual" }] },
  twitter: { card: "summary_large_image", title: "Cyfendry | AI, Business and Technology Consulting", description, images: ["/og-image.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#111313" };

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
    <html lang="en" className={`${body.variable} ${serif.variable}`}>
      <body>
        <JsonLd data={org} />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <Reveal />
      </body>
    </html>
  );
}
