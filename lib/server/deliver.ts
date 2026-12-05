/**
 * Delivers a validated inquiry. Configure ONE of the following in Vercel
 * project environment variables (never commit values):
 *
 *   RESEND_API_KEY + INQUIRY_TO_EMAIL (+ optional INQUIRY_FROM_EMAIL)
 *   INQUIRY_WEBHOOK_URL  (e.g. a CRM, Zapier or Power Automate endpoint)
 *
 * When neither is configured the API answers 503 and the form falls back to
 * a pre-filled email so no inquiry is silently lost.
 */

export type Attachment = { filename: string; content: string /* base64 */ };

export type DeliveryResult = { ok: true } | { ok: false; reason: "not_configured" | "upstream_error" };

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function deliverInquiry(opts: {
  site: string;
  subject: string;
  fields: Record<string, string>;
  replyTo?: string;
  attachments?: Attachment[];
}): Promise<DeliveryResult> {
  const { RESEND_API_KEY, INQUIRY_TO_EMAIL, INQUIRY_FROM_EMAIL, INQUIRY_WEBHOOK_URL } = process.env;

  if (RESEND_API_KEY && INQUIRY_TO_EMAIL) {
    const rows = Object.entries(opts.fields)
      .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#64748b;vertical-align:top">${esc(k)}</td><td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`)
      .join("");
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        from: INQUIRY_FROM_EMAIL || `${opts.site} <onboarding@resend.dev>`,
        to: INQUIRY_TO_EMAIL.split(",").map((s) => s.trim()),
        reply_to: opts.replyTo,
        subject: opts.subject,
        html: `<h2 style="font-family:sans-serif">${esc(opts.subject)}</h2><table style="font-family:sans-serif;font-size:14px">${rows}</table>`,
        attachments: opts.attachments,
      }),
    });
    return res.ok ? { ok: true } : { ok: false, reason: "upstream_error" };
  }

  if (INQUIRY_WEBHOOK_URL) {
    const res = await fetch(INQUIRY_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({ site: opts.site, subject: opts.subject, fields: opts.fields, attachments: opts.attachments?.map((a) => a.filename) }),
    });
    return res.ok ? { ok: true } : { ok: false, reason: "upstream_error" };
  }

  return { ok: false, reason: "not_configured" };
}
