"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { AdminDemo } from "@/components/addons/AdminDemo";
import { GiftBoxDemo } from "@/components/addons/GiftBoxDemo";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { useCanHover } from "@/lib/hooks";
import {
  ADDONS,
  priceLabel,
  TIERS,
  WAIVER_NAMES,
  type Addon,
} from "@/lib/pricing";
import { COPY } from "@/lib/site";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const PATHS = [
  {
    key: "basic",
    title: "Basic",
    price: `$${TIERS.basic.build}`,
    monthly: `to build, then $${TIERS.basic.monthly}/month`,
    copy: COPY.services.paths.basic,
    href: "/start?tier=basic",
    cta: "Start with Basic",
  },
  {
    key: "premium",
    title: "Premium",
    price: `$${TIERS.premium.build}`,
    monthly: `to build, then $${TIERS.premium.monthly}/month`,
    copy: COPY.services.paths.premium,
    href: "/start?tier=premium",
    cta: "Start with Premium",
  },
  {
    key: "custom",
    title: "Custom",
    price: "Let's talk",
    monthly: "priced to what you need",
    copy: COPY.services.paths.custom,
    href: "/start",
    cta: "Tell us what you need",
  },
] as const;

// Plain scrollIntoView rather than a bare hash link — a hash href depends on
// Lenis's own anchor handling picking up the click, and "Try it out" needs to
// reliably land on the assistant every time regardless of that.
function scrollToAssistant() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document
    .getElementById("assistant")
    ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
}

// Price, what it is and the button are all visible without hovering: this is
// where a visitor decides, so nothing they need is hidden.
function PathCard({ path }: { path: (typeof PATHS)[number] }) {
  const featured = path.key === "premium";

  return (
    <div
      className={`flex h-full flex-col border p-8 ${
        featured ? "border-accent bg-surface" : "border-line"
      }`}
    >
      <h3 className="text-lg">{path.title}</h3>
      <p className="mt-4 font-display text-3xl leading-none tabular-nums">
        {path.price}
      </p>
      <p className="mt-3 text-sm text-muted">{path.monthly}</p>
      <p className="mb-8 mt-6 text-sm leading-relaxed text-muted">
        {path.copy}
      </p>
      <a
        href={path.href}
        className={`press mt-auto flex min-h-12 items-center justify-center border px-5 text-sm font-semibold transition-colors duration-200 ${
          featured
            ? "border-accent bg-accent text-surface hover:bg-accent/90"
            : "border-ink hover:bg-ink hover:text-surface"
        }`}
      >
        {path.cta}
      </a>
    </div>
  );
}

function AddOnDemo({ addon }: { addon: Addon }) {
  if (addon.demo === "chat") {
    return (
      <button
        type="button"
        onClick={scrollToAssistant}
        className="press shrink-0 border border-ink bg-ink px-5 py-2.5 text-sm font-semibold text-surface transition-opacity duration-200 hover:opacity-85"
      >
        {COPY.services.premiumAddons.chatCta}
      </button>
    );
  }
  if (addon.demo === "model") return <GiftBoxDemo />;
  if (addon.demo === "admin") return <AdminDemo />;
  return null;
}

function AddOnCard({ addon }: { addon: Addon }) {
  const reduced = useReducedMotion();
  const canHover = useCanHover();
  const ref = useRef<HTMLDivElement>(null);
  // `once`: opening makes the card taller than the screen, so a live check
  // would close it again and jolt the page while scrolling.
  const inView = useInView(ref, { amount: 0.6, once: true });
  const [hovered, setHovered] = useState(false);
  // mobile has no hover: cards open as they scroll into view, tap overrides
  const [tapped, setTapped] = useState<boolean | null>(null);

  const expanded = canHover ? hovered : (tapped ?? inView);

  return (
    <motion.div
      ref={ref}
      className="relative border border-line p-8"
      onHoverStart={() => canHover && setHovered(true)}
      onHoverEnd={() => canHover && setHovered(false)}
    >
      <button
        type="button"
        aria-expanded={expanded}
        className="flex w-full flex-wrap items-baseline justify-between gap-x-4 gap-y-2 text-left"
        onClick={() => !canHover && setTapped((t) => !(t ?? inView))}
        onFocus={() => canHover && setHovered(true)}
        onBlur={() => canHover && setHovered(false)}
      >
        <span className="min-w-0">
          <span className="block font-mono text-xs uppercase tracking-[0.14em] text-accent">
            {COPY.services.premiumAddons.cardLabel}
          </span>
          <span className="mt-1 block text-lg">{addon.name}</span>
        </span>
        <span className="max-w-full text-sm text-accent">
          {addon.bundledWith
            ? "Comes standard with Premium — not sold as a separate add-on."
            : priceLabel(addon)}
        </span>
      </button>

      <motion.div
        className="overflow-hidden"
        initial={false}
        animate={{ height: expanded ? "auto" : 0 }}
        transition={reduced ? { duration: 0 } : { duration: 0.5, ease: EASE }}
      >
        {/* content fades in well after the card opens — the delay is the trick */}
        <motion.div
          className="pt-6"
          initial={false}
          animate={{ opacity: expanded ? 1 : 0 }}
          transition={{
            duration: reduced ? 0.15 : 0.4,
            delay: expanded && !reduced ? 0.75 : 0,
            ease: EASE,
          }}
        >
          <p className="max-w-md text-sm leading-relaxed text-muted">
            {addon.blurb}
          </p>

          {/* demos mount only while the card is open */}
          {expanded && <div className="mt-6">{<AddOnDemo addon={addon} />}</div>}

          {addon.live && (
            <a
              href={addon.live.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block text-sm text-accent transition-opacity duration-200 hover:opacity-80"
            >
              {addon.live.label}
            </a>
          )}

          <a
            href="/start"
            tabIndex={expanded ? 0 : -1}
            className="mt-8 block text-sm transition-colors duration-200 hover:text-accent"
          >
            Start a project →
          </a>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function Services() {
  return (
    <section
      id="services"
      className="border-t border-line px-6 py-24 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="What you get"
          a={COPY.headings.services.a}
          b={COPY.headings.services.b}
        />
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-md text-muted">{COPY.services.bridge}</p>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {PATHS.map((path, i) => (
            <Reveal key={path.key} delay={i * 0.07} className="h-full">
              <PathCard path={path} />
            </Reveal>
          ))}
        </div>
        {/* the scam-killer, stated plainly where the prices are */}
        <Reveal delay={0.1}>
          <p className="mt-12 max-w-md text-lg">
            {COPY.services.riskReversal}
          </p>
        </Reveal>

        {/* Add-ons bought separately from either tier — their own grid so
            none of them reads as bundled into a package. */}
        <Reveal delay={0.15}>
          <div className="mt-16">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
              {COPY.services.premiumAddons.label}
            </span>
            <p className="mt-2 max-w-xl text-sm text-muted">
              Add any of these to Basic or Premium. Premium waives the build
              fee on one: {WAIVER_NAMES}.
            </p>
            <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
              {ADDONS.map((addon) => (
                <AddOnCard key={addon.id} addon={addon} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
