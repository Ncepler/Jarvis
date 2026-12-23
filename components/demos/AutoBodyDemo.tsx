"use client";

// Style demo: "Apex Collision", a collision shop. Pale cool grey page, near-black
// ink, one signal orange. In the hero the headline passes behind the car; the signature is the pinned wipe from
// the wreck to the finished car. Sample brand, not a client.

import Image from "next/image";
import { useState, type CSSProperties, type ReactNode } from "react";
import { DemoMarquee, DemoShell, type DemoTheme, MobileStickyCta, VilasCredit } from "./system";
import { Drift, DriftPhoto, Lines, Pinned } from "./motion";
import { AutoBodyScrollHero } from "./AutoBodyScrollHero";
import type { Tier } from "./VilasDemoBar";

const ACCENT = "#FF4A12";
const INK = "#111416";

const THEME: DemoTheme = {
  bg: "#E8EBED",
  surface: "#F8F9F9",
  fg: INK,
  body: "#3A4147",
  muted: "#59626A",
  line: "#C6CCD0",
  accent: ACCENT,
  onAccent: INK,
  font: "var(--font-tight)",
  radius: "0px",
};

// The premium video hero was drawn for a dark page, so it keeps dark tokens.
const DARK = {
  "--d-bg": "#0E1113",
  "--d-fg": "#F6F7F7",
  "--d-body": "#C9CFD3",
  "--d-muted": "#A3ABB1",
  "--d-line": "#4A5259",
  background: "var(--d-bg)",
} as CSSProperties;

const NAME = "Apex Collision";
const PHONE = "(516) 555-0143";
const TEL = "tel:5165550143";
const EMAIL = "hello@apexcollision.demo";

const SERVICES = [
  { panel: "Bumper", title: "Collision repair", copy: "Crumpled bumpers and crossmembers straightened or replaced, then refit to factory gaps." },
  { panel: "Fender", title: "Dent removal (PDR)", copy: "Dings and creases massaged out. No filler and no respray when the paint is intact." },
  { panel: "Windshield", title: "Glass & calibration", copy: "Glass replaced and sensors recalibrated, so lane-keep and braking read true." },
  { panel: "Door", title: "Painting & refinishing", copy: "Color-matched in a downdraft booth. The repair disappears into the panel." },
  { panel: "Quarter panel", title: "Frame straightening", copy: "Unibody pulled back to spec on a laser-measured frame rack." },
  { panel: "Finish", title: "Detailing & paint correction", copy: "Wash, clay, machine polish. It leaves looking better than it came in." },
];

// Order matters: the layout in RecentWork is set by position.
const WORK = [
  { tag: "Detail", caption: "Paint correction & ceramic finish", img: "/previews/car1.6.webp" },
  { tag: "Frame", caption: "Unibody pulled back to spec", img: "/previews/car1.4.webp" },
  { tag: "Glass", caption: "Windshield swap & ADAS recalibration", img: "/previews/car1.5.webp" },
  { tag: "Dent", caption: "Door crease pulled paintless (PDR)", img: "/previews/car1.3.webp" },
  { tag: "Collision", caption: "Front-end collision: bumper & hood rebuilt", img: "/previews/car1.1.webp" },
  { tag: "Paint", caption: "Full panel respray, color-matched", img: "/previews/car1.2.webp" },
];

const PAINTS = [
  { name: "Midnight Black", hex: "#15171A" },
  { name: "Storm Gray", hex: "#5A626B" },
  { name: "Silver Flake", hex: "#B9C0C7" },
  { name: "Apex Blue", hex: "#2FA8FF" },
  { name: "Carbon Red", hex: "#B5202A" },
  { name: "Sunset Orange", hex: "#FF5A2C" },
  { name: "British Green", hex: "#2E5D45" },
  { name: "Pearl White", hex: "#E7EAEC" },
];

const SIZES = [
  { label: "Sedan / Coupe", mult: 1 },
  { label: "SUV / Crossover", mult: 1.25 },
  { label: "Truck / Van", mult: 1.4 },
];
const AREAS = [
  { label: "Bumper", base: 600 },
  { label: "Door / Fender", base: 950 },
  { label: "Quarter panel", base: 1350 },
  { label: "Multiple panels", base: 2400 },
];
const SEVERITIES = [
  { label: "Minor", mult: 0.8 },
  { label: "Moderate", mult: 1.15 },
  { label: "Heavy", mult: 1.6 },
];
const fmt = (n: number) => "$" + (Math.round(n / 50) * 50).toLocaleString();

