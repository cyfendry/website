"use client";

import { useEffect, useRef, useState } from "react";
import type { MeshHandle, MeshOptions } from "./scene";
import MeshFallback from "./MeshFallback";

type Props = MeshOptions & {
  className?: string;
  /** Label for the pause control; describes what is moving. */
  controlLabel?: string;
  /** Called when the visitor pauses or resumes the animation. */
  onPausedChange?: (paused: boolean) => void;
};

/**
 * Signature background for immersive sections. Renders a static drawing first
 * (also the reduced-motion and no-WebGL fallback), then fades the live scene in.
 * Three.js loads after the page is idle, so headline and calls to action never wait.
 */
export default function IntelligenceMesh({ className = "", controlLabel = "background animation", onPausedChange, ...opts }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const meshRef = useRef<MeshHandle | null>(null);
  const [ready, setReady] = useState(false);
  const [animated, setAnimated] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const visibleRef = useRef(true);
  const colorsRef = useRef({ color: opts.color, highlight: opts.highlight });
  colorsRef.current = { color: opts.color, highlight: opts.highlight };

  const sync = () => {
    const m = meshRef.current;
    if (!m) return;
    if (!pausedRef.current && visibleRef.current && !document.hidden) m.start();
    else m.stop();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    let disposed = false;
    const cleanups: (() => void)[] = [];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const boot = async () => {
      const { createMesh, isWebGLAvailable } = await import("./scene");
      if (disposed || !isWebGLAvailable()) return;
      let mesh: MeshHandle;
      try {
        mesh = createMesh(canvas, { ...opts, ...colorsRef.current });
      } catch {
        return; // Keep the static drawing.
      }
      meshRef.current = mesh;
      cleanups.push(() => mesh.dispose());

      const onResize = () => mesh.resize();
      const ro = new ResizeObserver(onResize);
      ro.observe(wrap);
      cleanups.push(() => ro.disconnect());

      if (reduce.matches) {
        mesh.still();
        setReady(true);
        return;
      }

      const io = new IntersectionObserver(([e]) => {
        visibleRef.current = e.isIntersecting;
        sync();
      });
      io.observe(wrap);
      cleanups.push(() => io.disconnect());

      const onVis = () => sync();
      document.addEventListener("visibilitychange", onVis);
      cleanups.push(() => document.removeEventListener("visibilitychange", onVis));

      if (window.matchMedia("(pointer: fine)").matches) {
        const onMove = (e: PointerEvent) => {
          const r = wrap.getBoundingClientRect();
          mesh.setPointer(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        cleanups.push(() => window.removeEventListener("pointermove", onMove));
      }

      mesh.still();
      setReady(true);
      setAnimated(true);
      sync();
    };

    const hasIdle = typeof window.requestIdleCallback === "function";
    const handle = hasIdle ? window.requestIdleCallback(() => void boot(), { timeout: 1200 }) : setTimeout(() => void boot(), 200);

    return () => {
      disposed = true;
      if (hasIdle) window.cancelIdleCallback(handle as number);
      else clearTimeout(handle as ReturnType<typeof setTimeout>);
      cleanups.forEach((fn) => fn());
      meshRef.current = null;
    };
    // Options are read once at mount; the scene is not rebuilt on prop changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Colours can change after mount; everything else is read once.
  useEffect(() => {
    if (opts.color && opts.highlight) meshRef.current?.setColors(opts.color, opts.highlight);
  }, [opts.color, opts.highlight]);

  const toggle = () => {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
    onPausedChange?.(pausedRef.current);
    sync();
  };

  return (
    <>
      <div ref={wrapRef} className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
        <MeshFallback className={`transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`} />
        <canvas ref={canvasRef} className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`} />
      </div>
      {animated && (
        <button
          type="button"
          onClick={toggle}
          aria-pressed={paused}
          className="absolute bottom-5 right-5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-white/50 hover:text-white sm:bottom-8 sm:right-8"
        >
          <span className="sr-only">{paused ? `Play ${controlLabel}` : `Pause ${controlLabel}`}</span>
          {paused ? (
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true"><path d="M4.5 2.8v10.4L13 8z" /></svg>
          ) : (
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z" /></svg>
          )}
        </button>
      )}
    </>
  );
}
