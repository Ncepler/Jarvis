"use client";

// The Vilas chrome sitting on top of every demo (Demo bar ticket, job 1/2/3/4).
// Deliberately NOT part of a demo's own design — it never reads --d-* vars,
// it stays on the studio's own bone/ink tokens (app/globals.css) so it always
// reads as "the frame around the painting," not a themed piece of the site
// underneath it. Sticky to the top of the viewport, above every demo's own
// (non-fixed) header in document order, so it's never scrolled past or
// covered. `components/demos/DemoRoute.tsx` holds the tier state and passes
// it down; every demo route imports THIS one file rather than rolling its own.

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Logo } from "@/components/Logo";
import { SITE } from "@/lib/site";
import SquishSwitch from "@/components/SquishSwitch";

export type Tier = "basic" | "premium";

// The bar is `sticky` and takes 44px of flow. The demo is pulled up under it so
// each hero runs to the top edge of the screen with the pill floating over it.
// Every demo header therefore starts with about 76px of top padding.
export const DEMO_BAR_OFFSET_CLASS = "-mt-11";

// One line on desktop; on phones the monthly sits under the build price.
function Price({ build, monthly }: { build: string; monthly: string }) {
  return (
    <span className="flex flex-col items-center whitespace-nowrap leading-[1.15] sm:flex-row sm:gap-[1ch]">
      <span>{build}</span>
      <span>
        <span className="max-sm:hidden">+ </span>
        <span className="sm:hidden">+</span>
        {monthly}
      </span>
    </span>
  );
}

export function VilasDemoBar({
  slug,
  tier,
  onChange,
}: {
  slug: string;
  tier: Tier;
  onChange: (tier: Tier) => void;
}) {
  const reduced = useReducedMotion();
  const interactedRef = useRef(false);
  const [nudge, setNudge] = useState(false);

  // One-time nudge (job 4): if the visitor hasn't touched the toggle after 4s,
  // pulse the $500 label once. Never loops, never repeats after an
  // interaction, and never runs at all under reduced motion.
  useEffect(() => {
    if (reduced) return;
    const id = setTimeout(() => {
      if (!interactedRef.current) setNudge(true);
    }, 4000);
    return () => clearTimeout(id);
  }, [reduced]);

  const handleChange = (next: Tier) => {
    interactedRef.current = true;
    onChange(next);
  };

  const isPremium = tier === "premium";

  return (
    <div className="sticky top-3 z-50 w-full px-3">
      {nudge && (
        <style>{`
          @keyframes vilas-bar-nudge { 0%, 100% { opacity: 1; } 50% { opacity: .5; } }
          .vilas-bar-nudge { animation: vilas-bar-nudge 0.7s ease-in-out 1; }
        `}</style>
      )}
      <div
        className="mx-auto grid h-11 max-w-[900px] grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-full border border-line/70 pl-4 pr-1.5 sm:gap-3 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.12)] md:px-6"
        style={{
          background: "color-mix(in srgb, var(--color-surface) 92%, transparent)",
          backdropFilter: "blur(20px) saturate(180%)",
          WebkitBackdropFilter: "blur(20px) saturate(180%)",
        }}
      >
        {/* left: exit control (always visible, every breakpoint) + wordmark
            (drops on mobile, per spec) — toggle + CTA never do */}
        <div className="flex items-center gap-3">
          <Link
            href="/#work"
            className="press flex min-h-11 items-center whitespace-nowrap text-[12px] font-semibold uppercase tracking-[0.06em] text-muted transition-colors duration-150 hover:text-ink sm:text-[13px]"
            aria-label={`Exit to the ${SITE.name} gallery`}
          >
            ← Exit
          </Link>
          <Link href="/" className="hidden items-center gap-2 sm:flex" aria-label={SITE.name}>
            <Logo size={22} />
            <span className="font-display text-base text-ink">{SITE.name}</span>
          </Link>
        </div>

        {/* tier toggle (job 2) — iOS-settings pill + knob. No color change
            between states: position + label weight/opacity is the whole
            visual language. */}
        <div className="flex items-center justify-center gap-2.5 sm:gap-3">
          <span
            className={`text-[12px] font-mono transition-opacity duration-200 sm:text-[13px] ${
              isPremium ? "font-normal text-muted opacity-50" : "font-semibold text-ink opacity-100"
            }`}
          >
            <Price build="$300" monthly="$50/mo" />
          </span>
          <SquishSwitch
            id="vilas-tier-switch"
            checked={isPremium}
            onChange={(next: boolean) => handleChange(next ? "premium" : "basic")}
            ariaLabel="Style price: $300 or $500"
            width={44}
            height={24}
            radius={12}
            trackColor="var(--color-bg)"
            trackOnColor="var(--color-ink)"
            className="shrink-0"
          />
          <span
            className={`text-[12px] font-mono transition-opacity duration-200 sm:text-[13px] ${
              isPremium ? "font-semibold text-ink opacity-100" : "font-normal text-muted opacity-50"
            } ${nudge ? "vilas-bar-nudge" : ""}`}
          >
            <Price build="$500" monthly="$80/mo" />
          </span>
        </div>

        {/* CTA — always reflects the tier at click time (job 7) */}
        <div className="flex items-center justify-end">
          <Link
            href={`/start?style=${slug}&tier=${tier}`}
            className="press flex h-9 items-center whitespace-nowrap rounded-full bg-accent px-4 text-[12px] font-semibold text-surface transition-opacity duration-200 hover:opacity-90 sm:px-4 sm:text-[13px]"
          >
            Start<span className="max-sm:sr-only">&nbsp;with this style</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