const SPECS = [
  { fig: "$0", label: "Written estimate", desc: "A real number on paper before any work starts." },
  { fig: "1", label: "Claim, handled", desc: "We deal with the adjuster and the paperwork, not you." },
  { fig: "∞", label: "Paint warranty", desc: "Our refinishing is guaranteed for as long as you own it." },
  { fig: "OEM", label: "Quality parts", desc: "Parts that match how the car left the factory." },
];

const FAQ = [
  { q: "What areas do you serve?", a: "All of Nassau County: Hicksville, Levittown, Bethpage, Plainview, Westbury, Syosset, and nearby towns." },
  { q: "Do you work with my insurance?", a: "Yes. We work with every major carrier, handle the claim directly with your adjuster, and keep you out of the back-and-forth." },
  { q: "Do you offer loaner cars?", a: "We keep a few loaners on hand and can help set up a rental through your claim. Ask when you drop the car off." },
  { q: "How long will my repair take?", a: "A bumper or small panel is usually a few days; heavier collision and frame work runs one to two weeks. You get a real timeline at drop-off." },
  { q: "Is your work guaranteed?", a: "Our paint and refinishing carry a lifetime warranty for as long as you own the vehicle, and body and structural repairs are guaranteed too." },
  { q: "Do you give free estimates?", a: "Always. Bring the car by or send photos and we'll write up a free estimate, no obligation." },
];

const WRAP = "mx-auto w-full max-w-[1520px] px-5 md:px-10";
const H2 = "font-semibold leading-[0.94] tracking-[-0.045em] text-[clamp(2.75rem,6.4vw,6.5rem)]";

const CSS = `
.apex a:focus-visible, .apex button:focus-visible { outline: 3px solid var(--d-fg); outline-offset: 3px; }
.apex-btn { display: inline-flex; min-height: 52px; align-items: center; padding: 0 clamp(1.05rem, 2vw, 1.6rem); font-size: 17px; font-weight: 600; letter-spacing: -0.01em; transition: background-color 200ms, color 200ms, transform 160ms cubic-bezier(.23,1,.32,1); }
.apex-btn:active { transform: scale(.97); }
@media (hover: hover) { .apex-solid:hover { background: ${INK} !important; color: #fff !important; } .apex-line:hover { background: ${INK}; color: #fff !important; } }
.apex-car { animation: apex-car 1.3s cubic-bezier(.16,1,.3,1) both; }
@keyframes apex-car { from { transform: translate3d(9%,0,0); } }
.apex-after { clip-path: polygon(0 0, calc(var(--w) * 1% + 3%) 0, calc(var(--w) * 1% - 3%) 100%, 0 100%); }
.apex-edge { clip-path: polygon(calc(var(--w) * 1% + 3%) 0, calc(var(--w) * 1% + 3.5%) 0, calc(var(--w) * 1% - 2.5%) 100%, calc(var(--w) * 1% - 3%) 100%); }
.apex-svc { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 420ms cubic-bezier(.16,1,.3,1); }
.apex-svc[data-open="true"] { grid-template-rows: 1fr; }
.apex-svc > div { overflow: hidden; }
.apex-paint { transition: background-color 700ms cubic-bezier(.76,0,.24,1), color 500ms; }
.apex-mq [role="marquee"] { border: 0 !important; padding-block: 1.1rem; }
.apex-mq .demo-mq span { color: ${INK} !important; font-weight: 600; letter-spacing: -0.03em; }
.apex-mq .demo-mq span[aria-hidden] { font-size: 10px; }
@media (min-width: 768px) { .apex-mq .demo-mq span:not([aria-hidden]) { font-size: 40px; } }
@media (prefers-reduced-motion: reduce) { .apex-car { animation: none; } .apex-svc, .apex-paint { transition: none; } }
`;

