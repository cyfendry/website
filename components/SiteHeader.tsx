"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navGroups, navOrder, utilityLinks, type NavGroup, type NavLink } from "@/lib/nav";

type Entry = { kind: "group"; group: NavGroup } | { kind: "link"; link: NavLink };

const entries: Entry[] = navOrder
  .map((label): Entry | null => {
    const group = navGroups.find((g) => g.label === label);
    if (group) return { kind: "group", group };
    const link = utilityLinks.find((l) => l.label === label);
    return link ? { kind: "link", link } : null;
  })
  .filter((e): e is Entry => e !== null);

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
    // The header scrolls with the page, so bring it back into view before the menu opens below it.
    if (mobileOpen) window.scrollTo({ top: 0 });
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const groupActive = (g: NavGroup) => isActive(g.href) || g.items.some((i) => isActive(i.href));
  const openGroup = navGroups.find((g) => g.label === open);

  return (
    <>
      <header className={`on-dark no-print relative z-50 ${(pathname === "/" || pathname.startsWith("/concepts")) && !mobileOpen ? "bg-transparent" : "bg-carbon"}`}>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:text-carbon">
          Skip to main content
        </a>
        <div ref={navRef} onMouseLeave={() => setOpen(null)}>
          <div className="container-site flex h-16 items-center justify-between gap-6 lg:h-[72px]">
            <Link href="/" className="flex shrink-0 items-center" aria-label="Cyfendry home">
              <Image src="/brand/cyfendry-logo-light.png" alt="Cyfendry" width={425} height={240} priority className="h-10 w-auto lg:h-11" />
            </Link>

            <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
              {entries.map((e) =>
                e.kind === "group" ? (
                  <button
                    key={e.group.label}
                    type="button"
                    aria-expanded={open === e.group.label}
                    aria-controls="nav-panel"
                    onMouseEnter={() => setOpen(e.group.label)}
                    onClick={() => setOpen(open === e.group.label ? null : e.group.label)}
                    className={`flex items-center gap-1.5 px-3 py-2 text-[14px] font-medium transition-colors ${
                      open === e.group.label || groupActive(e.group) ? "text-white" : "text-white/70 hover:text-white"
                    }`}
                  >
                    {e.group.label}
                    <svg viewBox="0 0 12 12" className={`h-2.5 w-2.5 opacity-70 transition-transform duration-base ${open === e.group.label ? "rotate-180" : ""}`} aria-hidden="true">
                      <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </button>
                ) : (
                  <Link
                    key={e.link.href}
                    href={e.link.href}
                    onMouseEnter={() => setOpen(null)}
                    aria-current={isActive(e.link.href) ? "page" : undefined}
                    className={
                      e.link.href === "/contact"
                        ? "ml-3 rounded-[2px] bg-teal-400 px-4 py-2 text-[14px] font-semibold text-carbon transition-colors hover:bg-white"
                        : `px-3 py-2 text-[14px] font-medium transition-colors ${isActive(e.link.href) ? "text-white" : "text-white/70 hover:text-white"}`
                    }
                  >
                    {e.link.label}
                  </Link>
                ),
              )}
            </nav>

            <div className="flex items-center gap-3">
              <button
                type="button"
                ref={toggleRef}
                className="-mr-2 flex h-11 w-11 items-center justify-center text-white lg:hidden"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav"
                onClick={() => setMobileOpen(!mobileOpen)}
              >
                <span className="relative h-6 w-6" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className={`absolute inset-0 h-6 w-6 transition duration-base ${mobileOpen ? "rotate-90 scale-75 opacity-0" : "opacity-100"}`}>
                    <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.6" fill="none" />
                  </svg>
                  <svg viewBox="0 0 24 24" className={`absolute inset-0 h-6 w-6 transition duration-base ${mobileOpen ? "opacity-100" : "-rotate-90 scale-75 opacity-0"}`}>
                    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" fill="none" />
                  </svg>
                </span>
              </button>
            </div>
          </div>

          {/* Desktop editorial panel */}
          {openGroup && (
            <div id="nav-panel" className="absolute inset-x-0 top-full hidden animate-enter border-b border-white/10 bg-carbon lg:block">
              <div className="container-site grid grid-cols-12 gap-10 py-12">
                <div className="col-span-4">
                  <p className="text-[1.75rem] font-medium leading-tight tracking-tight text-white">{openGroup.intro}</p>
                  <Link href={openGroup.href} className="link-arrow-dark mt-6">
                    {openGroup.label === "About Us" ? "About Cyfendry" : `${openGroup.label} overview`}
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
                  </Link>
                </div>
                <ul className="col-span-7 col-start-6 grid grid-cols-2 gap-x-10">
                  {openGroup.items.map((item) => (
                    <li key={item.href} className="border-t border-white/10">
                      <Link href={item.href} className="group block py-5" aria-current={pathname === item.href ? "page" : undefined}>
                        <span className={`block text-[17px] font-medium transition-colors ${pathname === item.href ? "text-teal-400" : "text-white group-hover:text-teal-400"}`}>
                          {item.label}
                        </span>
                        {item.description && <span className="mt-1 block text-sm leading-relaxed text-graphite-300">{item.description}</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Mobile full-screen menu */}
      {mobileOpen && (
        <div id="mobile-nav" className="on-dark fixed inset-x-0 bottom-0 top-16 z-40 animate-enter overflow-y-auto overscroll-contain bg-carbon lg:hidden">
          <nav aria-label="Mobile" className="container-site flex min-h-full flex-col pb-10 pt-6">
            <ul className="border-b border-white/10">
              {entries.map((e) =>
                e.kind === "group" ? (
                  <li key={e.group.label} className="border-t border-white/10">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-5 text-left text-2xl font-medium tracking-tight text-white"
                      aria-expanded={mobileGroup === e.group.label}
                      onClick={() => setMobileGroup(mobileGroup === e.group.label ? null : e.group.label)}
                    >
                      {e.group.label}
                      <svg viewBox="0 0 16 16" className="h-4 w-4 text-teal-400" aria-hidden="true">
                        <path d="M2 8h12" stroke="currentColor" strokeWidth="1.6" />
                        <path d="M8 2v12" stroke="currentColor" strokeWidth="1.6" className={`origin-center transition-transform duration-base ${mobileGroup === e.group.label ? "scale-y-0" : ""}`} />
                      </svg>
                    </button>
                    <div
                      className="collapse-grid"
                      data-open={mobileGroup === e.group.label}
                      // Closed groups stay mounted to animate, but leave the tab order and accessibility tree.
                      ref={(el) => {
                        if (el) (el as HTMLElement & { inert: boolean }).inert = mobileGroup !== e.group.label;
                      }}
                    >
                      <ul className={`pb-4 transition-opacity duration-base ${mobileGroup === e.group.label ? "opacity-100" : "opacity-0"}`}>
                        {[{ label: "Overview", href: e.group.href }, ...e.group.items]
                          .filter((item, i, all) => all.findIndex((x) => x.href === item.href) === i)
                          .map((item) => (
                            <li key={item.href}>
                              <Link
                                href={item.href}
                                aria-current={pathname === item.href ? "page" : undefined}
                                className={`block py-2.5 text-[17px] ${pathname === item.href ? "font-semibold text-teal-400" : "text-graphite-300"}`}
                              >
                                {item.label}
                              </Link>
                            </li>
                          ))}
                      </ul>
                    </div>
                  </li>
                ) : (
                  <li key={e.link.href} className="border-t border-white/10">
                    <Link href={e.link.href} className="block py-5 text-2xl font-medium tracking-tight text-white">
                      {e.link.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
            <div className="mt-auto grid gap-3 pt-10">
              <Link href="/contact" className="btn-lum">
                Contact us
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
