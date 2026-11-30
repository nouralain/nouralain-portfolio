"use client";

import { useEffect, useRef } from "react";

/**
 * Decorative hero backdrop: a burgundy spotlight that follows the cursor and
 * reveals a faint dot grid, plus a fine grain overlay (styles in globals.css).
 * On touch devices or with prefers-reduced-motion it stays parked behind the
 * code window.
 */
export function HeroBackground() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    const section = layer?.parentElement;
    if (!layer || !section) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduce) return;

    // Resting spot (percent of the section), roughly behind the code window.
    const rest = () => {
      const r = section.getBoundingClientRect();
      return { x: r.width * (window.innerWidth >= 1024 ? 0.75 : 0.5), y: r.height * 0.45 };
    };
    let target = rest();
    const pos = { ...target };
    let frame = 0;

    const tick = () => {
      // Ease towards the target so the light trails the cursor slightly.
      pos.x += (target.x - pos.x) * 0.12;
      pos.y += (target.y - pos.y) * 0.12;
      layer.style.setProperty("--mx", `${pos.x}px`);
      layer.style.setProperty("--my", `${pos.y}px`);
      frame = Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      target = { x: e.clientX - r.left, y: e.clientY - r.top };
      start();
    };
    const onLeave = () => {
      target = rest();
      start();
    };

    start();
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="hero-bg pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="hero-spotlight absolute inset-0" />
      <div className="hero-dots absolute inset-0" />
      <div className="hero-grain absolute inset-0" />
    </div>
  );
}
