"use client";

// Style demo: "Stone & Sage Landscapes", a quiet landscape-architecture site.
// Pale stone by day, blue-green night after the signature scene: one patio,
// photographed twice from the same spot, taken from late sun to lamplight by
// the scroll (sky first, then the garden, then the lights one group at a
// time). A sample brand, not a client.

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ANCHOR_SCROLL_CLASS, DemoMarquee, DemoShell, type DemoTheme, MobileStickyCta, VilasCredit } from "./system";
import { DriftPhoto, Lines, Pinned } from "./motion";
import { RenovationScrollHero } from "./RenovationScrollHero";
import type { Tier } from "./VilasDemoBar";

const ACCENT = "#23474C"; // deep blue-green, from the shaded bluestone

const THEME: DemoTheme = {
  bg: "#E3E5E0", // pale stone, a touch cool
  surface: "#EFF0EC",
  fg: "#13242A",
  body: "#3B4B50",
  muted: "#566569",
  line: "#C6CBC6",
  accent: ACCENT,
  onAccent: "#F1F2EE",
  font: "var(--font-inter)",
  display: "var(--font-playfair)",
  radius: "0px",
};

// After the signature scene the page stays in the dark with the lamps on.
const NIGHT = {
  "--d-bg": "#0C1B22",
  "--d-surface": "#132730",
  "--d-fg": "#EEF0EA",
  "--d-body": "#BBC7C8",
  "--d-muted": "#91A2A5",
  "--d-line": "#28404A",
  "--d-accent": "#F0B35C",
  "--d-onaccent": "#12211F",
  background: "var(--d-bg)",
  color: "var(--d-body)",
} as CSSProperties;

const PHONE = "(516) 555-0123";
const TEL = `tel:+1${PHONE.replace(/\D/g, "")}`;
const EMAIL = "hello@stoneandsage.demo";
const NAME = "Stone & Sage Landscapes";

const SERVICES = [
  { title: "Design", copy: "A measured plan for the whole property, from planting and stone to lighting and grading, worked out before anything gets dug." },
  { title: "Patios & walkways", copy: "Bluestone, pavers, and gravel laid on a base built to outlast freeze-thaw seasons, so it still looks right ten years in." },
  { title: "Retaining walls", copy: "Engineered to hold the grade and drain right, so the wall is still plumb a decade out." },
  { title: "Garden & planting", copy: "Native and seasonal plantings picked for your light and soil, set to fill in fast and hold up through a real Long Island winter." },
  { title: "Maintenance", copy: "Seasonal care by the people who built it, so year five looks better than year one." },
  { title: "Custom features", copy: "Fire pits, pergolas, outdoor kitchens, water. The pieces that turn a yard into a place you sit." },
];

const PROCESS = [
  { title: "Design", what: "We walk the property, take measurements, and draw a plan you can see before anything's dug.", duration: "2–3 weeks" },
  { title: "Build", what: "Grading, drainage, stone, and structure: the base you can't see, done right first.", duration: "2–6 weeks" },
  { title: "Grow", what: "Planting, then seasonal care by the same crew, so it fills in and keeps looking right.", duration: "Ongoing" },
];

const PROJECTS = [
  { name: "Bayside bluestone terrace", town: "Port Washington", scope: "Patios" },
  { name: "Tiered retaining wall & steps", town: "Huntington", scope: "Walls" },
  { name: "Native meadow front yard", town: "Northport", scope: "Gardens" },
  { name: "Low-voltage path & garden lighting", town: "North Shore", scope: "Lighting" },
  { name: "Sunken fire pit & seating wall", town: "Cold Spring Harbor", scope: "Fire pits" },
  { name: "Pool surround in bluestone", town: "Huntington", scope: "Patios" },
  { name: "Pollinator border & gravel garden", town: "North Shore", scope: "Gardens" },
  { name: "Uplit specimen trees & façade wash", town: "North Shore", scope: "Lighting" },
  { name: "Dry-stack stone wall & planted terrace", town: "North Shore", scope: "Walls" },
];

