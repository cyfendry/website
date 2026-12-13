import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { company } from "@/lib/company";

export const metadata: Metadata = { title: "Accessibility Statement", description: "Cyfendry Group's commitment to digital accessibility and WCAG 2.2 AA conformance.", alternates: { canonical: "/accessibility" } };

export default function AccessibilityPage() {
  return (
    <>
      <PageHero title="Accessibility statement" intro="Cyfendry Group is committed to making this website usable by everyone, including people who use assistive technology." crumbs={[{ label: "Accessibility" }]} />
      <section className="py-14">
        <div className="container-site prose-site max-w-3xl">
          <h2>Our standard</h2>
          <p>We design and build this website to conform with the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA, the standard that also underpins Section 508 expectations for federal information and communication technology.</p>
          <h2>Measures we take</h2>
          <ul>
            <li>Semantic HTML structure with logical heading order and landmarks</li>
            <li>A skip link and full keyboard operability for navigation and forms</li>
            <li>Visible focus indicators</li>
            <li>Color contrast that meets or exceeds AA ratios for text</li>
            <li>Labelled form fields with clear error messages</li>
            <li>Respect for reduced-motion preferences</li>
            <li>Data presented in tables with proper headers</li>
          </ul>
          <h2>Known limitations</h2>
          <p>The printable capability statement is designed as a single-page visual document. An accessible text version of its content is available throughout this website and on request.</p>
          <h2>Feedback</h2>
          <p>If you encounter a barrier on this website, please contact us at <a href={`mailto:${company.email}`} className="text-teal-700 underline">{company.email}</a> or {company.phone}. Describe the page and the problem, and we will respond and provide the information in an accessible format.</p>
        </div>
      </section>
    </>
  );
}
