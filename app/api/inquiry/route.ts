import { NextResponse } from "next/server";
import { formTypes, type FormType } from "@/lib/forms";
import { deliverInquiry } from "@/lib/server/deliver";

export const runtime = "nodejs";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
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
    const raw = typeof data[f.name] === "string" ? (data[f.name] as string).trim().slice(0, f.type === "textarea" ? 5000 : 300) : "";
    if (f.required && !raw) return NextResponse.json({ error: `${f.label} is required.` }, { status: 422 });
    if (f.type === "email" && raw && !EMAIL.test(raw)) return NextResponse.json({ error: "Enter a valid email address." }, { status: 422 });
    if (f.type === "select" && raw && f.options && !f.options.includes(raw)) return NextResponse.json({ error: `Invalid ${f.label}.` }, { status: 422 });
    if (raw) fields[f.label] = raw;
  }
  if (typeof data.page === "string") fields["Submitted from"] = data.page.slice(0, 200);

  const result = await deliverInquiry({
    site: "Cyfendry Group",
    subject: `[cyfendry.com] ${def.subject} — ${fields["Organization"] || fields["Full name"] || ""}`.trim(),
    fields,
    replyTo: typeof data.email === "string" ? data.email : undefined,
  });

  if (result.ok) return NextResponse.json({ ok: true });
  return NextResponse.json({ error: result.reason }, { status: result.reason === "not_configured" ? 503 : 502 });
}
