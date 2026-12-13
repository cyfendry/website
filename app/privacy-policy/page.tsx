import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { company } from "@/lib/company";

export const metadata: Metadata = { title: "Privacy Policy", description: "How Cyfendry Group collects, uses and protects information submitted through this website.", alternates: { canonical: "/privacy-policy" } };

const UPDATED = "December 5, 2026";

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" intro={`Last updated ${UPDATED}`} crumbs={[{ label: "Privacy Policy" }]} />
      <section className="py-14">
        <div className="container-site prose-site max-w-3xl">
          <p>This policy explains how {company.legalName} (&ldquo;Cyfendry,&rdquo; &ldquo;we&rdquo;) handles information collected through this website. It does not govern information we handle on behalf of customers under contract, which is subject to the applicable contract terms.</p>
          <h2>Information we collect</h2>
          <ul>
            <li><strong>Information you provide.</strong> When you submit a form, we collect the details you enter, such as your name, organization, title, email address, phone number and message.</li>
            <li><strong>Technical information.</strong> Our hosting provider may process standard request data such as IP address, browser type and pages requested to deliver and secure the site.</li>
          </ul>
          <p>Please do not submit classified information, Controlled Unclassified Information (CUI), source-selection information or other sensitive data through this website.</p>
          <h2>Cookies and analytics</h2>
          <p>This website does not use analytics, advertising or tracking cookies, and it does not load third-party tracking scripts. If that changes, we will ask for your consent first and update this policy.</p>
          <h2>How we use information</h2>
          <ul>
            <li>To respond to your inquiry and communicate about potential business</li>
            <li>To evaluate teaming, subcontracting and employment interest</li>
            <li>To operate, secure and improve the website</li>
            <li>To comply with legal obligations</li>
          </ul>
          <p>We do not sell personal information, and we do not use form submissions for unrelated marketing.</p>
          <h2>Sharing</h2>
          <p>We share information only with service providers that help us operate the website and handle inquiries (for example, hosting and email delivery), with teaming partners where you have asked us to, or where required by law.</p>
          <h2>Retention and security</h2>
          <p>We keep inquiry information only as long as needed for the purpose it was provided or as required by law, and we protect it with reasonable administrative and technical safeguards.</p>
          <h2>Your choices</h2>
          <p>You may ask us to access, correct or delete information you have submitted by emailing <a href={`mailto:${company.email}`} className="text-teal-700 underline">{company.email}</a>.</p>
          <h2>Changes</h2>
          <p>We may update this policy and will post the revised version on this page with a new date.</p>
        </div>
      </section>
    </>
  );
}
