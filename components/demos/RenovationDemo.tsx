"use client";

// Style demo: "Maple & Main Renovation Co.", laid out like an architect's
// monograph. Warm plaster page taken from the photos, near-black brown ink, one
// bottle green. Fraunces light set very large. The signature is the full-bleed
// room slider. Sample brand, not a client.

import Image from "next/image";
import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { DemoMarquee, DemoShell, type DemoTheme, MobileStickyCta, VilasCredit } from "./system";
import { Drift, DriftPhoto, Lines, Pinned } from "./motion";
import { RenovationScrollHero } from "./RenovationScrollHero";
import type { Tier } from "./VilasDemoBar";

const GREEN = "#1F3D30";
const INK = "#211914";
const PLASTER = "#E9DFCF";

const THEME: DemoTheme = {
  bg: PLASTER,
  surface: "#F3ECE0",
  fg: INK,
  body: "#4A3E34",
  muted: "#66584B",
  line: "#C9BBA6",
  accent: GREEN,
  onAccent: "#F3ECE0",
  font: "var(--font-tight)",
  display: "var(--font-fraunces)",
  radius: "0px",
};

// The premium video hero was drawn for a dark page, so it keeps dark tokens.
const DARK = {
  "--d-bg": "#17110D",
  "--d-fg": "#F6EFE3",
  "--d-body": "#DACDBB",
  "--d-muted": "#BBAC98",
  "--d-line": "#5C4D40",
  background: "var(--d-bg)",
} as CSSProperties;

const NAME = "Maple & Main Renovation Co.";
const PHONE = "(516) 555-0000";
const TEL = "tel:5165550000";
const EMAIL = "hello@mapleandmain.demo";

const SERVICES = [
  { title: "Kitchens", copy: "Full gut to finish: cabinets, counters, tile, lighting. The whole room, not just the pretty part." },
  { title: "Bathrooms", copy: "Walk-in showers, tile, vanities, plumbing. Built to handle water for decades." },
  { title: "Additions & extensions", copy: "More room without moving. Framed, wired, insulated and finished to match the house you have." },
  { title: "Basements", copy: "Living rooms, suites, gyms. Moisture handled first, drywall second." },
  { title: "Whole-home renovations", copy: "Top to bottom, one crew, one schedule. You don't manage five trades." },
  { title: "Trim & finish carpentry", copy: "Crown, baseboard, built-ins, doors. The details that make it look custom." },
];

const PROCESS = [
  { title: "Design", what: "We measure, talk through the scope, and put a real written number in front of you.", duration: "1–2 weeks" },
  { title: "Demolition", what: "Floors covered, the old room out clean, and any surprises found before they cost you.", duration: "2–4 days" },
  { title: "Build", what: "Framing, plumbing, electric and tile, done by our own crew, held to the drawing.", duration: "2–4 weeks" },
  { title: "Finish", what: "Trim, paint, fixtures and a walk-through. We don't leave you a punch list.", duration: "3–5 days" },
];

const WORK_CHIPS = ["Kitchen", "Bath", "Addition", "Whole-home", "Exterior"];
const WORK = [
  { tag: "Bath", caption: "Guest bath, floating vanity & tile", img: "/previews/renovation3.7.webp" },
  { tag: "Kitchen", caption: "Galley kitchen, opened to the dining room", img: "/previews/renovation3.6.webp" },
  { tag: "Addition", caption: "Rear addition, framed & finished", img: "/previews/renovation3.3.webp" },
  { tag: "Kitchen", caption: "Center-island kitchen, custom cabinetry & marble", img: "/demos/renovation/kitchen-island.webp" },
  { tag: "Exterior", caption: "Front entry & porch rebuild", img: "/previews/renovation3.5.webp" },
  { tag: "Bath", caption: "Primary bath, walk-in tile shower", img: "/previews/renovation3.2.webp" },
  { tag: "Whole-home", caption: "Cape, second-story gut & rebuild", img: "/previews/renovation3.8.webp" },
  { tag: "Kitchen", caption: "Kitchen, full gut renovation", img: "/previews/renovation3.1.webp" },
  { tag: "Whole-home", caption: "1920s colonial, full restoration", img: "/previews/renovation3.4.webp" },
  { tag: "Exterior", caption: "Cedar siding & new windows", img: "/previews/renovation3.9.webp" },
];