function Nav({ light }: { light?: boolean }) {
  return (
    <header className="absolute inset-x-0 top-0 z-40" style={{ color: light ? "#fff" : INK }}>
      <div className={`${WRAP} flex items-center justify-between gap-6 pt-[72px]`}>
        <a href="#home" className="flex min-h-11 items-center gap-3 text-[20px] font-bold tracking-[-0.03em]">
          {NAME}
          <span className="text-[13px] font-medium tracking-normal opacity-75">Demo site</span>
        </a>
        <nav aria-label="Sections" className="hidden gap-9 text-[16px] font-medium lg:flex">
          {[["Services", "#services"], ["Paint", "#paint"], ["Work", "#work"], ["Estimate", "#estimate"], ["Contact", "#contact"]].map(([l, h]) => (
            <a key={h} href={h} className="py-3 underline-offset-[6px] hover:underline">
              {l}
            </a>
          ))}
        </nav>
        <a href={TEL} className="flex min-h-11 items-center text-[16px] font-semibold tabular-nums">
          <span className="hidden sm:inline">{PHONE}</span>
          <span className="sm:hidden">Call us</span>
        </a>
      </div>
    </header>
  );
}

// Two copies of one photo. The lower one is multiplied so its wall disappears
// into the page and only the shadow stays; the upper one is the car cut out, so
// the headline runs behind it.
function Hero() {
  return (
    <Drift className="relative isolate h-[100svh] min-h-[640px] overflow-hidden md:max-h-[1100px]" style={{ background: "var(--d-bg)" }}>
      <h1
        className="absolute left-5 top-[124px] font-semibold leading-[0.8] tracking-[-0.065em] text-[27vw] md:left-8 md:top-[132px] md:text-[min(17.8vw,33svh,(100svh-370px)/1.8)]"
        style={{ color: INK, transform: "translate3d(0, calc(var(--v) * 22vh), 0)" }}
      >
        <Lines load lines={[<span key="a">Back to</span>, <span key="b" style={{ color: "#F2420A" }}>factory.</span>]} />
      </h1>
      {[false, true].map((cutout) => (
        <div
          key={String(cutout)}
          className={`pointer-events-none absolute right-0 aspect-[4/3] w-[min(138vw,max(65svh,340px))] max-md:top-[max(23svh,186px)] md:bottom-[-3vh] md:w-[min(84vw,128svh)] ${cutout ? "" : "mix-blend-multiply"}`}
          style={{
            transform: "translate3d(0, calc(var(--v) * -5vh), 0)",
            maskImage: cutout ? undefined : "linear-gradient(90deg, transparent, #000 26%)",
          }}
        >
          <div className="apex-car relative h-full w-full">
            <Image
              src={cutout ? "/demos/autobody/apex-car-cutout.webp" : "/previews/car1.2.webp"}
              alt={cutout ? "" : "Black coupe with a deep, even finish after a full respray"}
              fill
              priority
              sizes="(min-width: 768px) 84vw, 138vw"
              className="object-cover"
              style={{
                filter: "grayscale(1) brightness(1.32) contrast(1.12)",
                maskImage: cutout ? undefined : "linear-gradient(180deg, transparent, #000 16%, #000 84%, transparent)",
              }}
            />
          </div>
        </div>
      ))}
      <div className="absolute inset-x-5 bottom-[clamp(28px,calc(100svh-700px),84px)] md:bottom-12 md:left-10 md:right-auto md:max-w-[25rem]">
        <p className="text-[17px] leading-[1.45] md:text-[20px]" style={{ color: INK }}>
          Collision repair, refinishing and glass in Hicksville. We fix the car and handle the insurance claim.
        </p>
        <div className="mt-5 flex flex-wrap gap-2 md:gap-3">
          <a href="#contact" className="apex-btn apex-solid" style={{ background: ACCENT, color: INK }}>
            Free estimate
          </a>
          <a href={TEL} className="apex-btn apex-line tabular-nums" style={{ boxShadow: `inset 0 0 0 1.5px ${INK}`, color: INK }}>
            Call {PHONE}
          </a>
        </div>
      </div>
    </Drift>
  );
}

