"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

// Site-wide Lenis smooth scroll. Gated behind prefers-reduced-motion at init
// time (per CLAUDE.md §11) and dynamically imported so the lib only loads
// when motion is allowed.
//
// Also handles every "#section" link. Left to the browser, those add a history
// entry the Next router doesn't know, and pressing Back into it from another
// page changes the address but not the page. pushState goes through the router.
export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;
    let frame = 0;
    let gone = false;

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest?.<HTMLAnchorElement>('#site a[href^="#"]');
      const hash = link?.getAttribute("href");
      const target = hash && document.getElementById(hash.slice(1));
      if (!target) return;
      e.preventDefault();
      if (location.hash !== hash) history.pushState(null, "", hash);
      if (lenis) lenis.scrollTo(target);
      else target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    };
    document.addEventListener("click", onClick);

    if (!reduced) {
      import("lenis").then(({ default: Lenis }) => {
        if (gone) return;
        lenis = new Lenis();
        const loop = (time: number) => {
          lenis?.raf(time);
          frame = requestAnimationFrame(loop);
        };
        frame = requestAnimationFrame(loop);
      });
    }

    return () => {
      gone = true;
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, []);

  return null;
}
