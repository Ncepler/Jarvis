"use client";

import { useEffect, useState } from "react";
import { COPY } from "@/lib/site";

// The one always-reachable CTA. Hidden while the hero or the closing CTA is on
// screen (both have their own button). On phones it's a full-width bar at the
// bottom, under the thumb and off the text; on desktop, a small top-right pill.
export function StickyStartButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const targets = ["top", "contact"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) onScreen.add(e.target);
        else onScreen.delete(e.target);
      }
      setVisible(onScreen.size === 0);
    });
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href="/start"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`sticky-start press fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex h-12 items-center justify-center bg-ink text-sm font-semibold text-bg shadow-sm transition-[opacity,transform] duration-200 ease-out-expo md:inset-x-auto md:bottom-auto md:right-8 md:top-6 md:h-10 md:px-5 ${
        visible
          ? "opacity-100"
          : "pointer-events-none translate-y-2 opacity-0 motion-reduce:translate-y-0"
      }`}
    >
      {COPY.hero.cta}
    </a>
  );
}