const FAQ = [
  { q: "What areas do you serve?", a: "The North Shore of Long Island: Huntington, Northport, Port Washington, Cold Spring Harbor, and nearby towns." },
  { q: "Do you do design and build, or just one?", a: "Both, and we prefer to do both. When the crew that builds it drew it, far less gets lost between the plan and the ground." },
  { q: "Do you install landscape lighting?", a: "Yes, low-voltage path, uplighting, and fixtures for fire and water features. It's the part of a project most people underestimate, and the part you enjoy most after dark." },
  { q: "How long does a project take?", a: "A patio is usually a couple of weeks; a full property runs a season. We give you a real schedule before we start." },
  { q: "Do you give free estimates?", a: "Yes. We walk the property, talk through what you want, and put a written number in front of you. No pressure." },
  { q: "Do you maintain what you build?", a: "We do, and we'd rather. Seasonal care by the people who built it keeps it looking right for years." },
];

// One photo per kind of work; the project rows pick theirs by scope.
const SCOPE_PHOTOS = [
  { scope: "Patios", src: "/demos/landscaping/patio-day.webp", alt: "Bluestone patio with a round stone fire pit in late sun", pos: "26% 80%" },
  { scope: "Walls", src: "/demos/landscaping/hero-patio.webp", alt: "Low stone garden wall seen between two pale piers", pos: "50% 60%" },
  { scope: "Gardens", src: "/demos/landscaping/patio-day.webp", alt: "Feather grasses and hydrangeas planted behind a stone wall", pos: "94% 50%" },
  { scope: "Lighting", src: "/demos/landscaping/garden-night.webp", alt: "Path and step lighting around clipped shrubs at dusk", pos: "50% 60%" },
  { scope: "Fire pits", src: "/demos/landscaping/patio-night.webp", alt: "Lit fire pit and curved stone seat wall after dark", pos: "52% 70%" },
];

const NAV = [
  ["Studio", "#about"],
  ["Services", "#services"],
  ["After dark", "#after-dark"],
  ["Projects", "#work"],
] as const;

const DISPLAY: CSSProperties = { fontFamily: "var(--d-display)", color: "var(--d-fg)", fontWeight: 400 };
const FOCUS = "outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

