/* eslint-disable @next/next/no-img-element */
import { publishedCapabilities, publishedServices } from "@/lib/capabilities";
import {
  capabilityStatement,
  company,
  divisions,
  pastPerformance,
  procurementEmail,
  publishedDesignations,
  publishedIdentifiers,
  publishedLeaders,
  publishedNaics,
  SITE_URL,
  teamCredentials,
} from "@/lib/company";

/**
 * One-page (US Letter) capability statement. Content is assembled from
 * lib/company.ts and lib/capabilities.ts so it stays in sync with the site.
 * Sections with no verified data are omitted rather than padded.
 */
export default function CapabilityStatement() {
  const caps = publishedCapabilities();
  const ids = publishedIdentifiers();
  const naics = publishedNaics();
  const designations = publishedDesignations();
  const leaders = publishedLeaders();
  const pp = pastPerformance.filter((p) => p.published);
  const draft = !capabilityStatement.approved;

  return (
    <article
      id="capability-statement"
      className="relative mx-auto flex flex-col bg-white text-[10.5px] leading-snug text-graphite shadow-xl print:shadow-none"
      style={{ width: "8.5in", minHeight: "11in" }}
    >
      {draft && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center" aria-hidden="true">
          <span className="rotate-[-30deg] text-[88px] font-bold tracking-widest text-red-600/10">DRAFT</span>
        </div>
      )}
      <header className="flex items-center justify-between bg-carbon px-10 py-6 text-white">
        <div>
          <img src="/brand/cyfendry-logo-light.png" alt="Cyfendry" className="h-12 w-auto" />
        </div>
        <div className="text-right">
          <p className="font-display text-[22px] font-semibold leading-tight">Capability Statement</p>
          <p className="mt-1 text-[11px] text-teal-300">{company.publicSectorPositioning}</p>
        </div>
      </header>
      <div className="h-1 bg-teal" />

      <div className="grid flex-1 grid-cols-3 gap-7 px-10 py-7">
        <div className="col-span-2 space-y-5">
          <section>
            <h2 className="mb-1.5 font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-teal-700">Company overview</h2>
            <p>
              {company.legalName} provides cybersecurity, information technology, AI and data governance, and professional and mission support services to
              government agencies and federal contracting partners. Headquartered in {company.headquarters}, Cyfendry delivers standards-based work products
              through practitioner-led teams and disciplined program management.
            </p>
          </section>

          <section>
            <h2 className="mb-1.5 font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-teal-700">Core competencies</h2>
            <div className="grid grid-cols-2 gap-x-5 gap-y-3">
              {caps.map((c) => (
                <div key={c.slug}>
                  <h3 className="font-display text-[11.5px] font-semibold text-carbon">{c.name}</h3>
                  <ul className="mt-1 space-y-0.5">
                    {publishedServices(c).slice(0, 5).map((s) => (
                      <li key={s.name} className="flex gap-1.5">
                        <span className="mt-[5px] h-1 w-1 shrink-0 bg-teal" />
                        {s.name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="mb-1.5 font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-teal-700">Differentiators</h2>
            <ul className="space-y-1">
              <li><strong className="text-carbon">Practitioner-led delivery.</strong> Engagements are led by credentialed practitioners who perform the work.</li>
              <li><strong className="text-carbon">Standards-based work products.</strong> Deliverables trace to NIST, OMB and agency requirements.</li>
              <li><strong className="text-carbon">Program discipline.</strong> Transparent reporting, defined scope and early escalation of risk.</li>
              <li><strong className="text-carbon">Vendor-neutral AI governance.</strong> Governance and assurance aligned to the NIST AI RMF; no AI products sold.</li>
            </ul>
          </section>

          {leaders.length > 0 && (
            <section>
              <h2 className="mb-1.5 font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-teal-700">Leadership</h2>
              {leaders.map((l) => (
                <p key={l.name}>
                  <strong className="text-carbon">{l.name}</strong>, {l.title}
                  {l.credentials.length > 0 && <> — {l.credentials.join(", ")} (individual credentials)</>}
                </p>
              ))}
            </section>
          )}

          {leaders.length === 0 && teamCredentials.published && (
            <section>
              <h2 className="mb-1.5 font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-teal-700">Team credentials</h2>
              <p>{teamCredentials.items.join(" · ")}</p>
              <p className="mt-0.5 text-[9px] text-graphite-500">Individual professional credentials held by team members; not company certifications.</p>
            </section>
          )}

          {pp.length > 0 && (
            <section>
              <h2 className="mb-1.5 font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-teal-700">Past performance</h2>
              {pp.map((p) => (
                <p key={p.customer}>
                  <strong className="text-carbon">{p.customer}</strong> ({p.period}) — {p.scope}
                </p>
              ))}
            </section>
          )}
        </div>

        <aside className="space-y-5 border-l border-graphite-200 pl-6">
          <section>
            <h2 className="mb-1.5 font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-teal-700">Company data</h2>
            <dl className="space-y-1.5">
              <div><dt className="text-[9px] uppercase tracking-wider text-graphite-500">Legal name</dt><dd className="font-semibold text-carbon">{company.legalName}</dd></div>
              <div><dt className="text-[9px] uppercase tracking-wider text-graphite-500">DBA</dt><dd className="text-carbon">{divisions.crestwell.name}</dd></div>
              {ids.map((i) => (
                <div key={i.label}><dt className="text-[9px] uppercase tracking-wider text-graphite-500">{i.label}</dt><dd className="font-mono text-carbon">{i.value}</dd></div>
              ))}
            </dl>
          </section>
          <section>
            <h2 className="mb-1.5 font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-teal-700">NAICS codes</h2>
            <ul className="space-y-1">
              {naics.map((n) => (
                <li key={n.code}><span className="font-mono font-semibold text-carbon">{n.code}</span>{n.primary && " (primary)"} — {n.title}</li>
              ))}
            </ul>
          </section>
          {designations.length > 0 && (
            <section>
              <h2 className="mb-1.5 font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-teal-700">Designations</h2>
              <ul>{designations.map((d) => <li key={d.name}>{d.name}</li>)}</ul>
            </section>
          )}
          <section>
            <h2 className="mb-1.5 font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-teal-700">Contracting contact</h2>
            <p className="text-carbon">{procurementEmail()}</p>
            <p className="text-carbon">{company.phone}</p>
            <p>{company.headquarters}</p>
            <p className="mt-1 text-teal-700">{SITE_URL.replace("https://", "")}</p>
          </section>
        </aside>
      </div>

      <footer className="flex items-center justify-between bg-carbon px-10 py-3 text-[10px] text-graphite-300">
        <span className="font-display font-semibold text-white">Progress <span className="text-teal-300">without compromise.</span></span>
        <span>
          {capabilityStatement.lastReviewed ? `Reviewed ${capabilityStatement.lastReviewed}` : "Draft — pending validation"}
        </span>
      </footer>
    </article>
  );
}
