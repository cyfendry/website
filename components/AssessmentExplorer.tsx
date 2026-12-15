"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { Assessment } from "@/lib/assessments";

/**
 * Outcome-led explorer: outcomes on the left, the matching assessment on the right.
 * On large screens it is a set of tabs; on small screens every assessment is shown
 * in turn. A URL hash such as #compliance-readiness opens that assessment.
 */
export default function AssessmentExplorer({ items, serviceLinks }: { items: Assessment[]; serviceLinks: Record<string, { href: string; name: string }> }) {
  const [active, setActive] = useState(items[0].id);
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const pick = () => {
      const id = window.location.hash.slice(1);
      if (items.some((a) => a.id === id)) setActive(id);
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, [items]);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const n = items.findIndex((a) => a.id === active);
    let next = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (n + 1) % items.length;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (n - 1 + items.length) % items.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = items.length - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(items[next].id);
    tabs.current[items[next].id]?.focus();
  };

  return (
    <div className="on-dark grid bg-carbon lg:grid-cols-12">
      <div className="hidden border-r border-white/10 lg:col-span-4 lg:block">
        <p className="px-8 pb-2 pt-8 text-xs font-semibold uppercase tracking-[0.16em] text-graphite-300">Outcomes</p>
        <div role="tablist" aria-orientation="vertical" aria-label="Readiness assessments by outcome" className="pb-6">
          {items.map((a) => {
            const on = a.id === active;
            return (
              <button
                key={a.id}
                ref={(el) => { tabs.current[a.id] = el; }}
                id={`tab-${a.id}`}
                role="tab"
                type="button"
                aria-selected={on}
                aria-controls={a.id}
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(a.id)}
                onKeyDown={onKey}
                className={`flex w-full items-center justify-between gap-4 border-l-[3px] px-8 py-4 text-left text-[15px] font-semibold uppercase tracking-[0.06em] transition-colors ${
                  on ? "border-teal-400 bg-white/[0.04] text-teal-400" : "border-transparent text-white hover:text-teal-400"
                }`}
              >
                {a.outcome}
                <svg viewBox="0 0 16 16" className={`h-3.5 w-3.5 shrink-0 transition-opacity ${on ? "opacity-100" : "opacity-0"}`} aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
              </button>
            );
          })}
        </div>
      </div>
      <div className="lg:col-span-8">
        {items.map((a) => {
          const on = a.id === active;
          const svc = serviceLinks[a.service];
          return (
            <section
              key={a.id}
              id={a.id}
              role="tabpanel"
              aria-labelledby={`tab-${a.id}`}
              className={`scroll-mt-24 border-b border-white/10 p-8 last:border-b-0 sm:p-10 lg:border-b-0 lg:p-12 ${on ? "" : "lg:hidden"}`}
            >
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-teal-400 lg:hidden">{a.outcome}</p>
              <h3 className="mt-3 text-[1.9rem] font-medium leading-tight tracking-tight text-white lg:mt-0">{a.title}</h3>
              <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-graphite-300">{a.summary}</p>
              <div className="mt-9 grid gap-8 sm:grid-cols-2">
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-white">What we look at</h4>
                  <ul className="mt-4 space-y-3">
                    {a.looksAt.map((x) => (
                      <li key={x} className="flex gap-3 text-graphite-200"><span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 bg-teal-400" aria-hidden="true" />{x}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-white">What you get</h4>
                  <ul className="mt-4 space-y-3">
                    {a.youGet.map((x) => (
                      <li key={x} className="flex gap-3 text-graphite-200"><span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 bg-teal-400" aria-hidden="true" />{x}</li>
                    ))}
                  </ul>
                </div>
              </div>
              {a.frameworks && <p className="mt-8 text-sm text-graphite-300">Frameworks: {a.frameworks}</p>}
              <div className="mt-9 flex flex-wrap items-center gap-6 border-t border-white/10 pt-7">
                <Link href="/contact" className="btn-lum">Request this assessment</Link>
                {svc && <Link href={svc.href} className="link-arrow-dark">Part of {svc.name}</Link>}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