const LS_CSS = `
@property --lsq { syntax: "<number>"; inherits: true; initial-value: 0; }
.ls-h { letter-spacing: -0.028em; line-height: 0.98; text-wrap: balance; }
@keyframes ls-settle { from { transform: scale(1.09); } }
.ls-settle { animation: ls-settle 1900ms cubic-bezier(.16,1,.3,1) both; }

/* the patio: one box that always covers the stage at 16:9, so the masks below
   stay glued to the real lamps in the photo at any screen shape */
.ls-stage { --lsq: var(--p); }
.ls-stage[data-ease="true"] { transition: --lsq 1100ms cubic-bezier(.76,0,.24,1); }
.ls-frame {
  --a: clamp(0, calc(var(--lsq) * 4.5), 1);
  --in: calc(1 - var(--a));
  clip-path: inset(calc(var(--in) * 15svh) calc(var(--in) * 11vw) calc(var(--in) * 11svh) calc(var(--in) * 11vw));
}
.ls-cover {
  position: absolute; top: 50%; left: 50%;
  width: max(100vw, 177.78svh); height: max(100svh, 56.25vw);
  transform: translate(calc(-50% + var(--ls-x, 0px)), -50%) scale(calc(1.1 - var(--lsq) * 0.1));
}
.ls-cover > * { position: absolute; inset: 0; }
.ls-sky { opacity: clamp(0, calc((var(--lsq) - .28) * 5.5), 1); -webkit-mask-image: linear-gradient(#000 22%, transparent 52%); mask-image: linear-gradient(#000 22%, transparent 52%); }
.ls-dusk { opacity: clamp(0, calc((var(--lsq) - .38) * 6), 1); filter: brightness(.86) saturate(.8); }
.ls-path { opacity: clamp(0, calc((var(--lsq) - .56) * 16), 1);
  -webkit-mask-image: radial-gradient(ellipse 34% 30% at 14% 72%, #000 40%, transparent), radial-gradient(ellipse 22% 20% at 53% 95%, #000 40%, transparent);
  mask-image: radial-gradient(ellipse 34% 30% at 14% 72%, #000 40%, transparent), radial-gradient(ellipse 22% 20% at 53% 95%, #000 40%, transparent); }
.ls-fire { opacity: clamp(0, calc((var(--lsq) - .63) * 16), 1);
  -webkit-mask-image: radial-gradient(ellipse 24% 24% at 50% 60%, #000 35%, transparent);
  mask-image: radial-gradient(ellipse 24% 24% at 50% 60%, #000 35%, transparent); }
.ls-all { opacity: clamp(0, calc((var(--lsq) - .7) * 9), 1); }
.ls-nightfall { opacity: clamp(0, calc((var(--lsq) - .3) * 4), 1); }
.ls-day-text .ls-up { transform: translateY(calc(clamp(0, (var(--lsq) - .36) * 9, 1) * -140%)); }
.ls-night-text .ls-up { transform: translateY(calc((1 - clamp(0, (var(--lsq) - .6) * 9, 1)) * 140%)); }
.ls-night-fade { opacity: clamp(0, calc((var(--lsq) - .78) * 9), 1); }
.ls-knob { transform: translateX(calc(clamp(0, (var(--lsq) - .45) * 6, 1) * 100%)); }
.ls-shift { transform: translate(calc(var(--in2) * 8vw), calc(var(--in2) * -9svh)); --in2: calc(1 - clamp(0, var(--lsq) * 4.5, 1)); }
@media (max-width: 767px) {
  .ls-cover { --ls-x: 6svh; }
  .ls-frame { clip-path: inset(calc(var(--in) * 13svh) calc(var(--in) * 5vw) calc(var(--in) * 9svh) calc(var(--in) * 5vw)); }
  .ls-shift { transform: translate(calc(var(--in2) * 4vw), calc(var(--in2) * -7svh)); }
}

@media (min-width: 768px) { .ls-steps { --step: 1; } }
.ls-mq .d-marquee-mask { border: 0 !important; padding: 0; }
.ls-mq .d-marquee-track span span span:first-child { font-family: var(--d-display); font-style: italic; font-size: clamp(34px, 4.6vw, 68px); color: var(--d-fg) !important; letter-spacing: -.02em; padding-inline: .45em; }
.ls-mq .d-marquee-track span span span:last-child { font-size: 9px; }

.ls-shot { position: absolute; inset: 0; clip-path: inset(100% 0 0 0); z-index: 0; }
.ls-shot[data-s="prev"] { clip-path: inset(0); z-index: 1; }
.ls-shot[data-s="cur"] { clip-path: inset(0); z-index: 2; transition: clip-path 950ms cubic-bezier(.76,0,.24,1); }
.ls-shot img { transform: scale(1.12); }
.ls-shot[data-s="cur"] img { transform: none; transition: transform 1300ms cubic-bezier(.16,1,.3,1); }
.ls-row { transition: opacity 400ms ease; }
.ls-row[data-on="false"] { opacity: .64; }
.ls-btn { transition: background-color 200ms ease, color 200ms ease, transform 160ms ease; }
@media (hover: hover) { .ls-link:hover { text-decoration: underline; text-underline-offset: 6px; text-decoration-thickness: 1px; } }
@media (prefers-reduced-motion: reduce) {
  .ls-settle { animation: none; }
  .ls-stage[data-ease="true"], .ls-shot, .ls-shot img, .ls-row { transition: none !important; }
}
`;

function Cta({ href, children, tone = "solid" }: { href: string; children: ReactNode; tone?: "solid" | "light" }) {
  return (
    <a
      href={href}
      className={`ls-btn d-press inline-flex min-h-[52px] items-center justify-center whitespace-nowrap px-7 text-[16px] font-medium ${FOCUS}`}
      style={
        tone === "light"
          ? { background: "#F1F2EE", color: "#13242A" }
          : { background: "var(--d-accent)", color: "var(--d-onaccent)" }
      }
    >
      {children}
    </a>
  );
}

