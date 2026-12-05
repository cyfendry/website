"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Horizontal scroller that fades whichever edge still has content behind it,
 * so a wide table on a phone reads as scrollable rather than cut off.
 */
export default function ScrollX({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      const start = el.scrollLeft > 2;
      const end = el.scrollLeft < max - 2;
      el.dataset.overflow = start && end ? "both" : end ? "end" : start ? "start" : "none";
      el.tabIndex = max > 2 ? 0 : -1;
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);
  return (
    <div ref={ref} className="scroll-x" role="region" aria-label={label}>
      {children}
    </div>
  );
}
