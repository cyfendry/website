import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import InquiryForm from "@/components/InquiryForm";
import { company } from "@/lib/company";

const routes = [
  { label: "Public sector procurement", body: "RFIs, sources-sought notices, solicitations and vendor documentation.", href: "/government-contracting/procurement-contact" },
  { label: "Teaming and partnerships", body: "Prime contractors and complementary firms pursuing a requirement together.", href: "/partner-with-us" },
  { label: "Cyfendry Academy", body: "AI agents, AI governance, certification preparation and corporate training.", href: "/academy" },
  { label: "Careers", body: "Join our talent network for current and upcoming roles.", href: "/careers" },
];

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Cyfendry about cybersecurity, governance, AI and technology modernization for commercial and public-sector organizations.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="How can we help?" intro="Tell us what you are working on, and the right person at Cyfendry will be in touch. We aim to respond within two business days." crumbs={[{ label: "Contact" }]} />
      <section className="py-16 lg:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <h2 className="type-h3">Find the right team</h2>
            <ul className="mt-8 border-t border-carbon/10">
              {routes.map((r) => (
                <li key={r.href} className="border-b border-carbon/10">
                  <Link href={r.href} className="group block py-5">
                    <span className="flex items-center justify-between gap-4 font-semibold text-carbon group-hover:text-teal-700">
                      {r.label}
                      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">&rarr;</span>
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-graphite-500">{r.body}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
          <div className="bg-chalk p-6 sm:p-10 lg:col-span-7 lg:col-start-6">
            <InquiryForm type="contact" fallbackEmail={company.email} title="Send an inquiry" />
          </div>
        </div>
      </section>
    </>
  );
}