function Nav({ over }: { over: boolean }) {
  return (
    <header
      className={`${over ? "absolute inset-x-0 top-0" : "relative"} z-40 px-5 pb-10 pt-[76px] md:px-12`}
      style={
        over
          ? { color: "#F4F5F0", background: "linear-gradient(180deg, rgba(9,22,28,.62) 30%, transparent)" }
          : { color: "var(--d-fg)", paddingBottom: 20 }
      }
    >
      <div className="flex items-center justify-between gap-6">
        <a href="#home" className={`flex min-h-[44px] items-center gap-4 ${FOCUS}`}>
          <span className="flex flex-col gap-x-4 gap-y-1 sm:flex-row sm:items-baseline">
            <span className="text-[21px] leading-[1.05] md:text-[25px]" style={{ fontFamily: "var(--d-display)" }}>
              {NAME}
            </span>
            <span className="whitespace-nowrap text-[13px] leading-none opacity-85">Demo build</span>
          </span>
        </a>
        <nav aria-label="Section" className="hidden gap-9 text-[15px] lg:flex">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className={`ls-link py-3 ${FOCUS}`}>
              {label}
            </a>
          ))}
        </nav>
        <a href={TEL} className={`ls-link shrink-0 py-3 text-[15px] tabular-nums ${FOCUS}`}>
          <span className="sm:hidden">Call us</span>
          <span className="hidden sm:inline">{PHONE}</span>
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[620px] w-full overflow-hidden" style={{ color: "#F6F7F2" }}>
      <div className="ls-settle absolute inset-0">
        <DriftPhoto
          src="/demos/landscaping/patio-day.webp"
          alt="Bluestone patio with a round fire pit and curved seat wall behind a shingled house in late sun"
          priority
          sizes="(min-width: 768px) 100vw, 180vh"
          travel={5}
          position="36% 60%"
          className="h-full w-full"
        />
      </div>
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[54%]"
        style={{ background: "linear-gradient(0deg, rgba(8,22,26,.76) 0%, rgba(8,22,26,.5) 45%, transparent)" }}
      />
      <div className="absolute inset-x-0 bottom-0 flex flex-col px-5 pb-9 md:px-12 md:pb-11 xl:block">
        <h1 className="ls-h text-[clamp(54px,8.9vw,150px)] md:flex md:flex-col" style={{ ...DISPLAY, color: "inherit" }}>
          <Lines load delay={250} lines={["Built to be lived in."]} />
          <em className="md:mt-[0.1em] md:self-end xl:mr-16">
            <Lines load delay={400} lines={["Built to stay."]} />
          </em>
        </h1>
        <div className="mt-7 flex flex-col items-start gap-6 xl:absolute xl:bottom-11 xl:left-12 xl:mt-0 xl:w-[36vw] xl:max-w-[420px] xl:gap-4">
          <p className="max-w-[40ch] pr-10 text-[16px] leading-[1.55] md:pr-0 md:text-[17px]">
            We design the whole property, build it, then look after it. One crew on the North Shore.
          </p>
          <Cta href="#contact" tone="light">
            Book a consultation
          </Cta>
        </div>
      </div>
    </section>
  );
}

function Studio() {
  return (
    <section id="about" className={`grid gap-12 px-5 pt-20 md:grid-cols-12 md:gap-8 md:px-12 md:pt-24 ${ANCHOR_SCROLL_CLASS}`}>
      <div className="flex flex-col justify-between gap-12 md:col-span-6 md:pb-4">
        <h2 className="ls-h text-[clamp(38px,4.7vw,76px)]" style={{ ...DISPLAY, lineHeight: 1.06 }}>
          Most yards get passed between a designer, a mason and a landscaper who never talk. The seams show.
        </h2>
        <div className="grid gap-8 md:max-w-[560px]">
          <p className="text-[18px] leading-[1.65] md:text-[20px]">
            Stone & Sage draws it, builds it and maintains it with our own people, so the property reads like it was
            planned by one hand.
          </p>
          <p className="text-[16px] leading-[1.75]" style={{ color: "var(--d-fg)" }}>
            Design through maintenance. Our own crew, no subs.
            <br />
            Licensed and insured. Free consultations.
          </p>
        </div>
      </div>
      <DriftPhoto
        src="/demos/landscaping/hero-patio.webp"
        alt="Garden wall and bluestone path framed between two pale stone piers in golden light"
        sizes="(min-width: 768px) 100vw, 230vw"
        className="-mx-5 aspect-[4/5] md:col-span-6 md:mx-0 md:-mr-12 md:aspect-auto md:h-[76svh]"
        travel={8}
      />
    </section>
  );
}