const PROPS = [
  { title: "One crew, every trade", copy: "Carpentry, tile, plumbing, electric. Our people, not a rotating cast of subs." },
  { title: "Built to last", copy: "We fix what's behind the wall before we close it up." },
  { title: "Straight, written pricing", copy: "A real number on paper before we start. No surprise line items halfway through." },
  { title: "Local & responsive", copy: "We're on the North Shore and we answer our phone." },
  { title: "Clean and on schedule", copy: "We protect your floors, sweep up daily, and show up when we say we will." },
];

const FAQ = [
  { q: "What areas do you serve?", a: "The North Shore of Long Island: Huntington, Northport, Cold Spring Harbor, Port Washington, and the surrounding towns. If you're nearby, just ask." },
  { q: "Do you handle small remodels and whole-home?", a: "Both. A single bathroom or a full gut down to the studs, same crew, same standard." },
  { q: "Are you licensed and insured?", a: "Yes. Fully licensed and insured, and happy to send proof before any work starts." },
  { q: "Do you give free estimates?", a: "Always. We walk the house, talk through what you want, and put a real written number in front of you. No pressure." },
  { q: "How long does a renovation take?", a: "Most kitchens run 4 to 6 weeks and a full bath 2 to 3. A whole-home runs a few months. You get a real schedule up front." },
  { q: "Do you use your own crew?", a: "Yes, no subs. The people who quote the job are the people doing it." },
];

const WRAP = "mx-auto w-full max-w-[1520px] px-5 md:px-12";
const SERIF: CSSProperties = { fontFamily: "var(--font-fraunces)", fontWeight: 300, fontOpticalSizing: "auto" };
const H2 = "leading-[0.98] tracking-[-0.045em] text-[clamp(2.7rem,6.6vw,6.75rem)]";

const CSS = `
.reno a:focus-visible, .reno button:focus-visible, .reno summary:focus-visible, .reno [tabindex]:focus-visible { outline: 2px solid ${GREEN}; outline-offset: 4px; }
.reno-btn { display: inline-flex; min-height: 52px; align-items: center; padding: 0 1.5rem; font-size: 16px; font-weight: 500; transition: background-color 220ms, color 220ms, transform 160ms cubic-bezier(.23,1,.32,1); }
.reno-btn:active { transform: scale(.97); }
@media (hover: hover) { .reno-btn:hover { background: ${INK} !important; color: ${PLASTER} !important; } }
.reno-open { animation: reno-open 1.2s cubic-bezier(.76,0,.24,1) both; }
@keyframes reno-open { from { clip-path: inset(100% 0 0 0); } to { clip-path: inset(0); } }
.reno-stage { --w: 84vw; --gap: 4vw; }
@media (min-width: 768px) { .reno-stage { --w: 70vw; --gap: 2.5vw; } }
.reno-slide, .reno-slide-img, .reno-slide-crop { transition: transform 1s cubic-bezier(.76,0,.24,1), clip-path 1s cubic-bezier(.76,0,.24,1); }
.reno-stage[data-drag="true"] :is(.reno-slide, .reno-slide-img, .reno-slide-crop) { transition: none; }
.reno-slide { transform: translate3d(calc(-50% + var(--rel) * (var(--w) + var(--gap)) + var(--drag, 0px)), 0, 0); }
.reno-slide-crop { clip-path: inset(9% 0); }
.reno-slide[data-on="true"] .reno-slide-crop { clip-path: inset(0); }
.reno-slide-img { transform: translate3d(calc(clamp(-1.5, var(--rel), 1.5) * -11% - var(--drag, 0px) * 0.14), 0, 0); }
.reno-title-in { animation: reno-in .8s cubic-bezier(.16,1,.3,1) .28s both; }
.reno-title-out { animation: reno-out .5s cubic-bezier(.76,0,.24,1) both; }
@keyframes reno-in { from { transform: translate3d(calc(var(--dir) * 14%),0,0); opacity: 0; } }
@keyframes reno-out { to { transform: translate3d(calc(var(--dir) * -14%),0,0); opacity: 0; } }
.reno-mq [role="marquee"] { border: 0 !important; padding-block: 0; }
.reno-mq .demo-mq span { color: ${INK} !important; font-family: var(--font-fraunces); font-weight: 300; font-style: italic; letter-spacing: -0.03em; }
.reno-mq .demo-mq span[aria-hidden] { color: ${GREEN} !important; font-size: 9px; }
.reno-mq .demo-mq span:not([aria-hidden]) { font-size: clamp(34px, 5vw, 72px); }
.reno summary { list-style: none; cursor: pointer; }
.reno summary::-webkit-details-marker { display: none; }
.reno summary .x { transition: transform 260ms cubic-bezier(.16,1,.3,1); }
.reno details[open] summary .x { transform: rotate(45deg); }
.reno-step { margin-top: 0; }
@media (min-width: 1024px) { .reno-step { margin-top: calc(var(--i) * 3.25rem); } }
@media (prefers-reduced-motion: reduce) {
  .reno-open, .reno-title-in, .reno-title-out { animation: none; }
  .reno-title-out { display: none; }
  .reno-slide, .reno-slide-img, .reno-slide-crop { transition: none; }
}
`;

