"use client";

import { useEffect, useState } from "react";
import { COPY } from "@/lib/site";

// The always-reachable way to start: a small top-right pill on desktop, and the
// menu bar on phones (PhoneMenu.tsx). Both hide while the hero or the closing
// CTA is on screen, since those have their own button.
export function StickyStartButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const targets = ["top", "top-phone", "contact"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const root = document.documentElement;
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) onScreen.add(e.target);
        else onScreen.delete(e.target);
      }
      setVisible(onScreen.size === 0);
      root.toggleAttribute("data-bar", onScreen.size === 0);
    });
    targets.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      root.removeAttribute("data-bar");
    };
  }, []);

  return (
    <a
      href="/start"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`sticky-start press fixed right-8 top-6 z-50 flex h-10 items-center justify-center bg-ink px-5 text-sm font-semibold text-bg shadow-sm transition-[opacity,transform] duration-200 ease-out-expo max-md:hidden ${
        visible
          ? "opacity-100"
          : "pointer-events-none translate-y-2 opacity-0 motion-reduce:translate-y-0"
      }`}
    >
      {COPY.hero.cta}
    </a>
  );
}
