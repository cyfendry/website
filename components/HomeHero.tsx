"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Arrow } from "@/components/ui";
import IntelligenceMesh from "@/components/mesh/IntelligenceMesh";

/**
 * Campaign lines that take turns in the hero. Each sets its own mesh colours,
 * all drawn from the brand palette (signature teal, luminous teal, chalk).
 */
const lines: { lead: string; hl: string; color: string; highlight: string }[] = [
  { lead: "Business as", hl: "unusual", color: "#008D83", highlight: "#53D5C3" },
  { lead: "Turn AI into a practical", hl: "business advantage", color: "#53D5C3", highlight: "#F4F2ED" },
  { lead: "AI systems that", hl: "actually work", color: "#8C9A97", highlight: "#53D5C3" },
  { lead: "Intelligence with", hl: "initiative", color: "#006F67", highlight: "#A8F0E6" },
  { lead: "AI that earns", hl: "its keep", color: "#C9C6BF", highlight: "#53D5C3" },
  { lead: "From pilot to", hl: "production", color: "#00A396", highlight: "#F4F2ED" },
];

const INTERVAL = 6500;

/**
 * Homepage hero: a rotating campaign line over the Intelligence Mesh, then the
 * positioning and one call to action. The lines change every few seconds and the
 * mesh recolours with them. Screen readers get one stable heading; the rotation
 * stops with the pause control, under reduced motion and when the tab is hidden.
 */
export default function HomeHero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setStill(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (paused || still) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setI((n) => (n + 1) % lines.length);
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, [paused, still]);

  const active = lines[i];

  return (
    <section className="on-dark relative isolate -mt-16 overflow-hidden bg-carbon lg:-mt-[72px] lg:flex lg:min-h-[100svh] lg:items-center">
      <IntelligenceMesh
        className="-z-10"
        color={active.color}
        highlight={active.highlight}
        controlLabel="hero animation"
        onPausedChange={setPaused}
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(17,19,19,0.8)_0%,rgba(17,19,19,0.35)_42%,transparent_62%)] max-lg:bg-[linear-gradient(0deg,rgba(17,19,19,0.9)_40%,rgba(17,19,19,0.25)_100%)]"
        aria-hidden="true"
      />
      <div className="container-site w-full pb-16 pt-28 sm:pt-36 lg:pb-24 lg:pt-36">
        <div className="max-w-[40rem]">
          <h1 className="animate-rise text-white">
            <span className="sr-only">Cyfendry, AI consulting. Business as unusual.</span>
            {/* Every line sits in the same grid cell, so the block keeps the height of the longest. */}
            <span className="type-rotator grid max-w-[13ch]" aria-hidden="true">
              {lines.map((l, n) => (
                <span
                  key={l.hl}
                  className={`[grid-area:1/1] self-end transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
                    n === i ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
                  }`}
                >
                  {l.lead} <em className="hl">{l.hl}</em>
                </span>
              ))}
            </span>
          </h1>
          <div className="mt-10 animate-rise [animation-delay:200ms] lg:mt-12">
            <p className="text-2xl font-semibold tracking-tight text-white sm:text-[2rem]">
              AI consulting that ends in working systems
            </p>
            <p className="mt-5 text-lg leading-relaxed text-graphite-200 sm:text-xl">
              Cyfendry is an AI consulting company. We help organizations decide
              where AI is worth using, build it into the way they work, and put
              the data, security, governance and skills around it that keep it
              working.
            </p>
            <Link href="/services" className="btn-lum mt-9">
              See what we do <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