function Nav({ light }: { light?: boolean }) {
  return (
    <header className="absolute inset-x-0 top-0 z-40" style={{ color: light ? "#F6EFE3" : INK }}>
      <div className={`${WRAP} flex items-center justify-between gap-6 pt-[70px] lg:justify-start lg:gap-14`}>
        <a href="#home" className="flex min-h-11 items-center gap-x-3 text-[21px] leading-none tracking-[-0.02em]" style={{ ...SERIF, fontWeight: 500 }}>
          Maple & Main
          <span className="text-[13px] tracking-normal opacity-80" style={{ fontFamily: "var(--font-tight)", fontWeight: 500 }}>
            Demo site
          </span>
        </a>
        <nav aria-label="Sections" className="hidden gap-8 text-[16px] lg:flex">
          {[["Rooms", "#work"], ["What we do", "#services"], ["How it goes", "#process"], ["Contact", "#contact"]].map(([l, h]) => (
            <a key={h} href={h} className="py-3 underline-offset-[6px] hover:underline">
              {l}
            </a>
          ))}
          <a href={TEL} className="py-3 font-semibold tabular-nums">
            {PHONE}
          </a>
        </nav>
        <a href={TEL} className="flex min-h-11 items-center text-[16px] font-semibold lg:hidden">
          Call us
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <Drift className="relative h-[100svh] min-h-[660px] overflow-hidden md:max-h-[1080px]" style={{ background: PLASTER }}>
      <div className="reno-open absolute right-0 top-[184px] h-[min(46%,calc(100%-440px))] w-[88%] overflow-hidden md:top-0 md:h-[88%] md:w-[51%]">
        <div className="absolute inset-0" style={{ transform: "translate3d(0, calc(var(--v) * 12%), 0) scale(1.02)" }}>
          <Image
            src="/previews/renovation3.5.webp"
            alt="Rebuilt front entry with stone steps, a deep doorway and an olive tree"
            fill
            priority
            sizes="(min-width: 768px) 60vw, 86vw"
            className="object-cover object-[22%_60%] md:object-[12%_60%]"
          />
        </div>
      </div>
      <h1
        className="absolute left-5 top-[122px] whitespace-nowrap leading-[0.9] tracking-[-0.055em] text-[13.8vw] md:left-12 md:top-[17svh] md:text-[min(10vw,21svh)]"
        style={{ ...SERIF, color: INK, transform: "translate3d(0, calc(var(--v) * -9vh), 0)" }}
      >
        <Lines load delay={350} lines={["Old house.", "New everything."]} />
      </h1>
      <div
        className="absolute left-[35%] top-[57%] z-10 hidden w-[23%] md:block"
        style={{ transform: "translate3d(0, calc(var(--v) * -22vh), 0)" }}
      >
        <div className="reno-open relative aspect-[4/5]" style={{ animationDelay: "250ms" }}>
          <Image src="/previews/renovation3.1.webp" alt="Dark oak kitchen seen past a plaster wall" fill priority sizes="23vw" className="object-cover object-[75%_50%]" />
        </div>
      </div>
      <div className="absolute inset-x-5 bottom-[clamp(28px,calc(100svh-700px),84px)] md:bottom-12 md:left-12 md:right-auto md:w-[25%]">
        <p className="max-w-[32ch] text-[18px] leading-[1.5]" style={{ color: INK }}>
          Kitchens, baths, additions and whole homes across the North Shore. One crew, start to finish.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1">
          <a href="#contact" className="reno-btn" style={{ background: GREEN, color: "#F3ECE0" }}>
            Get a free estimate
          </a>
          <a href={TEL} className="flex min-h-11 items-center text-[17px] font-semibold tabular-nums underline underline-offset-[6px]" style={{ color: INK }}>
            {PHONE}
          </a>
        </div>
      </div>
    </Drift>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-20 pb-16 pt-16 md:pb-24 md:pt-28">
      <div className={`${WRAP} grid gap-8 md:grid-cols-12`}>
        <p className="text-[clamp(1.9rem,3.9vw,4rem)] leading-[1.12] tracking-[-0.03em] md:col-span-10" style={{ ...SERIF, color: INK }}>
          Most renovation headaches come from five contractors who each blame the other four. We run the whole job with our own people, framing through finish carpentry.
        </p>
        <p className="max-w-[44ch] text-[18px] leading-[1.55] md:col-span-5 md:col-start-6" style={{ color: "var(--d-body)" }}>
          One number, one schedule, one person to call. Licensed and insured, from a single bath to a whole house.
        </p>
      </div>
    </section>
  );
}

