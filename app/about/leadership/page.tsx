import type { Metadata } from "next";
import { CheckList, CtaBand, PageHero } from "@/components/ui";
import { publishedLeaders, teamCredentials } from "@/lib/company";

export const metadata: Metadata = {
  title: "Leadership",
  description: "Leadership and delivery accountability at Cyfendry Group, and how individual professional credentials are presented.",
  alternates: { canonical: "/about/leadership" },
};

export default function LeadershipPage() {
  const leaders = publishedLeaders();
  return (
    <>
      <PageHero eyebrow="About" title="Leadership" intro="Cyfendry is led by practitioners. Leadership is accountable for every engagement — from the accuracy of a proposal to the quality of the final deliverable." crumbs={[{ label: "About", href: "/about" }, { label: "Leadership" }]} />

      {leaders.length > 0 && (
        <section className="py-16 lg:py-20">
          <div className="container-site grid gap-10 md:grid-cols-2">
            {leaders.map((l) => (
              <article key={l.name} className="border-t-2 border-navy pt-6">
                <h2 className="text-2xl font-semibold">{l.name}</h2>
                <p className="mt-1 font-semibold text-teal">{l.title}</p>
                <p className="mt-4 leading-relaxed text-slate-600">{l.bio}</p>
                {l.credentials.length > 0 && (
                  <p className="mt-4 text-sm text-slate-500">
                    <span className="font-semibold text-navy">Individual credentials:</span> {l.credentials.join(", ")}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      <section className={leaders.length ? "border-t border-slate-200 bg-mist py-16 lg:py-20" : "py-16 lg:py-20"}>
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-semibold">How leadership is involved in delivery</h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Every engagement has a named Cyfendry lead who is accountable to the customer for scope, schedule, quality and communication. Leads are practitioners in the relevant discipline, not account managers.
            </p>
            <div className="mt-8">
              <CheckList
                items={[
                  "A named engagement lead with authority to resolve issues",
                  "Leadership review of proposals for accuracy of capability and staffing claims",
                  "Quality review of deliverables before submission to the customer",
                  "Key personnel commitments honored as proposed, with substitutions only on approval",
                  "Direct access to company leadership for contracting officers and prime program managers",
                ]}
              />
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="border-l-2 border-teal bg-white p-7 shadow-sm">
              <h2 className="eyebrow mb-3">Individual credentials vs. company certifications</h2>
              <p className="leading-relaxed text-slate-600">
                Professional credentials such as CISSP or PMP are earned by individuals, not companies. Cyfendry presents them as the qualifications of the people who hold them and never as certifications of the firm. Company-level designations are listed separately on our contracting pages, and only when verified.
              </p>
              {teamCredentials.published && (
                <>
                  <p className="mt-5 text-sm font-semibold text-navy">Credentials held by members of the Cyfendry team</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {teamCredentials.items.map((c) => (
                      <li key={c} className="border border-slate-300 px-2.5 py-1 font-mono text-xs text-navy">{c}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
      <CtaBand title="Request leadership and key personnel information." body="Resumes and qualifications for proposed key personnel are provided in response to specific requirements." primary={{ label: "Contact Us", href: "/contact" }} secondary={null} />
    </>
  );
}
