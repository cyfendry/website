"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { formTypes, type FormType } from "@/lib/forms";

type Status = "idle" | "sending" | "sent" | "fallback" | "error";

export default function InquiryForm({ type, fallbackEmail, title }: { type: FormType; fallbackEmail: string; title?: string }) {
  const def = formTypes[type];
  const pathname = usePathname();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");
  const [mailto, setMailto] = useState<string>("");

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
      setMailto(`mailto:${fallbackEmail}?subject=${encodeURIComponent(def.subject)}&body=${encodeURIComponent(lines.join("\n"))}`);
      setStatus("fallback");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="border-l-2 border-teal bg-teal-100/60 p-6">
        <p className="font-display text-lg font-semibold text-navy">Thank you — your inquiry has been received.</p>
        <p className="mt-2 text-sm text-slate-600">A member of the Cyfendry team will be in touch shortly.</p>
      </div>
    );
  }

  if (status === "fallback") {
    return (
      <div role="alert" className="border-l-2 border-navy bg-mist p-6">
        <p className="font-display text-lg font-semibold text-navy">We couldn&apos;t submit the form automatically.</p>
        <p className="mt-2 text-sm text-slate-600">Your details are ready to send by email — nothing has been lost.</p>
        <a href={mailto} className="btn-navy mt-4">
          Send by email to {fallbackEmail}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" noValidate={false}>
      {title && <h2 className="text-2xl font-semibold sm:col-span-2">{title}</h2>}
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
              {f.label} {f.required && <span className="text-teal" aria-hidden="true">*</span>}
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
        <p role="alert" className="text-sm font-medium text-red-700 sm:col-span-2">
          {error}
        </p>
      )}
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          Please do not submit classified, CUI or other sensitive information through this form.
        </p>
        <button type="submit" disabled={status === "sending"} className="btn-navy shrink-0 disabled:opacity-60">
          {status === "sending" ? "Sending…" : def.submitLabel}
        </button>
      </div>
    </form>
  );
}
