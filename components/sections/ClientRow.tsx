"use client";

// The phone version of "Out in the world", after Kopp's photo row. A row you
// swipe, where each screen slides a little inside its card. Tap one and the card
// itself grows to fill the screen while the rest drop into a strip below it.
// Scrolling is the browser's own, so it feels like the rest of the phone.

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SectionHeading } from "@/components/SectionHeading";
import { COPY } from "@/lib/site";
import type { ClientSite } from "@/lib/clientSites";

const GROW = "cubic-bezier(0.76, 0, 0.24, 1)";
const OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
const RADIUS = 22;

const src = (s: ClientSite) => s.phone ?? s.image!.url;
const kind = (s: ClientSite) =>
  s.build_type === "custom" ? "Custom build" : `Built from our ${s.style_name} style`;

export function ClientRow({ sites }: { sites: ClientSite[] }) {
  const reduced = useReducedMotion() ?? false;
  const row = useRef<HTMLUListElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  const last = useRef<number | null>(null);

  // Focus goes back to the card once the viewer is gone and the page is live.
  useEffect(() => {
    if (open === null && last.current !== null) cards.current[last.current]?.focus({ preventScroll: true });
  }, [open]);

  // Depth: cards shrink slightly away from the centre, and each screen moves
  // against its frame, sideways with the swipe and upwards with the page.
  useEffect(() => {
    const el = row.current;
    if (!el || reduced) return;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const box = el.getBoundingClientRect();
      const up = Math.min(1, Math.max(0, (innerHeight * 0.06 - box.top) / innerHeight));
      cards.current.forEach((card) => {
        const li = card?.parentElement;
        const pic = card?.firstElementChild as HTMLElement | null;
        if (!li || !pic) return;
        const r = li.getBoundingClientRect();
        const d = Math.max(-1.2, Math.min(1.2, (r.left + r.width / 2 - innerWidth / 2) / r.width));
        card!.style.transform = `scale(${(1 - Math.abs(d) * 0.07).toFixed(4)})`;
        pic.style.transform = `translate3d(${(-d * 3.4).toFixed(2)}%, ${(-up * 12).toFixed(2)}%, 0)`;
      });
    };
    const ask = () => {
      raf ||= requestAnimationFrame(paint);
    };
    paint();
    el.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", ask);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, [reduced]);

  // Bring a card to the middle of the row, so the viewer can close back into it.
  const centre = useCallback((i: number) => {
    const el = row.current;
    const li = cards.current[i]?.parentElement;
    if (el && li) el.scrollTo({ left: li.offsetLeft - (el.clientWidth - li.clientWidth) / 2, behavior: "instant" });
  }, []);

  const getCard = useCallback((i: number) => cards.current[i], []);
  const close = useCallback((i: number) => {
    last.current = i;
    setOpen(null);
  }, []);

  return (
    <div className="md:hidden">
      <SectionHeading
        className="px-6"
        eyebrow="Client sites"
        a={COPY.headings.clientSites.a}
        b={COPY.headings.clientSites.b}
      />
      <motion.ul
        ref={row}
        className="no-scrollbar relative mt-10 flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain px-[13vw]"
        initial={reduced ? false : "off"}
        whileInView="on"
        viewport={{ once: true, amount: 0.25 }}
        transition={{ staggerChildren: 0.08 }}
      >
        {sites.map((site, i) => (
          <motion.li
            key={site.id}
            className="w-[74vw] shrink-0 snap-center"
            variants={{ off: { x: 120, opacity: 0 }, on: { x: 0, opacity: 1, transition: { duration: 0.95, ease: OUT } } }}
          >
            <button
              ref={(el) => {
                cards.current[i] = el;
              }}
              type="button"
              aria-label={`Open ${site.name}`}
              onClick={() => {
                centre(i);
                setOpen(i);
              }}
              className="relative block aspect-[1/1.5] w-full overflow-hidden border border-line bg-line"
              style={{ borderRadius: RADIUS }}
            >
              {/* same `sizes` as the viewer, so the picture is already there when it grows */}
              {/* a little wider than the card: the slack is the parallax */}
              <span className="absolute -left-[3.5%] top-0 block aspect-[390/844] w-[107%]">
                <Image src={src(site)} alt="" fill sizes="100vw" quality={90} className="object-cover object-top" />
              </span>
            </button>
            <h3 className="mt-4 px-2 font-display text-2xl leading-tight tracking-[-0.02em]">{site.name}</h3>
            <p className="mt-1 px-2 text-sm text-muted">{kind(site)}</p>
          </motion.li>
        ))}
      </motion.ul>
      {open !== null && (
        <Viewer sites={sites} first={open} reduced={reduced} getCard={getCard} centre={centre} onClosed={close} />
      )}
    </div>
  );
}

function Viewer({
  sites,
  first,
  reduced,
  getCard,
  centre,
  onClosed,
}: {
  sites: ClientSite[];
  first: number;
  reduced: boolean;
  getCard: (i: number) => HTMLElement | null;
  centre: (i: number) => void;
  onClosed: (i: number) => void;
}) {
  const [at, setAt] = useState(first);
  const [shown, setShown] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const art = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const site = sites[at];

  // The panel is always full screen. It starts clipped to the card, with the
  // picture placed exactly over the card's own, so the card seems to grow.
  const morph = useCallback(
    (i: number, dir: "open" | "close") => {
      const p = panel.current;
      const a = art.current;
      const card = getCard(i);
      const pic = card?.firstElementChild;
      if (!p || !a) return Promise.resolve();
      const back = dir === "close";
      if (reduced || !card || !pic) {
        return p.animate([{ opacity: back ? 1 : 0 }, { opacity: back ? 0 : 1 }], { duration: 150, fill: "both" }).finished;
      }
      const c = card.getBoundingClientRect();
      const r = pic.getBoundingClientRect();
      const W = p.clientWidth;
      const H = p.clientHeight;
      const clip = [
        { clipPath: `inset(${c.top}px ${W - c.right}px ${H - c.bottom}px ${c.left}px round ${RADIUS}px)` },
        { clipPath: "inset(0px 0px 0px 0px round 0px)" },
      ];
      const move = [
        { transform: `translate(${r.left}px, ${r.top}px) scale(${r.width / W})` },
        { transform: "translate(0px, 0px) scale(1)" },
      ];
      const o: KeyframeAnimationOptions = {
        duration: back ? 560 : 800,
        easing: GROW,
        fill: "both",
        direction: back ? "reverse" : "normal",
      };
      a.animate(move, o);
      return p.animate(clip, o).finished;
    },
    [getCard, reduced],
  );

  useLayoutEffect(() => {
    morph(first, "open");
    const root = document.documentElement;
    const page = document.getElementById("site");
    const was = root.style.overflow;
    root.style.overflow = "hidden";
    root.setAttribute("data-viewer", "");
    if (page) page.inert = true;
    const id = requestAnimationFrame(() => setShown(true));
    panel.current?.querySelector("button")?.focus({ preventScroll: true });
    return () => {
      cancelAnimationFrame(id);
      root.style.overflow = was;
      root.removeAttribute("data-viewer");
      if (page) page.inert = false;
    };
  }, [first, morph]);

  const close = useCallback(async () => {
    if (closing.current) return;
    closing.current = true;
    setShown(false);
    centre(at);
    // one frame for the row to settle its depth before measuring the card
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    await morph(at, "close").catch(() => {});
    onClosed(at);
  }, [at, centre, morph, onClosed]);

  const step = useCallback((d: number) => setAt((i) => Math.min(sites.length - 1, Math.max(0, i + d))), [sites.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, step]);

  const rise = shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0";

  return createPortal(
    <div
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-label={site.name}
      className="fixed inset-0 z-[1100] touch-none overflow-hidden bg-ink text-bg"
      onTouchStart={(e) => {
        touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }}
      onTouchEnd={(e) => {
        const s = touch.current;
        touch.current = null;
        if (!s) return;
        const dx = e.changedTouches[0].clientX - s.x;
        const dy = e.changedTouches[0].clientY - s.y;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
        else if (dy > 90) close();
      }}
    >
      <div ref={art} className="absolute left-0 top-0 aspect-[390/844] w-full origin-top-left">
        {sites.map((s, i) => (
          <Image
            key={s.id}
            src={src(s)}
            alt={i === at ? `The ${s.name} homepage on a phone` : ""}
            fill
            sizes="100vw"
            quality={90}
            loading="eager"
            decoding="sync"
            className={`object-cover object-top transition-opacity duration-500 ease-out ${i === at ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>

      <button
        type="button"
        aria-label="Close"
        onClick={close}
        className={`press absolute right-4 top-[max(1rem,env(safe-area-inset-top))] grid size-11 place-items-center rounded-full bg-ink text-bg transition-opacity duration-300 ${shown ? "opacity-100 delay-300" : "opacity-0"}`}
      >
        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
        </svg>
      </button>

      <div
        className={`absolute inset-x-0 bottom-0 bg-ink px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 transition-[opacity,transform] duration-500 ease-out-expo ${rise} ${shown ? "delay-[380ms]" : ""}`}
      >
        <div className="flex items-center justify-between gap-4">
          <div aria-live="polite" className="min-w-0">
            <p className="font-display text-xl leading-tight tracking-[-0.02em]">{site.name}</p>
            <p className="mt-1 text-sm text-bg/70">{kind(site)}</p>
          </div>
          <a
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            className="press flex min-h-12 shrink-0 items-center bg-accent px-5 text-sm font-semibold text-surface"
          >
            Visit live site
          </a>
        </div>
        <div className="mt-4 flex gap-2" role="group" aria-label="Pick a site">
          {sites.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={s.name}
              aria-current={i === at}
              onClick={() => setAt(i)}
              className={`press relative h-12 min-w-0 flex-1 overflow-hidden rounded-md outline-2 outline-offset-2 transition-[opacity,outline-color,transform] duration-200 ${
                i === at ? "opacity-100 outline-bg" : "opacity-50 outline-transparent"
              }`}
            >
              <Image src={src(s)} alt="" fill sizes="64px" className="object-cover object-top" />
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
}