// Two complete scenes stacked, photo and headline together. The edge cuts
// through both, so the words change with the car.
function WipeScene({ img, alt, line, bg, fg }: { img: string; alt: string; line: ReactNode; bg: string; fg: string }) {
  return (
    <div className="absolute inset-0 flex flex-col" style={{ background: bg, color: fg }}>
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <div className="absolute inset-0" style={{ transform: "scale(calc(1.1 - var(--p) * 0.1))" }}>
          <Image src={img} alt={alt} fill sizes="(min-width: 768px) 100vw, 160vw" className="object-cover object-[70%_60%] md:object-[52%_60%]" />
        </div>
      </div>
      <p className="flex h-[45svh] items-center px-5 pb-10 font-semibold leading-[0.88] tracking-[-0.055em] text-[21vw] md:h-[25svh] md:whitespace-nowrap md:px-10 md:text-[min(8.7vw,20svh)]">
        {line}
      </p>
    </div>
  );
}

function Transformation() {
  return (
    <Pinned length={2.5} style={{ background: INK }}>
      <h2 className="sr-only">Before and after: the same car</h2>
      <div
        className="absolute inset-0"
        style={{ "--w": "calc(-4 + (clamp(0.12, var(--p), 0.86) - 0.12) / 0.74 * 108)" } as CSSProperties}
      >
        <WipeScene img="/previews/carBefore.webp" alt="Black sedan with its front end crushed, on the shop floor" line="Wrecked." bg={INK} fg="#fff" />
        <div className="apex-after absolute inset-0">
          <WipeScene img="/previews/carAfter.webp" alt="The same black sedan, fully repaired and polished" line="Like it never happened." bg={ACCENT} fg={INK} />
        </div>
        <div aria-hidden className="apex-edge absolute inset-0 bg-white" />
      </div>
    </Pinned>
  );
}

