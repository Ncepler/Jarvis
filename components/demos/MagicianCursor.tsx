"use client";

// A follow spot for the Elias Vane demo: a soft warm pool of light that trails
// the mouse across the dark stage. The real cursor stays put. Mouse only, off
// under reduced motion, and it never catches a click. (Replaced the wand and
// particle canvas, 2026-12-23.)

import { useEffect, useRef, type ReactNode } from "react";

const SIZE = 640;

export function MagicianCursor({ children }: { children: ReactNode }) {
  const zone = useRef<HTMLDivElement>(null);
  const spot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const area = zone.current;
    const light = spot.current;
    if (!area || !light || !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let raf = 0;
    let started = false;
    const cur = { x: 0, y: 0 };
    const to = { x: 0, y: 0 };
    const tick = () => {
      cur.x += (to.x - cur.x) * 0.12;
      cur.y += (to.y - cur.y) * 0.12;
      light.style.transform = `translate3d(${cur.x - SIZE / 2}px, ${cur.y - SIZE / 2}px, 0)`;
      raf = Math.abs(to.x - cur.x) + Math.abs(to.y - cur.y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      to.x = e.clientX;
      to.y = e.clientY;
      if (!started) {
        Object.assign(cur, to);
        started = true;
      }
      light.style.opacity = "1";
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => {
      light.style.opacity = "0";
    };
    area.addEventListener("pointermove", move, { passive: true });
    area.addEventListener("pointerleave", leave);
    return () => {
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={zone}>
      {children}
      <div
        ref={spot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-30"
        style={{
          width: SIZE,
          height: SIZE,
          opacity: 0,
          mixBlendMode: "soft-light",
          transition: "opacity 400ms ease",
          background: "radial-gradient(circle, rgba(255,214,160,.75), rgba(255,214,160,0) 68%)",
        }}
      />
    </div>
  );
}
