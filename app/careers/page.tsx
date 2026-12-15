import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, PageHero } from "@/components/ui";
import InquiryForm from "@/components/InquiryForm";
import Photo from "@/components/Photo";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "Careers",
  description: "Careers at Cyfendry, an AI, business and technology consulting company working across AI and data, modernization, cybersecurity, governance and professional education.",
  alternates: { canonical: "/careers" },
};

const sections = [
  { id: "about", label: "About our firm" },
  { id: "working", label: "Working at Cyfendry" },
  { id: "join", label: "Join our mission" },
];

/** Practice areas people join. Mirrors the services; no roles are implied to be open. */
const areas = [
  { title: "AI strategy, agents and automation", body: "Help organizations decide where AI fits, then build agents and workflows that do real work." },
  { title: "Data and AI governance", body: "Policy, intake, review and data practices that let AI scale safely." },
  { title: "Technology modernization and cloud", body: "Roadmaps, cloud governance and delivery for systems that need to change." },
  { title: "Cybersecurity and resilience", body: "Assessments, authorization support and security for AI-enabled systems." },
  { title: "Governance, risk and compliance", body: "Programs, readiness and controls that teams can actually run." },
  { title: "Training and instructional design", body: "Programs that help people and teams use new technology well." },
];

const traits = [
  { title: "Curiosity", body: "The habit of asking why, and the patience to find out." },
  { title: "Depth", body: "Real expertise in your field, and an appetite to keep learning." },
  { title: "Clarity", body: "Clear writing and plain speaking, for clients and for each other." },
  { title: "Care", body: "For accuracy, for the quality of the work and for the people you work with." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        title="Do the most *interesting* work of your career"
        intro="AI is changing how every organization works. Join a team that helps them get it right, and keeps learning along the way."
        crumbs={[{ label: "Careers" }]}
        visual={<Photo src="/images/team-working-session.jpg" alt="Colleagues working together at a table with laptops" className="aspect-[4/3]" sizes="(min-width: 1024px) 40vw, 100vw" />}
      >
        <a href="#join" className="btn-lum">Join our talent network <Arrow /></a>
      </PageHero>

      <nav aria-label="On this page" className="sticky top-0 z-30 border-b border-carbon/10 bg-white/95 backdrop-blur">
        <div className="container-site">
          <ul className="scroll-x -mx-1 flex gap-1 py-3">
            {sections.map((s) => (
              <li key={s.id} className="shrink-0">
                <a href={`#${s.id}`} className="inline-block rounded-[2px] px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-carbon transition-colors hover:bg-teal">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* About our firm */}
      <section id="about" className="scroll-mt-16 py-20 lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow">About our firm</p>
            <h2 className="type-h2 mt-4 max-w-[14ch]">A company with an <em className="hl">appetite</em> for better</h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-xl leading-relaxed text-graphite">
              {company.shortName} is an AI, business and technology consulting company. We bring together curious minds and specialist expertise to help organizations put AI to work, and to get the data, systems, security and skills underneath it right.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-graphite-600">
              Our work spans AI and data, modernization, cybersecurity, governance and professional education, for commercial organizations and the public sector. That breadth means you&rsquo;ll see problems from more than one angle.
            </p>
            <Link href="/about" className="link-arrow mt-8">More about Cyfendry <Arrow /></Link>
          </div>
        </div>
      </section>

      {/* Working at Cyfendry */}
      <section id="working" className="on-dark scroll-mt-16 bg-carbon py-20 lg:py-28">
        <div className="container-site">
          <p className="eyebrow">Working at Cyfendry</p>
          <h2 className="type-h2 mt-4 max-w-[18ch] text-white">Where curiosity meets <em className="hl">real work</em></h2>
          <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-graphite-300">
            We&rsquo;re interested in people who ask good questions, enjoy solving difficult problems and care about the quality of their work.
          </p>
          <div className="mt-10 flex max-w-3xl flex-col gap-2 border-l-2 border-teal-400 pl-6 sm:flex-row sm:items-baseline sm:gap-6">
            <p className="shrink-0 whitespace-nowrap font-serif text-3xl italic text-white">Fully remote</p>
            <p className="leading-relaxed text-graphite-300">We work as one remote team. Great work comes from great people, wherever they choose to do it.</p>
          </div>
          <ul className="mt-12 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {traits.map((t) => (
              <li key={t.title} className="bg-carbon p-7">
                <h3 className="font-serif text-3xl italic text-teal-400">{t.title}</h3>
                <p className="mt-3 leading-relaxed text-graphite-300">{t.body}</p>
              </li>
            ))}
          </ul>

          <h3 className="mt-20 text-2xl font-medium tracking-tight text-white">Where you might fit</h3>
          <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {areas.map((a) => (
              <li key={a.title} className="border-t border-white/15 py-6">
                <p className="text-lg font-medium text-white">{a.title}</p>
                <p className="mt-2 leading-relaxed text-graphite-300">{a.body}</p>
              </li>
            ))}
          </ul>

          <Link href="/about/purpose" className="group mt-16 grid overflow-hidden bg-teal text-carbon sm:grid-cols-[1fr_auto] sm:items-center">
            <span className="p-8 sm:p-10">
              <span className="block text-sm font-semibold uppercase tracking-[0.12em]">Want to see what drives us?</span>
              <span className="mt-3 block text-[1.75rem] font-medium leading-tight tracking-tight">Read our purpose, mission and values</span>
            </span>
            <span className="flex h-full items-center bg-carbon px-8 py-6 text-white transition-colors group-hover:bg-carbon-800 sm:py-0">
              Our Purpose <span className="arrow-nudge ml-2" aria-hidden="true">&rarr;</span>
            </span>
          </Link>
        </div>
      </section>

      {/* Join our mission */}
      <section id="join" className="scroll-mt-16 py-20 lg:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow">Join our mission</p>
            <h2 className="type-h2 mt-4 max-w-[14ch]">Take the next step <em className="hl">with us</em></h2>
            <p className="mt-6 text-lg leading-relaxed text-graphite-600">
              We hire around the work in front of us, so we often talk with people before a role is posted. Joining the talent network puts you in that conversation.
            </p>
            <div className="mt-10 border-l-2 border-teal bg-chalk p-6">
              <p className="font-medium text-carbon">Always open to great people</p>
              <p className="mt-2 leading-relaxed text-graphite-600">Tell us what you do best. When the right role opens, you&rsquo;ll be the first to hear about it.</p>
            </div>
            <p className="mt-10 text-sm leading-relaxed text-graphite-600">
              {company.shortName} is an equal opportunity employer. Employment decisions are made without regard to race, color, religion, sex, sexual orientation, gender identity, national origin, disability, veteran status or any other protected characteristic.
            </p>
          </div>
          <div className="bg-chalk p-6 sm:p-8 lg:col-span-7 lg:col-start-6">
            <h3 className="text-2xl font-medium">Join our talent network</h3>
            <p className="mb-6 mt-2 text-sm text-graphite-600">Tell us about yourself and the work that interests you.</p>
            <InquiryForm type="careers" />
          </div>
        </div>
      </section>
    </>
  );
}