// The room slider. One continuous track: the photo grows to full height as it
// arrives, and slides inside its own frame against the direction of travel.
function Rooms() {
  const [s, setS] = useState({ i: Math.min(1, WORK.length - 1), prev: -1, dir: 1 });
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<number | null>(null);
  const n = WORK.length;
  const go = (to: number) =>
    setS((c) => {
      const i = (to + n) % n;
      return i === c.i ? c : { i, prev: c.i, dir: to > c.i ? 1 : -1 };
    });
  const jump = (tag: string) => {
    for (let k = 1; k <= n; k++) if (WORK[(s.i + k) % n].tag === tag) return go((s.i + k) % n);
  };
  const setDrag = (px: number) => stage.current?.style.setProperty("--drag", `${px}px`);
  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    drag.current = e.clientX;
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current === null) return;
    const d = e.clientX - drag.current;
    if (Math.abs(d) > 6 && stage.current && stage.current.dataset.drag !== "true") {
      stage.current.dataset.drag = "true";
      stage.current.setPointerCapture(e.pointerId);
    }
    setDrag(d);
  };
  const up = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current === null) return;
    const d = e.clientX - drag.current;
    drag.current = null;
    if (stage.current) stage.current.dataset.drag = "false";
    setDrag(0);
    if (e.type === "pointercancel") return;
    if (Math.abs(d) > 50) go(d < 0 ? s.i + 1 : s.i - 1);
    else if (Math.abs(d) < 6 && stage.current) {
      // A plain click on a neighbour brings it to the middle.
      const r = stage.current.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      if (x > 0.86) go(s.i + 1);
      else if (x < 0.14) go(s.i - 1);
    }
  };
  const key = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(s.i + 1);
    else if (e.key === "ArrowLeft") go(s.i - 1);
    else return;
    e.preventDefault();
  };
  const w = WORK[s.i];
  const title = "leading-[1] tracking-[-0.04em] text-[clamp(1.9rem,3.5vw,3.6rem)]";
  return (
    <section id="work" aria-roledescription="carousel" aria-label="Finished rooms" onKeyDown={key} className="scroll-mt-[72px] select-none overflow-x-clip pb-16 md:pb-28">
      <div className={`${WRAP} mb-5 flex flex-wrap gap-x-6 md:mb-7 md:gap-x-10`} role="group" aria-label="Jump to a kind of room">
        {WORK_CHIPS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => jump(c)}
            aria-pressed={c === w.tag}
            className="min-h-11 text-[18px] decoration-1 underline-offset-8 transition-colors duration-300 md:text-[20px]"
            style={{ color: c === w.tag ? INK : "var(--d-muted)", textDecorationLine: c === w.tag ? "underline" : "none", fontWeight: c === w.tag ? 600 : 400 }}
          >
            {c}
          </button>
        ))}
      </div>
      <div
        ref={stage}
        tabIndex={0}
        role="group"
        aria-label={`${w.caption}. Use the arrow keys to change rooms.`}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        className="reno-stage relative h-[112vw] cursor-grab touch-pan-y select-none active:cursor-grabbing md:h-[68svh] md:min-h-[460px]"
      >
        {WORK.map((r, i) => (
          <div
            key={r.img}
            className="reno-slide absolute left-1/2 top-0 h-full w-[var(--w)]"
            data-on={i === s.i}
            aria-hidden={i !== s.i}
            style={{ "--rel": i - s.i } as CSSProperties}
          >
            <div className="reno-slide-crop absolute inset-0 overflow-hidden">
              <div className="reno-slide-img absolute inset-y-0 -left-[14%] w-[128%]">
                <Image src={r.img} alt={r.caption} fill draggable={false} sizes="(min-width: 768px) 90vw, 150vw" className="object-cover" />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className={`${WRAP} mt-6 flex items-start justify-between gap-6 md:mt-8`}>
        <div className="relative min-h-[6.2rem] flex-1 md:min-h-[4rem]" style={{ ...SERIF, "--dir": s.dir, color: INK } as CSSProperties}>
          {s.prev >= 0 && (
            <p key={`o${s.prev}-${s.i}`} aria-hidden className={`reno-title-out absolute inset-x-0 top-0 ${title}`}>
              {WORK[s.prev].caption}
            </p>
          )}
          <p key={`i${s.i}`} aria-live="polite" className={`${s.prev >= 0 ? "reno-title-in" : ""} ${title}`}>
            {w.caption}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1 pt-1 md:mr-20 text-[16px] tabular-nums" style={{ color: INK }}>
          <span className="mr-3 hidden md:inline">
            {s.i + 1} of {n}
          </span>
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              aria-label={d < 0 ? "Previous room" : "Next room"}
              onClick={() => go(s.i + d)}
              className="reno-btn w-[52px] justify-center !p-0 text-[22px]"
              style={{ background: GREEN, color: "#F3ECE0" }}
            >
              <span aria-hidden>{d < 0 ? "←" : "→"}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

// Before/after you drag. Vertical swipes still scroll the page.
function Compare() {
  const [x, setX] = useState(46);
  const box = useRef<HTMLDivElement>(null);
  const on = useRef(false);
  const set = (cx: number) => {
    const r = box.current?.getBoundingClientRect();
    if (r) setX(Math.min(100, Math.max(0, ((cx - r.left) / r.width) * 100)));
  };
  return (
    <section style={{ background: GREEN, color: "#F3ECE0" }}>
      <div
        ref={box}
        className="relative h-[118vw] cursor-ew-resize touch-pan-y select-none overflow-hidden md:h-auto md:aspect-[16/9] md:max-h-[100svh] md:w-full"
        onPointerDown={(e) => {
          on.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          set(e.clientX);
        }}
        onPointerMove={(e) => on.current && set(e.clientX)}
        onPointerUp={() => (on.current = false)}
        onPointerCancel={() => (on.current = false)}
      >
        <Image src="/previews/renovation1.after.webp" alt="After: the same kitchen with dark oak cabinets and a long stone island" fill draggable={false} sizes="(min-width: 768px) 100vw, 210vw" className="object-cover object-[62%_50%]" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}>
          <Image src="/previews/renovation1.before.webp" alt="Before: the kitchen stripped to patched plaster and open studs" fill draggable={false} sizes="(min-width: 768px) 100vw, 210vw" className="object-cover object-[62%_50%]" />
        </div>
        <div className="absolute inset-y-0 w-[2px] -translate-x-1/2" style={{ left: `${x}%`, background: "#F3ECE0" }}>
          <span aria-hidden className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[15px] font-medium" style={{ background: GREEN, color: "#F3ECE0" }}>
            Drag
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(x)}
          onChange={(e) => setX(+e.target.value)}
          aria-label="Show more of the kitchen before or after"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 w-full opacity-0"
        />
      </div>
      <div className={`${WRAP} grid gap-10 pb-16 pt-12 md:grid-cols-12 md:gap-8 md:pb-0 md:pt-20`}>
        <div className="md:col-span-5">
          <h2 className={H2} style={SERIF}>
            <Lines lines={["Same walls.", "New rooms."]} />
          </h2>
          <p className="mt-6 max-w-[40ch] text-[18px] leading-[1.55]">
            The kitchen above came down to the studs and went back together in the same footprint. The bath got the same treatment: old pan and fittings out, a walk-in tile shower in.
          </p>
        </div>
        <div className="relative md:col-span-7 md:-mb-24">
          <DriftPhoto src="/previews/renovation2.after.webp" alt="After: walk-in tile shower with a recessed shelf and morning light" sizes="(min-width: 768px) 58vw, 100vw" travel={6} position="70% 50%" className="aspect-[4/3] w-full" />
          <figure className="absolute bottom-0 left-0 w-[40%] p-3 pb-2 md:-left-[16%] md:w-[38%]" style={{ background: GREEN }}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src="/previews/renovation2.before.webp" alt="Before: the old narrow shower" fill sizes="(min-width: 768px) 24vw, 40vw" className="object-cover object-[78%_50%]" />
            </div>
            <figcaption className="pt-2 text-[15px]">The bath before</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="scroll-mt-16 pb-4 pt-16 md:pb-6 md:pt-44">
      <div className="reno-mq mb-12 md:mb-20">
        <DemoMarquee terms={["Kitchens", "Bathrooms", "Additions", "Basements", "Whole-Home", "Trim & Carpentry"]} />
      </div>
      <div className={`${WRAP} grid gap-10 md:grid-cols-12 md:gap-x-12`}>
        <DriftPhoto src="/previews/renovation3.2.webp" alt="Walk-in shower in honed stone with sunlight across the wall" sizes="(min-width: 768px) 40vw, 100vw" travel={9} position="62% 50%" className="aspect-[4/5] w-full md:col-span-5 md:aspect-auto md:h-full" />
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 md:col-span-7 md:gap-y-12 md:py-6">
          {SERVICES.map((s) => (
            <div key={s.title}>
              <dt className="text-[clamp(1.75rem,2.5vw,2.5rem)] leading-[1.05] tracking-[-0.03em]" style={{ ...SERIF, color: INK }}>
                {s.title}
              </dt>
              <dd className="mt-3 max-w-[36ch] text-[17px] leading-[1.5]" style={{ color: "var(--d-body)" }}>
                {s.copy}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

// One plate opens to the full screen. The sky in the photo is the page colour,
// so the headline stays on clear ground the whole way.
function Opening() {
  return (
    <Pinned length={2.1} style={{ background: PLASTER }}>
      <div className="absolute inset-0" style={{ "--q": "min(1, var(--p) / 0.75)" } as CSSProperties}>
        <div
          className="absolute inset-0 top-[36%] overflow-hidden [--l:8%] [--t:14%] md:top-0 md:[--l:56%] md:[--t:16%]"
          style={{ clipPath: "inset(calc((1 - var(--q)) * var(--t)) calc((1 - var(--q)) * 6%) calc((1 - var(--q)) * 12%) calc((1 - var(--q)) * var(--l)))" }}
        >
          <div className="absolute inset-0 origin-bottom-right" style={{ transform: "scale(calc(1.22 - var(--q) * 0.22))" }}>
            <Image src="/previews/renovation3.8.webp" alt="White cape house with a rebuilt second story and a screened porch" fill sizes="(min-width: 768px) 100vw, 160vw" className="object-cover object-[92%_100%]" />
          </div>
        </div>
        <h2 className="absolute left-5 top-[92px] text-[14.5vw] leading-[0.95] tracking-[-0.05em] md:left-12 md:top-[17svh] md:text-[min(7.4vw,15svh)]" style={{ ...SERIF, color: INK }}>
          <span className="block" style={{ transform: "translate3d(0, calc((1 - var(--q)) * 7vh), 0)" }}>Keep what’s</span>
          <span className="block" style={{ transform: "translate3d(0, calc((1 - var(--q)) * 9vh), 0)" }}>good. Rebuild</span>
          <span className="block" style={{ transform: "translate3d(0, calc((1 - var(--q)) * 11vh), 0)" }}>the rest.</span>
        </h2>
      </div>
    </Pinned>
  );
}

function Process() {
  return (
    <section id="process" className="scroll-mt-10 pb-16 pt-16 md:pb-28 md:pt-28" style={{ background: "var(--d-surface)" }}>
      <div className={WRAP}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className={H2} style={{ ...SERIF, color: INK }}>
            <Lines lines={["Here’s", "the order."]} />
          </h2>
          <p className="max-w-[38ch] text-[18px] leading-[1.55]" style={{ color: "var(--d-body)" }}>
            Old houses have good bones and bad surprises. We look for the surprises first, then give you a schedule you can plan around.
          </p>
        </div>
        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-0">
          {PROCESS.map((s, i) => (
            <li key={s.title} className="reno-step" style={{ "--i": i } as CSSProperties}>
              <p className="px-4 py-3 text-[17px] font-medium tabular-nums" style={{ background: GREEN, color: "#F3ECE0" }}>
                {s.duration}
              </p>
              <h3 className="mt-5 text-[clamp(2rem,3vw,3rem)] leading-[1] tracking-[-0.035em]" style={{ ...SERIF, color: INK }}>
                {s.title}
              </h3>
              <p className="mt-3 max-w-[30ch] text-[17px] leading-[1.5] lg:pr-6" style={{ color: "var(--d-body)" }}>
                {s.what}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function WhyAndAnswers() {
  return (
    <section className="py-16 md:py-28">
      <div className={`${WRAP} grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-24`}>
        <div>
          <h2 className="text-[clamp(2.3rem,4.4vw,4.4rem)] leading-[1] tracking-[-0.04em]" style={{ ...SERIF, color: INK }}>
            Why people call us first
          </h2>
          <ul className="mt-9 space-y-6">
            {PROPS.map((p) => (
              <li key={p.title} className="max-w-[46ch] text-[18px] leading-[1.5]" style={{ color: "var(--d-body)" }}>
                <strong className="font-semibold" style={{ color: INK }}>
                  {p.title}.
                </strong>{" "}
                {p.copy}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-[clamp(2.3rem,4.4vw,4.4rem)] leading-[1] tracking-[-0.04em]" style={{ ...SERIF, color: INK }}>
            Before you sign
          </h2>
          <div className="mt-7">
            {FAQ.map((f, i) => (
              <details key={f.q} name="reno-faq" open={i === 0} style={{ borderBottom: "1px solid var(--d-line)" }}>
                <summary className="flex min-h-[60px] items-center justify-between gap-6 py-3 text-[clamp(1.25rem,1.6vw,1.5rem)] leading-[1.2] tracking-[-0.015em]" style={{ fontFamily: "var(--font-fraunces)", color: INK }}>
                  {f.q}
                  <span aria-hidden className="x text-[28px] leading-none" style={{ color: GREEN }}>
                    +
                  </span>
                </summary>
                <p className="max-w-[58ch] pb-6 text-[17px] leading-[1.55]" style={{ color: "var(--d-body)" }}>
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactBlock() {
  return (
    <section id="contact" className="relative overflow-hidden" style={{ background: "#E7DAC3", color: INK }}>
      <DriftPhoto src="/previews/renovation3.9.webp" alt="House in dark vertical cedar siding with new windows" sizes="(min-width: 768px) 100vw, 130vw" travel={5} position="100% 60%" className="!absolute inset-x-0 bottom-0 h-[92vw] md:inset-0 md:h-full" />
      <div className={`${WRAP} relative flex min-h-[100svh] flex-col justify-between pb-[74vw] pt-20 md:pb-12 md:pt-28`}>
        <div>
          <h2 className={H2} style={SERIF}>
            <Lines lines={["Let’s walk", "the house."]} />
          </h2>
          <a href={TEL} className="mt-8 inline-block text-[clamp(2.1rem,4.2vw,4rem)] leading-[1.1] tracking-[-0.035em] underline decoration-1 underline-offset-[0.14em]" style={SERIF}>
            {PHONE}
          </a>
          <p className="mt-6 max-w-[30ch] text-[18px] leading-[1.5]">Free in-home estimate. Call or text and we usually reply the same day. No hard sell.</p>
          <p className="mt-5 text-[17px] leading-[1.6]">
            <a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
              {EMAIL}
            </a>
            <br />
            North Shore, Long Island, NY
            <br />
            Mon–Sat, 7am–6pm
          </p>
          <p className="mt-8 hidden max-w-[40ch] text-[15px] md:block">{NAME} A sample site for a made-up business.</p>
        </div>
      </div>
      <p className="relative px-5 py-4 text-[15px] md:hidden" style={{ background: PLASTER }}>
        {NAME} A sample site for a made-up business.
      </p>
    </section>
  );
}

export function RenovationDemo({ tier = "basic" }: { tier?: Tier }) {
  const premium = tier === "premium";
  return (
    <DemoShell accent={GREEN} theme={THEME}>
      <style>{CSS}</style>
      <div className="reno relative">
        <Nav light={premium} />
        {premium ? (
          <div style={DARK}>
            <RenovationScrollHero />
          </div>
        ) : (
          <Hero />
        )}
        <About />
        <Rooms />
        <Compare />
        <Services />
        <Opening />
        <Process />
        <WhyAndAnswers />
        <ContactBlock />
      </div>
      <MobileStickyCta phone={PHONE} bookLabel="Get a quote" contactId="contact" />
      <VilasCredit />
    </DemoShell>
  );
}
