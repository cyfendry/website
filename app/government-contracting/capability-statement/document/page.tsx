import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CapabilityStatement from "@/components/CapabilityStatement";
import PrintButton from "@/components/PrintButton";
import { capabilityStatement } from "@/lib/company";

export const metadata: Metadata = {
  title: "Capability Statement (Printable)",
  robots: { index: capabilityStatement.approved, follow: false },
  alternates: { canonical: "/government-contracting/capability-statement/document" },
};

/**
 * Public only once lib/company.ts → capabilityStatement.approved is true.
 * For internal review before approval, set CAPABILITY_STATEMENT_PREVIEW=true
 * (e.g. on a Vercel preview environment or locally).
 */
export default function CapabilityStatementDocument() {
  const preview = process.env.CAPABILITY_STATEMENT_PREVIEW === "true";
  if (!capabilityStatement.approved && !preview) notFound();
  return (
    <div className="bg-graphite-200 py-10 print:bg-white print:py-0">
      <div className="no-print mx-auto mb-6 flex max-w-[8.5in] items-center justify-between px-2">
        <p className="text-sm text-graphite-600">{capabilityStatement.approved ? "Use Print → Save as PDF to download." : "Internal preview — not yet approved for publication."}</p>
        <PrintButton />
      </div>
      <CapabilityStatement />
    </div>
  );
}
