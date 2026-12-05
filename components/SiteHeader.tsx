"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navGroups, utilityLinks } from "@/lib/nav";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobileOpen((was) => {
          if (was) toggleRef.current?.focus();
          return false;
        });
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
    <header className="no-print sticky top-0 z-50 border-b border-navy/10 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-navy focus:px-3 focus:py-2 focus:text-sm focus:text-white">
        Skip to main content
      </a>
      <div className="container-site flex h-16 items-center justify-between gap-6 lg:h-[72px]">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Cyfendry Group — home">
          <Image src="/brand/cyfendry-logo-color.png" alt="Cyfendry" width={425} height={240} priority className="h-11 w-auto lg:h-12" />
        </Link>

        <nav ref={navRef} aria-label="Primary" className="hidden items-center gap-0.5 xl:flex">
          {navGroups.map((g) => (
            <div key={g.label} className="relative" onMouseEnter={() => setOpen(g.label)} onMouseLeave={() => setOpen(null)}>
              <button
                type="button"
                aria-expanded={open === g.label}
                aria-haspopup="true"
                onClick={() => setOpen(open === g.label ? null : g.label)}
                className={`flex items-center gap-1 rounded-[3px] px-3 py-2 text-[13.5px] font-medium transition-colors ${
                  isActive(g.href) ? "text-teal" : "text-navy hover:text-teal"
                }`}
              >
                {g.label}
                <svg viewBox="0 0 12 12" className={`h-2.5 w-2.5 opacity-70 transition-transform duration-base ${open === g.label ? "rotate-180" : ""}`} aria-hidden="true">
                  <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
              {open === g.label && (
                <div className="absolute left-0 top-full pt-2">
                  <div className="w-[22rem] origin-top animate-enter rounded-[4px] bg-white p-2 shadow-float">
                    <p className="px-3 pb-2 pt-2 text-xs text-slate-500">{g.intro}</p>
                    <ul>
                      {g.items.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className={`block rounded-[3px] px-3 py-2 text-sm transition-colors duration-fast hover:bg-mist active:bg-navy/[0.06] ${
                              pathname === item.href ? "font-semibold text-teal" : "text-navy"
                            }`}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          ))}
          {utilityLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-[3px] px-3 py-2 text-[13.5px] font-medium transition-colors ${isActive(l.href) ? "text-teal" : "text-navy hover:text-teal"}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact" className="btn-navy hidden px-4 py-2.5 text-[13px] sm:inline-flex">
            Contact
          </Link>
          <button
            type="button"
            ref={toggleRef}
            className="-mr-2 flex h-10 w-10 items-center justify-center rounded-[3px] text-navy transition-colors hover:bg-mist active:bg-navy/[0.06] xl:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span className="relative h-6 w-6" aria-hidden="true">
              <svg viewBox="0 0 24 24" className={`absolute inset-0 h-6 w-6 transition duration-base ${mobileOpen ? "rotate-90 scale-75 opacity-0" : "opacity-100"}`}>
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" fill="none" />
              </svg>
              <svg viewBox="0 0 24 24" className={`absolute inset-0 h-6 w-6 transition duration-base ${mobileOpen ? "opacity-100" : "-rotate-90 scale-75 opacity-0"}`}>
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" fill="none" />
              </svg>
            </span>
          </button>
        </div>
      </div>

    </header>
      {mobileOpen && (
        <div className="fixed inset-x-0 bottom-0 top-16 z-40 bg-navy/40 xl:hidden" aria-hidden="true" onClick={() => setMobileOpen(false)} />
      )}
      {mobileOpen && (
        <div id="mobile-nav" className="fixed inset-x-0 top-16 z-40 max-h-[calc(100dvh-4rem)] animate-enter overflow-y-auto overscroll-contain border-t border-navy/10 bg-white shadow-float xl:hidden">
          <nav aria-label="Mobile" className="container-site py-4">
            <ul className="divide-y divide-navy/10">
              {navGroups.map((g) => (
                <li key={g.label}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between py-4 text-left text-base font-semibold text-navy"
                    aria-expanded={mobileGroup === g.label}
                    onClick={() => setMobileGroup(mobileGroup === g.label ? null : g.label)}
                  >
                    {g.label}
                    <svg viewBox="0 0 16 16" className="h-4 w-4 text-teal" aria-hidden="true">
                      <path d="M2 8h12" stroke="currentColor" strokeWidth="1.6" />
                      <path d="M8 2v12" stroke="currentColor" strokeWidth="1.6" className={`origin-center transition-transform duration-base ${mobileGroup === g.label ? "scale-y-0" : ""}`} />
                    </svg>
                  </button>
                  <div className="collapse-grid" data-open={mobileGroup === g.label}
                    // Closed groups stay in the DOM so they can animate, but are removed from tab order and the accessibility tree.
                    ref={(el) => { if (el) (el as HTMLElement & { inert: boolean }).inert = mobileGroup !== g.label; }}
                  >
                    <ul className={`pb-3 transition-opacity duration-base ${mobileGroup === g.label ? "opacity-100" : "opacity-0"}`}>
                      {g.items.map((item) => (
                        <li key={item.href}>
                          <Link href={item.href} className={`block py-2 pl-3 text-[15px] transition-colors active:text-teal ${pathname === item.href ? "font-semibold text-teal" : "text-slate"}`}>
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
              {utilityLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="block py-4 text-base font-semibold text-navy">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="btn-navy mt-6 w-full">
              Contact Cyfendry
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
