"use client";
import { company } from "@/lib/company";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { formTypes, type FormType } from "@/lib/forms";

type Status = "idle" | "sending" | "sent" | "fallback" | "error";

export default function InquiryForm({ type, title }: { type: FormType; title?: string }) {
  const def = formTypes[type];
  const pathname = usePathname();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");
  const [mailto, setMailto] = useState<string>("");
  const resultRef = useRef<HTMLDivElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);

  // Move focus to the outcome so keyboard and screen-reader users land on it.
  useEffect(() => {
    if (status === "sent" || status === "fallback") resultRef.current?.focus();
    if (status === "error") errorRef.current?.focus();
  }, [status]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload: Record<string, string> = { formType: type, page: pathname };
    fd.forEach((v, k) => (payload[k] = String(v)));
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (res.ok) return setStatus("sent");
      const body = await res.json().catch(() => ({}));
      if (res.status === 422) {
        setStatus("error");
        return setError(body.error || "Please check the form and try again.");
      }
      throw new Error("delivery");
    } catch {
      const lines = def.fields.filter((f) => payload[f.name]).map((f) => `${f.label}: ${payload[f.name]}`);
      setMailto(`mailto:${company.email}?subject=${encodeURIComponent(def.subject)}&body=${encodeURIComponent(lines.join("\n"))}`);
      setStatus("fallback");
    }
  }

  if (status === "sent") {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="animate-fade-up py-4 outline-none">
        <svg viewBox="0 0 40 40" className="h-10 w-10 text-teal-700" aria-hidden="true">
          <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
          <path d="M13 20.5l4.5 4.5 9.5-10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="24" className="animate-draw" />
        </svg>
        <p className="mt-5 text-xl font-medium text-carbon">Thank you. Your inquiry has been received.</p>
        <p className="mt-2 max-w-[48ch] text-[15px] leading-relaxed text-graphite-600">A member of the Cyfendry team will be in touch shortly.</p>
      </div>
    );
  }

  if (status === "fallback") {
    return (
      <div ref={resultRef} tabIndex={-1} role="alert" className="animate-fade-up py-4 outline-none">
        <p className="text-xl font-medium text-carbon">We couldn&apos;t submit the form automatically.</p>
        <p className="mt-2 max-w-[48ch] text-[15px] leading-relaxed text-graphite-600">Your details are ready to send by email. Nothing has been lost.</p>
        <a href={mailto} className="btn-carbon mt-5">
          Send by email
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" aria-busy={status === "sending"}>
      {title && <h2 className="text-2xl font-medium sm:col-span-2">{title}</h2>}
      <div className="hidden" aria-hidden="true">
        <label>
          Leave blank <input type="text" name="company_url" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {def.fields.map((f) => {
        const id = `${type}-${f.name}`;
        const span = f.half ? "" : "sm:col-span-2";
        return (
          <div key={f.name} className={span}>
            <label htmlFor={id} className="field-label">
              {f.label} {f.required && <span className="text-teal-700" aria-hidden="true">*</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea id={id} name={f.name} required={f.required} rows={5} className="field resize-y" placeholder={f.placeholder} />
            ) : f.type === "select" ? (
              <select id={id} name={f.name} required={f.required} className="field" defaultValue="">
                <option value="" disabled>
                  Select…
                </option>
                {f.options?.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input id={id} name={f.name} type={f.type || "text"} required={f.required} className="field" placeholder={f.placeholder} autoComplete={f.name === "email" ? "email" : f.name === "name" ? "name" : f.name === "phone" ? "tel" : f.name === "organization" ? "organization" : undefined} />
            )}
          </div>
        );
      })}
      {error && (
        <p ref={errorRef} tabIndex={-1} role="alert" className="animate-fade-up text-sm font-medium text-red-700 outline-none sm:col-span-2">
          {error}
        </p>
      )}
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[52ch] text-xs leading-relaxed text-graphite-600">
          {type === "procurement" || type === "teaming"
            ? "Please do not submit classified, CUI or other sensitive information through this form. "
            : "Please do not include confidential information. "}
          We use your details only to respond, as described in our{" "}
          <Link href="/privacy-policy" className="underline underline-offset-2 transition-colors hover:text-carbon">privacy policy</Link>.
        </p>
        <button type="submit" disabled={status === "sending"} className="btn-carbon shrink-0">
          {/* Both labels share one grid cell so the button keeps its width while sending. */}
          <span className="grid">
            <span className={`col-start-1 row-start-1 transition-opacity duration-fast ${status === "sending" ? "opacity-0" : ""}`}>{def.submitLabel}</span>
            <span className={`col-start-1 row-start-1 inline-flex items-center justify-center gap-2 transition-opacity duration-fast ${status === "sending" ? "" : "opacity-0"}`} aria-hidden={status !== "sending"}>
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 animate-spin" aria-hidden="true">
                <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.6" />
                <path d="M8 1.5a6.5 6.5 0 0 1 6.5 6.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              Sending
            </span>
          </span>
        </button>
      </div>
    </form>
  );
}