function Services() {
  return (
    <section id="services" className={`px-5 pb-10 pt-20 md:px-12 md:pb-10 md:pt-24 ${ANCHOR_SCROLL_CLASS}`}>
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <div>
            <DriftPhoto
              src="/previews/firstLandscapingImage.webp"
              alt="One of the crew wheeling a barrow across a lawn"
              sizes="(min-width: 768px) 33vw, 100vw"
              className="aspect-[5/4] md:aspect-[5/6]"
              position="42% 50%"
              travel={6}
            />
            <p className="mt-4 text-[15px] leading-[1.6]">The people who draw it are the people who dig it.</p>
          </div>
        </div>
        <ul className="grid content-between gap-7 md:col-span-8 md:gap-y-10 md:grid-cols-2 md:gap-x-10 md:pl-8">
          {SERVICES.map((s) => (
            <li key={s.title}>
              <h3 className="ls-h text-[clamp(32px,3vw,48px)]" style={DISPLAY}>
                <Lines lines={[s.title]} />
              </h3>
              <p className="mt-2 max-w-[40ch] md:mt-4 text-[16px] leading-[1.65]">{s.copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ── Signature: the same patio, day into night. Scroll drives --p; the Day /
// After dark buttons take over --lsq until the visitor scrolls again.
function DayToNight() {
  const [mode, setMode] = useState<"day" | "night" | null>(null);
  const [ease, setEase] = useState(false);
  const timer = useRef(0);

  const go = (m: "day" | "night" | null) => {
    setEase(true);
    setMode(m);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setEase(false), 1150);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (!mode) return;
    const y = window.scrollY;
    const onScroll = () => {
      if (Math.abs(window.scrollY - y) > 60) go(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mode]);

  const night = "/demos/landscaping/patio-night.webp";
  const layer = (cls: string, alt = "") => (
    <div className={cls} aria-hidden={alt ? undefined : true}>
      <Image src={night} alt={alt} fill sizes="(min-width: 768px) 110vw, 180vh" className="object-cover" />
    </div>
  );

  return (
    <Pinned id="after-dark" length={2.9}>
      <div
        className="ls-stage relative h-full w-full"
        data-ease={ease}
        style={mode ? ({ "--lsq": mode === "day" ? 0.27 : 1 } as CSSProperties) : undefined}
      >
        <div aria-hidden className="ls-nightfall absolute inset-0" style={{ background: "#0C1B22" }} />
        <div className="ls-frame absolute inset-0 overflow-hidden">
          <div className="ls-cover">
            <div>
              <Image
                src="/demos/landscaping/patio-day.webp"
                alt="The patio in late afternoon sun"
                fill
                sizes="(min-width: 768px) 110vw, 180vh"
                className="object-cover"
              />
            </div>
            {layer("ls-sky")}
            {layer("ls-dusk")}
            {layer("ls-path")}
            {layer("ls-fire")}
            {layer("ls-all", "The same patio after dark, with path lights, wall lights and the fire pit lit")}
          </div>
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-[58%]"
            style={{ background: "linear-gradient(0deg, rgba(7,18,24,.8) 0%, rgba(7,18,24,.5) 45%, transparent)" }}
          />
        </div>
        <div
          className="ls-shift absolute inset-x-0 bottom-0 px-5 pb-24 md:px-12 md:pb-12"
          style={{ color: "#F6F7F2" }}
        >
          <h2 className="ls-h grid text-[clamp(50px,8vw,128px)]" style={{ ...DISPLAY, color: "inherit" }}>
            <span className="ls-day-text self-end [grid-area:1/1]">
              <span className="dm-mask">
                <span className="ls-up block">Same patio.</span>
              </span>
            </span>
            <span className="ls-night-text self-end [grid-area:1/1]">
              <span className="dm-mask">
                <span className="ls-up block">After the sun</span>
              </span>
              <span className="dm-mask">
                <span className="ls-up block">goes down.</span>
              </span>
            </span>
          </h2>
          <div className="mt-6 flex flex-col gap-5 md:mt-8 md:flex-row md:items-center md:gap-10">
            <div
              role="group"
              aria-label="Time of day"
              className="relative grid w-[264px] shrink-0 grid-cols-2 text-[16px] font-medium"
              style={{ background: "#0C1B22" }}
            >
              <span aria-hidden className="ls-knob absolute inset-y-0 left-0 w-1/2 border-2" style={{ borderColor: "#F0B35C" }} />
              {(["day", "night"] as const).map((m) => (
                <button key={m} type="button" onClick={() => go(m)} className={`relative min-h-[52px] ${FOCUS}`}>
                  {m === "day" ? "Day" : "After dark"}
                </button>
              ))}
            </div>
            <p className="ls-night-fade max-w-[50ch] text-[16px] leading-[1.55] md:text-[17px]">
              Path lights, uplights and the fire come on. We design the night view alongside the day one, because it&apos;s
              usually the one you sit in.
            </p>
          </div>
        </div>
      </div>
    </Pinned>
  );
}

function Process() {
  return (
    <section className="px-5 pb-20 pt-14 md:px-12 md:pb-12 md:pt-14">
      <div className="ls-mq -mx-5 md:-mx-12">
        <DemoMarquee terms={["Patios", "Retaining Walls", "Gardens", "Lighting", "Fire Pits"]} />
      </div>
      <div className="mx-auto mt-12 max-w-[1280px] md:mt-16">
        <DriftPhoto
          src="/demos/landscaping/garden-dusk.webp"
          alt="Bluestone patio at blue hour with a lit fire pit, path lights and a curved stone wall"
          sizes="(min-width: 768px) 1280px, 230vw"
          className="-mx-5 aspect-[4/5] md:mx-0 md:aspect-[16/8]"
          travel={5}
        />
        <ol className="ls-steps grid gap-12 md:-mt-24 md:grid-cols-3 md:gap-0">
          {PROCESS.map((p, i) => (
            <li
              key={p.title}
              className="relative pt-10 md:px-10 md:pb-4 md:pt-10"
              style={{ marginTop: `calc(var(--step, 0) * ${i * 56}px)`, background: "var(--d-bg)" }}
            >
              <h3 className="ls-h text-[clamp(56px,6vw,96px)]" style={DISPLAY}>
                <Lines lines={[p.title]} />
              </h3>
              <p className="mt-4 text-[17px]" style={{ color: "var(--d-accent)" }}>
                {p.duration}
              </p>
              <p className="mt-3 max-w-[36ch] text-[17px] leading-[1.65]">{p.what}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ── Projects: the row in the middle of the screen (or under the pointer) sets
// the photo beside the list.
function Projects() {
  const [{ cur, prev }, setShot] = useState({ cur: 0, prev: -1 });
  const listRef = useRef<HTMLUListElement>(null);
  const activate = (i: number) => setShot((s) => (s.cur === i ? s : { cur: i, prev: s.cur }));

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) activate(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-62% 0px -37% 0px" },
    );
    for (const li of Array.from(list.children)) io.observe(li);
    return () => io.disconnect();
  }, []);

  const shotOf = (i: number) => (i < 0 ? "" : PROJECTS[i].scope);
  const curScope = shotOf(cur);
  const prevScope = shotOf(prev);

  return (
    <section id="work" className={`grid md:grid-cols-12 ${ANCHOR_SCROLL_CLASS}`}>
      <div className="sticky top-0 z-10 h-[46svh] overflow-hidden md:order-2 md:col-span-5 md:h-[100svh]">
        {SCOPE_PHOTOS.map((ph) => (
          <div
            key={ph.scope}
            className="ls-shot"
            data-s={ph.scope === curScope ? "cur" : ph.scope === prevScope ? "prev" : "off"}
            aria-hidden={ph.scope !== curScope}
          >
            <Image
              src={ph.src}
              alt={ph.alt}
              fill
              sizes="(min-width: 768px) 80vw, 180vw"
              className="object-cover"
              style={{ objectPosition: ph.pos }}
            />
          </div>
        ))}
      </div>
      <div className="px-5 pb-8 pt-12 md:order-1 md:col-span-7 md:px-12 md:pb-16 md:pt-24">
        <h2 className="text-[17px]" style={{ color: "var(--d-accent)" }}>
          Nine projects around the North Shore
        </h2>
        <ul ref={listRef} className="mt-6">
          {PROJECTS.map((p, i) => (
            <li
              key={p.name}
              data-i={i}
              data-on={i === cur}
              onPointerEnter={(e) => e.pointerType === "mouse" && activate(i)}
              className="ls-row py-3"
            >
              <p className="ls-h text-[clamp(27px,3vw,50px)]" style={{ ...DISPLAY, lineHeight: 1.04 }}>
                {p.name}
              </p>
              <p className="mt-2 text-[16px]">
                {p.town}, {p.scope.toLowerCase()}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section className="px-5 py-20 md:px-12 md:py-20" style={{ background: "var(--d-surface)" }}>
      <h2 className="ls-h text-[clamp(42px,5.4vw,84px)]" style={DISPLAY}>
        <Lines lines={["What neighbors ask us"]} />
      </h2>
      <dl className="mt-12 grid gap-x-12 gap-y-7 md:mt-12 md:grid-cols-3 md:gap-y-12">
        {FAQ.map((f) => (
          <div key={f.q}>
            <dt className="text-[23px] leading-[1.2]" style={DISPLAY}>
              {f.q}
            </dt>
            <dd className="mt-3 text-[16px] leading-[1.65]">{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function ContactClose() {
  return (
    <section id="contact" className={`px-5 pb-16 pt-20 md:px-12 md:pb-12 md:pt-24 ${ANCHOR_SCROLL_CLASS}`}>
      <h2 className="ls-h text-[clamp(54px,9.2vw,152px)]" style={DISPLAY}>
        <Lines lines={["Walk the property", <em key="w">with us.</em>]} />
      </h2>
      <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-8">
        <p className="max-w-[44ch] text-[18px] leading-[1.65] md:col-span-5">
          Consultations are free and run about an hour. You&apos;ll leave with a clear sense of what the land wants to be,
          whether or not you build with us.
        </p>
        <div className="flex flex-col items-start gap-4 md:col-span-7 md:col-start-7">
          <Cta href={TEL}>Book a consultation</Cta>
          <a href={TEL} className={`ls-link mt-3 text-[clamp(36px,4.6vw,72px)] leading-none tabular-nums ${FOCUS}`} style={DISPLAY}>
            {PHONE}
          </a>
          <a href={`mailto:${EMAIL}`} className={`ls-link py-2 text-[19px] ${FOCUS}`} style={{ color: "var(--d-fg)" }}>
            {EMAIL}
          </a>
        </div>
      </div>
      <footer className="mt-20 flex flex-col gap-5 text-[15px] leading-[1.6] md:mt-20 md:flex-row md:justify-between md:pr-16">
        <p>
          {NAME}. North Shore, Long Island, NY.
          <br />
          Mon to Sat, 7am to 6pm. Licensed and insured.
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-7">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className={`ls-link inline-flex min-h-[44px] items-center ${FOCUS}`}>
              {label}
            </a>
          ))}
        </nav>
      </footer>
    </section>
  );
}

export function LandscapingDemo({ tier = "basic" }: { tier?: Tier }) {
  return (
    <DemoShell accent={ACCENT} theme={THEME}>
      <style>{LS_CSS}</style>
      {tier === "premium" ? (
        // Scroll-scrubbed video hero, in the night palette so its scrim is dark.
        <div style={NIGHT}>
          <Nav over={false} />
          <RenovationScrollHero
            videoSrc="/videos/landscaping-hero.mp4"
            posterSrc="/videos/landscaping-hero-poster.jpg"
            eyebrow="Landscape design & build · North Shore"
            line1="Built to be lived in."
            line2="Built to stay."
            subline="We design the whole property, build it, then look after it. Stone, planting, lighting and water, from one crew."
            cta="Book a consultation"
          />
        </div>
      ) : (
        <>
          <Nav over />
          <Hero />
        </>
      )}
      <Studio />
      <Services />
      <DayToNight />
      <div style={NIGHT}>
        <Process />
        <Projects />
        <Questions />
        <ContactClose />
        <MobileStickyCta phone={PHONE} bookLabel="Book a consult" contactId="contact" />
      </div>
      <VilasCredit />
    </DemoShell>
  );
}
