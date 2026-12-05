import { NextResponse } from "next/server";
import { formTypes, type FormType } from "@/lib/forms";
import { deliverInquiry } from "@/lib/server/deliver";

export const runtime = "nodejs";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 32 * 1024;

/** Only accept submissions sent from this site's own pages. */
function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return req.headers.get("sec-fetch-site") === "same-origin";
  try {
    const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Header values (subject, reply-to) must never carry line breaks. */
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  if (!(req.headers.get("content-type") || "").includes("application/json")) {
    return NextResponse.json({ error: "Unsupported request." }, { status: 415 });
  }

  let data: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > MAX_BODY_BYTES) return NextResponse.json({ error: "Submission is too long." }, { status: 413 });
    data = JSON.parse(text);
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("shape");
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (typeof data.company_url === "string" && data.company_url) return NextResponse.json({ ok: true });

  const type = String(data.formType || "") as FormType;
  const def = formTypes[type];
  if (!def) return NextResponse.json({ error: "Unknown form." }, { status: 400 });

  const fields: Record<string, string> = {};
  for (const f of def.fields) {
    let raw = typeof data[f.name] === "string" ? (data[f.name] as string).trim().slice(0, f.type === "textarea" ? 5000 : 300) : "";
    if (f.type !== "textarea") raw = oneLine(raw);
    if (f.required && !raw) return NextResponse.json({ error: `${f.label} is required.` }, { status: 422 });
    if (f.type === "email" && raw && !EMAIL.test(raw)) return NextResponse.json({ error: "Enter a valid email address." }, { status: 422 });
    if (f.type === "select" && raw && f.options && !f.options.includes(raw)) return NextResponse.json({ error: `Invalid ${f.label}.` }, { status: 422 });
    if (raw) fields[f.label] = raw;
  }
  if (typeof data.page === "string" && data.page.startsWith("/")) fields["Submitted from"] = oneLine(data.page.slice(0, 200));
  const email = typeof data.email === "string" ? oneLine(data.email) : "";

  const result = await deliverInquiry({
    site: "Cyfendry Group",
    subject: oneLine(`[cyfendry.com] ${def.subject} — ${fields["Organization"] || fields["Full name"] || ""}`).slice(0, 200),
    fields,
    replyTo: EMAIL.test(email) ? email : undefined,
  });

  if (result.ok) return NextResponse.json({ ok: true });
  // Never echo upstream details to the browser; the form falls back to email either way.
  return NextResponse.json({ error: "Delivery unavailable." }, { status: result.reason === "not_configured" ? 503 : 502 });
}