function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section id="services" className="relative isolate scroll-mt-10 overflow-hidden" style={{ background: "var(--d-bg)" }}>
      <div className={`${WRAP} relative pt-20 md:pt-28`}>
        <h2 className={H2} style={{ color: INK }}>
          <Lines lines={["Point at", "the damage."]} />
        </h2>
      </div>
      <Drift className="pointer-events-none relative mt-[-3vw] h-[72vw] w-full overflow-hidden mix-blend-multiply md:absolute md:inset-y-0 md:right-0 md:mt-0 md:h-full md:w-[74%]">
        <div className="absolute inset-0" style={{ transform: "translate3d(0, calc(var(--v) * 3%), 0) scale(1.06)", maskImage: "linear-gradient(90deg, transparent 6%, #000 40%)" }}>
          <Image
            src="/previews/car1.1.webp"
            alt="White sedan with a broken bumper, headlight and buckled hood"
            fill
            sizes="(min-width: 768px) 74vw, 100vw"
            className="object-cover object-right"
            style={{ filter: "grayscale(1) brightness(1.12) contrast(1.05)" }}
          />
        </div>
      </Drift>
      <div className={`${WRAP} relative pb-16 md:pb-28`}>
        <ul className="md:mt-14 md:w-[46%] md:max-w-[620px]">
          {SERVICES.map((s, i) => (
            <li key={s.title} style={{ borderTop: `2px solid ${INK}` }}>
              <button
                type="button"
                aria-expanded={open === i}
                onClick={() => setOpen(i)}
                onMouseEnter={() => setOpen(i)}
                className="flex min-h-[60px] w-full items-center justify-between gap-4 py-2 text-left"
              >
                <span className="text-[23px] font-semibold leading-[1.1] tracking-[-0.03em] md:text-[30px]" style={{ color: INK }}>
                  {s.title}
                </span>
                <span className="shrink-0 px-2 py-0.5 text-[14px] font-medium transition-colors duration-200" style={{ background: open === i ? ACCENT : "transparent", color: open === i ? INK : "var(--d-body)" }}>
                  {s.panel}
                </span>
              </button>
              <div className="apex-svc" data-open={open === i}>
                <div>
                  <p className="max-w-[44ch] pb-5 text-[17px] leading-[1.5]" style={{ color: "var(--d-fg)" }}>
                    {s.copy}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Shot({ w, className = "", ratio, sizes, position }: { w: (typeof WORK)[number]; className?: string; ratio: string; sizes: string; position?: string }) {
  return (
    <figure className={className}>
      <DriftPhoto src={w.img} alt={w.caption} sizes={sizes} travel={6} position={position} className={`w-full ${ratio}`} />
      <figcaption className="mt-3 flex gap-3 text-[16px] leading-[1.35]" style={{ color: "var(--d-body)" }}>
        <strong className="w-[4.6rem] shrink-0 font-semibold" style={{ color: INK }}>
          {w.tag}
        </strong>
        {w.caption}
      </figcaption>
    </figure>
  );
}

function RecentWork() {
  const [lead, a, b, c, ...rest] = WORK;
  return (
    <section id="work" className="scroll-mt-10 pb-16 md:pb-28" style={{ background: "var(--d-surface)" }}>
      <DriftPhoto src={lead.img} alt={lead.caption} travel={8} position="50% 62%" className="h-[92vw] w-full md:h-[96svh]">
        <div className="absolute inset-x-0 bottom-0 h-1/2" style={{ background: "linear-gradient(0deg, rgba(10,12,14,.82), transparent)" }} />
        <div className={`${WRAP} absolute inset-x-0 bottom-0 flex flex-col gap-3 pb-6 text-white md:flex-row md:items-end md:justify-between md:pb-10`}>
          <h2 className={H2}>
            <Lines lines={["In the booth,", "and back out."]} />
          </h2>
          <p className="text-[16px] md:pb-2 md:text-[18px]">
            <strong className="font-semibold">{lead.tag}.</strong> {lead.caption}
          </p>
        </div>
      </DriftPhoto>
      <div className={`${WRAP} mt-5 grid grid-cols-12 gap-x-5 gap-y-9 md:mt-10 md:gap-x-8 md:gap-y-14`}>
        {a && <Shot w={a} className="col-span-12 md:col-span-8" ratio="aspect-[4/3] md:aspect-[16/10]" sizes="(min-width: 768px) 66vw, 100vw" />}
        {b && <Shot w={b} className="col-span-12 md:col-span-4 md:self-end" ratio="aspect-[4/3] md:aspect-[4/5]" sizes="(min-width: 768px) 50vw, 100vw" position="30% 50%" />}
        {c && <Shot w={c} className="col-span-12 md:col-span-5" ratio="aspect-[4/3]" sizes="(min-width: 768px) 42vw, 100vw" />}
        {rest.map((w, i) => (
          <Shot key={w.caption} w={w} className={`col-span-12 sm:col-span-6 ${i % 2 ? "md:col-span-3" : "md:col-span-4"}`} ratio={i % 2 ? "aspect-[4/3] md:aspect-[3/4]" : "aspect-[4/3] md:aspect-square"} sizes="(min-width: 768px) 40vw, 100vw" position="80% 50%" />
        ))}
      </div>
    </section>
  );
}

const lum = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f((n >> 16) & 255) + 0.7152 * f((n >> 8) & 255) + 0.0722 * f(n & 255);
};

// The whole screen is the swatch. The door is a grey photo in hard-light over
// the paint colour, so its reflections stay and the panel takes the colour.
function Paint() {
  const [i, setI] = useState(Math.min(6, PAINTS.length - 1));
  const p = PAINTS[i];
  const fg = lum(p.hex) > 0.18 ? INK : "#FFFFFF";
  return (
    <section id="paint" className="apex-paint relative isolate scroll-mt-10 overflow-hidden md:min-h-[100svh]" style={{ backgroundColor: p.hex, color: fg }}>
      <div className="relative h-[92vw] mix-blend-hard-light md:absolute md:inset-y-0 md:right-0 md:h-full md:w-[52%]">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-y-0 right-0 w-[202%]">
            <Image
              src="/previews/car1.3.webp"
              alt={`Car door shown in ${p.name}`}
              fill
              sizes="(min-width: 768px) 105vw, 202vw"
              className="object-cover object-right"
              style={{ filter: "grayscale(1) brightness(1.5) contrast(1.15)" }}
            />
          </div>
        </div>
      </div>
      <div className={`${WRAP} relative flex flex-col justify-between gap-10 py-10 md:min-h-[100svh] md:py-24`}>
        <div className="md:max-w-[44%]">
          <h2 className="text-[clamp(2rem,3.4vw,3.4rem)] text-balance font-semibold leading-[1] tracking-[-0.04em]">Any color, matched to the panel.</h2>
          <p className="mt-5 max-w-[42ch] text-[17px] leading-[1.5]">
            We scan the paint that is on your car, mix to it, then blend into the panels around it. Pick a color to see it on the door.
          </p>
        </div>
        <div>
          <p aria-live="polite" className="font-semibold leading-[0.86] tracking-[-0.055em] text-[17vw] md:max-w-[52%] md:text-[8.4vw]">
            <span key={p.hex} className="block">
              {p.name}
            </span>
          </p>
          <p className="mt-4 text-[18px] font-medium tabular-nums">{p.hex.toUpperCase()}</p>
          <div className="mt-6 grid max-w-[560px] grid-cols-8 md:max-w-[44%]" role="group" aria-label="Paint colors">
            {PAINTS.map((s, n) => (
              <button
                key={s.hex}
                type="button"
                onClick={() => setI(n)}
                aria-label={s.name}
                aria-pressed={n === i}
                className="h-14 transition-transform duration-300 md:h-20"
                style={{ background: s.hex, transform: n === i ? "translateY(-10px)" : undefined, boxShadow: `inset 0 0 0 1px ${fg}55${n === i ? `, 0 6px 0 ${fg}` : ""}` }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Pick({ title, options, value, onPick }: { title: string; options: { label: string }[]; value: number; onPick: (i: number) => void }) {
  return (
    <fieldset>
      <legend className="mb-2 text-[16px] font-medium" style={{ color: "var(--d-body)" }}>
        {title}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o, i) => (
          <button
            key={o.label}
            type="button"
            onClick={() => onPick(i)}
            aria-pressed={i === value}
            className="min-h-12 px-4 text-[16px] font-semibold tracking-[-0.01em] transition-colors duration-200"
            style={{ background: i === value ? INK : "var(--d-bg)", color: i === value ? "#fff" : INK }}
          >
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function Estimate() {
  const [size, setSize] = useState(0);
  const [area, setArea] = useState(1);
  const [sev, setSev] = useState(1);
  const mid = AREAS[area].base * SIZES[size].mult * SEVERITIES[sev].mult;
  return (
    <section id="estimate" className="scroll-mt-10 py-16 md:py-24" style={{ background: "var(--d-surface)" }}>
      <div className={WRAP}>
        <h2 className="max-w-[34ch] text-[clamp(1.9rem,3.2vw,3.2rem)] font-semibold leading-[1] tracking-[-0.04em]" style={{ color: INK }}>
          A rough number before you come in.
        </h2>
        <p aria-live="polite" className="mt-6 font-semibold leading-[0.9] tracking-[-0.06em] tabular-nums text-[15.5vw] md:mt-4 md:whitespace-nowrap md:text-[min(13.2vw,220px)]" style={{ color: INK }}>
          {fmt(mid * 0.85)} <span style={{ color: "#F2420A" }}>to</span> {fmt(mid * 1.25)}
        </p>
        <div className="mt-8 grid gap-7 md:mt-10 lg:grid-cols-[auto_auto_auto] lg:justify-between">
          <Pick title="Vehicle" options={SIZES} value={size} onPick={setSize} />
          <Pick title="Where is the damage" options={AREAS} value={area} onPick={setArea} />
          <Pick title="How bad" options={SEVERITIES} value={sev} onPick={setSev} />
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href="#contact" className="apex-btn apex-solid" style={{ background: ACCENT, color: INK }}>
            Get this in writing
          </a>
          <p className="text-[16px]" style={{ color: "var(--d-body)" }}>
            A ballpark, not a quote. You get the real number once we see the car.
          </p>
        </div>
      </div>
    </section>
  );
}

function Facts() {
  return (
    <section id="about" className="scroll-mt-10 py-16 text-white md:py-24" style={{ background: INK }}>
      <div className={`${WRAP} grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20`}>
        <div className="flex flex-col justify-between gap-8">
          <h2 className="text-[clamp(2.6rem,5.2vw,5.4rem)] font-semibold leading-[0.94] tracking-[-0.045em]">
            <Lines lines={["The car right.", "The claim gone."]} />
          </h2>
          <p className="max-w-[46ch] text-[18px] leading-[1.55] text-[#C9CFD3]">
            A collision shop is mostly about two things: getting the car right, and not making the claim your problem. We do both, on every make, with laser-measured frames, booth-baked paint and an estimate you can read.
          </p>
        </div>
        <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {SPECS.map((s) => (
            <div key={s.label}>
              <dt>
                <span className="block text-[clamp(4rem,7vw,7rem)] font-semibold leading-[0.85] tracking-[-0.06em]" style={{ color: ACCENT }}>
                  {s.fig}
                </span>
                <span className="mt-4 block text-[20px] font-semibold tracking-[-0.02em]">{s.label}</span>
              </dt>
              <dd className="mt-1 max-w-[34ch] text-[16px] leading-[1.5] text-[#C9CFD3]">{s.desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section className="py-16 md:py-24">
      <div className={WRAP}>
        <h2 className="text-[clamp(1.9rem,3.2vw,3.2rem)] font-semibold leading-[1] tracking-[-0.04em]" style={{ color: INK }}>
          Before you hand over the keys
        </h2>
        <dl className="mt-10 gap-x-14 sm:columns-2 lg:columns-3">
          {FAQ.map((f) => (
            <div key={f.q} className="mb-9 break-inside-avoid">
              <dt className="text-[20px] font-semibold leading-[1.2] tracking-[-0.02em]" style={{ color: INK }}>
                {f.q}
              </dt>
              <dd className="mt-2 text-[16px] leading-[1.55]" style={{ color: "var(--d-body)" }}>
                {f.a}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function ContactBlock() {
  return (
    <section id="contact" className="scroll-mt-0" style={{ background: ACCENT, color: INK }}>
      <div id="apex-contact" className={`${WRAP} pt-20 md:pt-28`}>
        <h2 className="max-w-[20ch] text-[clamp(1.9rem,3.6vw,3.6rem)] font-semibold leading-[1] tracking-[-0.04em]">
          Text us a photo of the damage. We take it from there.
        </h2>
        <a href={TEL} className="mt-8 block whitespace-nowrap font-semibold leading-[0.9] tracking-[-0.065em] tabular-nums text-[13.4vw] underline-offset-[0.08em] hover:underline md:mt-12">
          {PHONE}
        </a>
        <div className="mt-10 grid gap-6 pb-10 text-[18px] leading-[1.45] sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
          <p className="lg:col-span-2 lg:max-w-[36ch]">Free written estimate, usually the same day. We walk the insurance claim with you.</p>
          <p>
            <a href={`mailto:${EMAIL}`} className="inline-block py-2 font-semibold underline underline-offset-4 sm:py-0">
              {EMAIL}
            </a>
            <br />
            Hicksville, Nassau County, NY
          </p>
          <p>
            Mon–Fri 8am–6pm
            <br />
            Sat 9am–1pm
          </p>
        </div>
        <p className="py-6 text-[15px]" style={{ borderTop: `2px solid ${INK}` }}>
          {NAME}. A sample site for a made-up business.
        </p>
      </div>
    </section>
  );
}

export function AutoBodyDemo({ tier = "basic" }: { tier?: Tier }) {
  const premium = tier === "premium";
  return (
    <DemoShell accent={ACCENT} theme={THEME}>
      <style>{CSS}</style>
      <div className="apex relative">
        <Nav light={premium} />
        {premium ? (
          <div style={DARK}>
            <AutoBodyScrollHero accent2={ACCENT} />
          </div>
        ) : (
          <Hero />
        )}
        <Transformation />
        <Services />
        <RecentWork />
        <Paint />
        <Estimate />
        <div className="apex-mq" style={{ background: ACCENT }}>
          <DemoMarquee terms={["Collision", "Paint", "Dents", "Frame", "Glass", "Detailing"]} />
        </div>
        <Facts />
        <Questions />
        <ContactBlock />
      </div>
      <MobileStickyCta phone={PHONE} bookLabel="Free estimate" contactId="contact" />
      <VilasCredit />
    </DemoShell>
  );
}
