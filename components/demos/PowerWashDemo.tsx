"use client";

// Style demo: "Tide Line Power Washing", a loud, simple, slightly funny
// poster. White, one hard blue, black, and very heavy grotesque type. The hero
// is the pitch: one filthy front entry and the same entry clean, split along a
// diagonal wash edge that follows the pointer and finishes the job on scroll.
// The headline is written twice, dirty and clean, and cut by the same edge.
// A sample brand, not a client.

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ANCHOR_SCROLL_CLASS, DemoMarquee, DemoShell, type DemoTheme, MobileStickyCta, VilasCredit } from "./system";
import { DriftPhoto, Lines, Pinned } from "./motion";
import { RenovationScrollHero } from "./RenovationScrollHero";
import type { Tier } from "./VilasDemoBar";

const ACCENT = "#0A3DFF";

const THEME: DemoTheme = {
  bg: "#FFFFFF",
  surface: "#FFFFFF",
  fg: "#0B0C10",
  body: "#26282F",
  muted: "#5A5E69",
  line: "#D6D9E2",
  accent: ACCENT,
  onAccent: "#FFFFFF",
  font: "var(--font-tight)",
  radius: "0px",
};

const PHONE = "(631) 555-0192";
const PHONE_DIGITS = PHONE.replace(/\D/g, "");
const SMS = `sms:+1${PHONE_DIGITS}`;
const TEL = `tel:+1${PHONE_DIGITS}`;
const EMAIL = "hello@tideline.demo";
const NAME = "Tide Line Power Washing";

const WASH = [
  {
    title: "House soft wash",
    slug: "house",
    copy: "Siding, trim, and gutters. Low pressure, no stripped paint. Most homes done in a morning.",
    includes: "Siding · soffits · gutters · trim",
  },
  {
    title: "Driveways & walkways",
    slug: "driveway",
    copy: "Concrete and pavers back to the color you forgot they were. Oil stains included.",
    includes: "Concrete · pavers · walkways · steps",
  },
  {
    title: "Decks, fences & patios",
    slug: "deck",
    copy: "Wood and vinyl, cleaned and brightened, ready for staining or just for summer.",
    includes: "Wood · composite · vinyl · pavers",
  },
  {
    title: "Roof & gutter wash",
    slug: "roof",
    copy: "Black streaks and clogged gutters cleared with a soft wash that won't tear up shingles.",
    includes: "Roof streaks · gutters · downspouts",
  },
];

const WORK = [
  { tag: "House", caption: "Vinyl siding soft wash: full exterior" },
  { tag: "Driveway", caption: "Concrete driveway: grease & algae lifted" },
  { tag: "Deck", caption: "Cedar deck brightened before staining" },
  { tag: "Patio", caption: "Paver patio: sand re-set after wash" },
  { tag: "Roof", caption: "Roof soft wash: streaks gone" },
  { tag: "Fence", caption: "Vinyl fence line restored" },
];

const FAQ = [
  { q: "What areas do you serve?", a: "Suffolk County: Sayville, Patchogue, Bayport, Blue Point, Oakdale, Bohemia, Holbrook, and nearby towns." },
  { q: "Will pressure washing damage my siding?", a: "Not the way we do it. Houses get a low-pressure soft wash that cleans the surface without forcing water behind it." },
  { q: "Can I just text a photo for a price?", a: "Yes, that's the fastest way. Send a picture of the house or driveway and we'll send back a flat quote, usually the same day." },
  { q: "Are you licensed and insured?", a: "Fully licensed and insured. We'll send proof before we start if you'd like to see it." },
  { q: "How long does a wash take?", a: "Most homes and driveways are a single morning. We'll give you a real time window when we quote it." },
];

const STEPS = [
  { title: "Send a photo", what: "Text a picture of the house, driveway or deck. We measure off it and text back a flat price, usually the same day." },
  { title: "We wash", what: "One crew, one visit, usually one morning. Soft wash on siding and roofs, full pressure on concrete and pavers." },
  { title: "Walk it together", what: "We check every surface with you before we pack up. Anything missed gets fixed on the spot." },
];

const NAV = [
  ["About", "#about"],
  ["What we wash", "#services"],
  ["Recent jobs", "#work"],
  ["Contact", "#contact"],
] as const;

const POSTER: CSSProperties = { fontWeight: 900, letterSpacing: "-0.045em", wordSpacing: "0.07em", lineHeight: 0.86 };
const FOCUS = "outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-current";

const TL_CSS = `
/* --e is the wash edge, in % of the stage width. --m is the pointer (or the
   resting spot), --p the scroll: whichever has cleaned more wins. */
.tl-stage { --e: max(var(--m, 47) * 1%, calc(var(--p) * 175%)); }
.tl-clean { clip-path: polygon(0 0, calc(var(--e) + 11%) 0, calc(var(--e) - 11%) 100%, 0 100%); }
.tl-edge { clip-path: polygon(calc(var(--e) + 10.8%) 0, calc(var(--e) + 12.6%) 0, calc(var(--e) - 10.2%) 100%, calc(var(--e) - 11.2%) 100%); }
.tl-clean, .tl-edge { animation: tl-first 1700ms cubic-bezier(.76,0,.24,1) 250ms both; }
.tl-edge { animation-name: tl-first-edge; }
@keyframes tl-first { from { clip-path: polygon(0 0, 0% 0, -22% 100%, 0 100%); } }
@keyframes tl-first-edge { from { clip-path: polygon(0% 0, 1.8% 0, -21% 100%, -22% 100%); } }
.tl-dirt {
  color: transparent;
  background: linear-gradient(rgba(20,17,8,.7), rgba(20,17,8,.7)), url("/demos/powerwash/entry-before.webp") 45% 100% / 190% auto;
  -webkit-background-clip: text; background-clip: text;
}
.tl-zoom { transform: scale(calc(1.06 - var(--p) * .06)); }

.tl-mq .d-marquee-mask { border: 0 !important; padding-block: 10px 14px; -webkit-mask-image: none; mask-image: none; }
.tl-mq .d-marquee-track span span span:first-child { font-weight: 900; font-size: clamp(52px, 7.6vw, 120px); letter-spacing: -.055em; line-height: 1; color: #fff !important; padding-inline: .22em; }
.tl-mq .d-marquee-track span span span:last-child { display: none; }

.tl-row { position: relative; }
.tl-row .tl-wet { position: absolute; inset: 0; background: #fff; color: var(--d-accent); clip-path: polygon(0 0, 0 0, -14% 100%, 0 100%); transition: clip-path 700ms cubic-bezier(.76,0,.24,1); }
@media (hover: hover) { .tl-row:hover .tl-wet { clip-path: polygon(0 0, 114% 0, 100% 100%, 0 100%); } }
.tl-btn { transition: background-color 180ms ease, color 180ms ease, transform 160ms ease; }
@media (hover: hover) { .tl-btn:hover { background: #0B0C10 !important; color: #fff !important; } .tl-link:hover { text-decoration: underline; text-underline-offset: 5px; text-decoration-thickness: 3px; } }

.tl-faq summary { list-style: none; cursor: pointer; }
.tl-faq summary::-webkit-details-marker { display: none; }
.tl-faq[open] .tl-plus { transform: rotate(45deg); }
.tl-plus { transition: transform 220ms cubic-bezier(.16,1,.3,1); }

.tl-range { -webkit-appearance: none; appearance: none; background: transparent; touch-action: pan-y; cursor: ew-resize; }
.tl-range::-webkit-slider-thumb { -webkit-appearance: none; width: 72px; height: 200svh; background: transparent; }
.tl-range::-moz-range-thumb { width: 72px; height: 100%; border: 0; background: transparent; }
.tl-range:focus-visible { outline: none; }
.tl-range:focus-visible ~ .tl-grip { outline: 4px solid #0B0C10; outline-offset: 4px; }
@media (prefers-reduced-motion: reduce) {
  .tl-clean, .tl-edge { animation: none; }
  .tl-row .tl-wet, .tl-plus { transition: none; }
}
`;

function Btn({ href, children, tone = "blue" }: { href: string; children: ReactNode; tone?: "blue" | "white" }) {
  return (
    <a
      href={href}
      className={`tl-btn d-press inline-flex min-h-[56px] items-center justify-center whitespace-nowrap px-7 text-[18px] font-extrabold tracking-[-0.02em] ${FOCUS}`}
      style={tone === "blue" ? { background: "var(--d-accent)", color: "#fff" } : { background: "#fff", color: "var(--d-accent)" }}
    >
      {children}
    </a>
  );
}

function Nav({ over }: { over: boolean }) {
  return (
    <header className={`${over ? "absolute inset-x-0 top-0" : "relative"} z-40 px-4 pb-3 pt-[68px] md:px-8`} style={{ color: "var(--d-fg)" }}>
      <div className="flex min-h-[56px] items-center justify-between gap-5 bg-white pl-4 md:pl-6">
        <a href="#home" className={`flex min-h-[44px] items-center gap-3 ${FOCUS}`}>
          <span className="text-[19px] font-black leading-none tracking-[-0.03em] md:text-[23px]">
            Tide Line<span className="hidden sm:inline"> Power Washing</span>
          </span>
          <span className="whitespace-nowrap text-[13px]" style={{ color: "var(--d-muted)" }}>
            Demo build
          </span>
        </a>
        <nav aria-label="Section" className="hidden gap-8 text-[16px] font-bold tracking-[-0.02em] lg:flex">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className={`tl-link py-3 ${FOCUS}`}>
              {label}
            </a>
          ))}
        </nav>
        <a
          href={TEL}
          className={`tl-btn flex min-h-[56px] items-center px-5 text-[16px] font-extrabold tracking-[-0.02em] tabular-nums text-white md:px-6 ${FOCUS}`}
          style={{ background: "var(--d-fg)" }}
        >
          <span className="sm:hidden">Call</span>
          <span className="hidden sm:inline">{PHONE}</span>
        </a>
      </div>
    </header>
  );
}

const HEADLINE = (
  <>
    Like the day
    <br />
    it was built.
  </>
);

function WashHero() {
  const stage = useRef<HTMLDivElement>(null);

  // The edge trails the mouse. Touch screens get the resting split and the
  // scroll wash instead.
  useEffect(() => {
    const el = stage.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let raf = 0;
    let cur = 47;
    let target = 47;
    const tick = () => {
      cur += (target - cur) * 0.09;
      if (Math.abs(target - cur) < 0.05) {
        cur = target;
        raf = 0;
      } else raf = requestAnimationFrame(tick);
      el.style.setProperty("--m", cur.toFixed(2));
    };
    const to = (v: number) => {
      target = v;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => to(Math.min(94, Math.max(24, (e.clientX / window.innerWidth) * 100)));
    const leave = () => to(47);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const headline = "absolute inset-x-0 bottom-[212px] px-4 text-[clamp(62px,14.6vw,250px)] md:bottom-[104px] md:px-7";

  return (
    <Pinned length={1.8} still={0}>
      <div ref={stage} className="tl-stage relative h-full w-full overflow-hidden">
        <div className="tl-zoom absolute inset-0">
          <Image
            src="/demos/powerwash/entry-before.webp"
            alt="Front entry covered in moss, rust and black streaks"
            fill
            priority
            sizes="(min-width: 768px) 100vw, 180vh"
            className="object-cover object-[73%_50%] md:object-center"
          />
        </div>
        <h1 className={`${headline} tl-dirt pb-[0.12em]`} style={POSTER}>
          {HEADLINE}
        </h1>
        <div className="tl-clean absolute inset-0">
          <div className="tl-zoom absolute inset-0">
            <Image
              src="/demos/powerwash/entry-after.webp"
              alt="The same entry after washing, bright stone and clean steps"
              fill
              priority
              sizes="(min-width: 768px) 100vw, 180vh"
              className="object-cover object-[73%_50%] md:object-center"
            />
          </div>
          <p aria-hidden className={`${headline} pb-[0.12em]`} style={{ ...POSTER, color: "var(--d-accent)" }}>
            {HEADLINE}
          </p>
        </div>
        <div aria-hidden className="tl-edge absolute inset-0 bg-white" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 bg-white px-4 py-5 md:min-h-[104px] md:flex-row md:items-center md:justify-between md:gap-10 md:px-8 md:pr-28">
          <p className="max-w-[58ch] text-[17px] font-semibold leading-[1.4] tracking-[-0.01em] md:text-[19px]" style={{ color: "var(--d-fg)" }}>
            Houses, driveways, decks and fences washed back to new in one visit. Flat quotes, no surprises.
          </p>
          <div className="mr-16 flex shrink-0 items-center gap-6 md:mr-0">
            <Btn href={SMS}>Text us a photo</Btn>
            <a href="#contact" className={`tl-link hidden py-3 text-[18px] font-extrabold tracking-[-0.02em] md:block ${FOCUS}`} style={{ color: "var(--d-fg)" }}>
              Free quote
            </a>
          </div>
        </div>
      </div>
    </Pinned>
  );
}

function About() {
  return (
    <section id="about" className={`grid md:grid-cols-12 ${ANCHOR_SCROLL_CLASS}`}>
      <div className="flex flex-col justify-between gap-10 px-4 py-16 md:col-span-7 md:px-8 md:py-20">
        <h2 className="text-[clamp(48px,7vw,122px)]" style={{ ...POSTER, lineHeight: 0.9, color: "var(--d-fg)" }}>
          <Lines lines={["Most of what", "looks worn out", "is just dirty."]} />
        </h2>
        <div className="grid gap-8 lg:grid-cols-2">
          <p className="max-w-[40ch] text-[18px] leading-[1.5]">
            A proper wash buys you years before you think about replacing anything. We do it in one visit, for a flat number
            you agree to before we start.
          </p>
          <ul className="text-[20px] font-extrabold leading-[1.35] tracking-[-0.025em]" style={{ color: "var(--d-accent)" }}>
            <li>Same-day quotes by text</li>
            <li>Soft wash to high pressure</li>
            <li>Flat written price</li>
            <li>Licensed and insured</li>
          </ul>
        </div>
      </div>
      <DriftPhoto
        src="/demos/powerwash/hero.webp"
        alt="Surface cleaner leaving a bright stripe across a dark driveway"
        sizes="(min-width: 768px) 100vw, 180vw"
        className="aspect-square md:col-span-5 md:aspect-auto md:min-h-[82svh]"
        position="38% 60%"
        travel={7}
      />
    </section>
  );
}

function DrivewaySlider() {
  const [pos, setPos] = useState(42);
  return (
    <section aria-label="Driveway before and after">
      <div className="flex flex-col gap-3 px-4 py-10 md:flex-row md:items-end md:justify-between md:px-8 md:py-12" style={{ background: "var(--d-fg)", color: "#fff" }}>
        <h2 className="text-[clamp(44px,5.6vw,96px)]" style={POSTER}>
          <Lines lines={["Same driveway,", "two hours apart."]} />
        </h2>
        <p className="pb-1 text-[18px] font-semibold md:text-[20px]">Go on, drag it.</p>
      </div>
      <div className="relative h-[72svh] w-full select-none overflow-hidden md:h-[88svh]">
        <Image src="/demos/powerwash/driveway-after.webp" alt="Driveway after washing, clean pale concrete" fill sizes="(min-width: 768px) 100vw, 160vh" className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src="/demos/powerwash/driveway-before.webp" alt="The same driveway before, with oil stains, moss and mildew" fill sizes="(min-width: 768px) 100vw, 160vh" className="object-cover" />
        </div>
        <span aria-hidden className="absolute left-4 top-4 bg-black px-4 py-2 text-[20px] font-black tracking-[-0.03em] text-white transition-opacity md:left-8 md:top-8" style={{ opacity: pos < 14 ? 0 : 1 }}>
          Before
        </span>
        <span aria-hidden className="absolute right-4 top-4 px-4 py-2 text-[20px] font-black tracking-[-0.03em] text-white transition-opacity md:right-8 md:top-8" style={{ background: "var(--d-accent)", opacity: pos > 86 ? 0 : 1 }}>
          After
        </span>
        <input
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Drag to compare the driveway before and after"
          className="tl-range absolute inset-0 z-10 h-full w-full"
        />
        <div aria-hidden className="tl-grip pointer-events-none absolute inset-y-0 w-[6px] -translate-x-1/2 bg-white" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 grid h-[84px] w-[84px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-[17px] font-black tracking-[-0.03em] text-white" style={{ background: "var(--d-accent)" }}>
            Drag
          </span>
        </div>
      </div>
    </section>
  );
}

function ServiceLine({ s }: { s: (typeof WASH)[number] }) {
  return (
    <div className="grid gap-x-8 gap-y-3 px-4 py-6 md:grid-cols-12 md:items-center md:px-8 md:py-5">
      <h3 className="text-[clamp(44px,6.1vw,106px)] md:col-span-8" style={POSTER}>
        {s.title}
      </h3>
      <div className="md:col-span-4">
        <p className="max-w-[42ch] text-[17px] font-medium leading-[1.45]">{s.copy}</p>
        <p className="mt-2 text-[16px] font-extrabold tracking-[-0.01em]">{s.includes}</p>
      </div>
    </div>
  );
}

function Services() {
  return (
    <section id="services" className={`py-10 text-white md:py-14 ${ANCHOR_SCROLL_CLASS}`} style={{ background: "var(--d-accent)" }}>
      <h2 className="px-4 pb-4 text-[20px] font-extrabold tracking-[-0.02em] md:px-8 md:text-[24px]">
        What we wash. One flat quote for any of it.
      </h2>
      {WASH.map((s) => (
        <div key={s.slug} className="tl-row">
          <ServiceLine s={s} />
          <div aria-hidden className="tl-wet">
            <ServiceLine s={s} />
          </div>
        </div>
      ))}
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="grid md:grid-cols-12">
      <DriftPhoto
        src="/previews/firstPowerWashImage.webp"
        alt="Washer in a yellow hi-vis suit blasting a stone pavement"
        sizes="(min-width: 768px) 75vw, 130vw"
        className="aspect-[5/4] md:col-span-6 md:aspect-auto"
        position="70% 50%"
        travel={7}
      />
      <ol className="grid gap-9 px-4 py-14 md:col-span-6 md:gap-12 md:px-12 md:py-20">
        {STEPS.map((s, i) => (
          <li key={s.title} className="grid grid-cols-[64px_1fr] items-start md:grid-cols-[130px_1fr]">
            <span aria-hidden className="text-[84px] md:text-[150px]" style={{ ...POSTER, lineHeight: 0.74, color: "var(--d-accent)" }}>
              {i + 1}
            </span>
            <div>
              <h3 className="text-[clamp(32px,3.2vw,52px)]" style={{ ...POSTER, letterSpacing: "-0.045em", color: "var(--d-fg)" }}>
                {s.title}
              </h3>
              <p className="mt-3 max-w-[42ch] text-[17px] leading-[1.5]">{s.what}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function RecentJobs() {
  return (
    <section id="work" className={`px-4 py-16 md:px-8 md:py-24 ${ANCHOR_SCROLL_CLASS}`} style={{ background: "#E9EDFF" }}>
      <h2 className="sr-only">Recent jobs</h2>
      <ul className="text-[clamp(30px,4.5vw,76px)] font-black leading-[1.02] tracking-[-0.045em]" style={{ color: "var(--d-fg)" }}>
        {WORK.map((w) => {
          const [what, ...rest] = w.caption.split(": ");
          return (
            <li key={w.caption} className="mb-3 md:mb-0 md:inline">
              {what}, <span style={{ color: "var(--d-accent)" }}>{rest.length ? rest.join(": ") : "done"}.</span>{" "}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Questions() {
  return (
    <section className="grid gap-10 px-4 py-16 md:grid-cols-12 md:gap-8 md:px-8 md:py-24">
      <h2 className="text-[clamp(48px,6vw,104px)] md:col-span-5" style={{ ...POSTER, color: "var(--d-fg)" }}>
        <Lines lines={["Before", "you book"]} />
      </h2>
      <div className="md:col-span-7">
        {FAQ.map((f, i) => (
          <details key={f.q} className="tl-faq" open={i === 0}>
            <summary className={`flex min-h-[60px] items-center justify-between gap-6 py-3 text-[clamp(21px,2vw,30px)] font-extrabold leading-[1.15] tracking-[-0.035em] ${FOCUS}`} style={{ color: "var(--d-fg)" }}>
              {f.q}
              <span aria-hidden className="tl-plus text-[34px] font-black leading-none" style={{ color: "var(--d-accent)" }}>
                +
              </span>
            </summary>
            <p className="max-w-[60ch] pb-6 text-[18px] leading-[1.55]">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function ContactClose() {
  return (
    <section id="contact" className={`px-4 pb-8 pt-16 text-white md:px-8 md:pt-20 ${ANCHOR_SCROLL_CLASS}`} style={{ background: "var(--d-accent)" }}>
      <h2 className="text-[clamp(56px,9.4vw,160px)]" style={POSTER}>
        <Lines lines={["Text a photo.", "Get a price."]} />
      </h2>
      <div className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
        <div>
          <a href={SMS} className={`tl-link block whitespace-nowrap text-[clamp(44px,6.4vw,110px)] tabular-nums ${FOCUS}`} style={{ ...POSTER, lineHeight: 1 }}>
            {PHONE}
          </a>
          <a href={`mailto:${EMAIL}`} className={`tl-link mt-3 inline-flex min-h-[44px] items-center text-[20px] font-extrabold tracking-[-0.02em] ${FOCUS}`}>
            {EMAIL}
          </a>
        </div>
        <div className="flex flex-col items-start gap-6 md:max-w-[380px]">
          <p className="text-[18px] font-medium leading-[1.5]">
            Send a picture of the house or driveway, or just call. We reply with a flat quote, usually the same day. No
            pressure. Well, some pressure.
          </p>
          <div className="flex flex-wrap gap-3">
            <Btn href={SMS} tone="white">Text us a photo</Btn>
            <a href={TEL} className={`tl-btn inline-flex min-h-[56px] items-center border-[3px] border-white px-7 text-[18px] font-extrabold tracking-[-0.02em] ${FOCUS}`}>
              Call
            </a>
          </div>
        </div>
      </div>
      <footer className="mt-16 flex flex-col gap-3 text-[16px] font-semibold leading-[1.5] md:mt-20 md:flex-row md:justify-between md:pr-24">
        <p>{NAME}. Suffolk County, Long Island, NY.</p>
        <p>Mon to Sat, 8am to 6pm. Licensed and insured.</p>
      </footer>
    </section>
  );
}

export function PowerWashDemo({ tier = "basic" }: { tier?: Tier }) {
  return (
    <DemoShell accent={ACCENT} theme={THEME}>
      <style>{TL_CSS}</style>
      <Nav over={tier !== "premium"} />
      {tier === "premium" ? (
        <RenovationScrollHero
          videoSrc="/videos/power-washing-hero.mp4"
          posterSrc="/videos/power-washing-hero-poster.jpg"
          eyebrow="Power washing · Suffolk County"
          line1="Like the day"
          line2="it was built."
          subline="Houses, driveways, decks and fences washed back to new in one visit. Flat quotes, no surprises."
          cta="Get a free quote"
          dualTone
        />
      ) : (
        <WashHero />
      )}
      <About />
      <DrivewaySlider />
      <Services />
      <HowItWorks />
      <div className="tl-mq" style={{ background: "var(--d-fg)" }}>
        <DemoMarquee terms={["Houses", "Driveways", "Decks", "Patios", "Fences"]} />
      </div>
      <RecentJobs />
      <DriftPhoto
        src="/demos/powerwash/driveway-aerial.webp"
        alt="Clean concrete driveway and paver walk from above, still drying at the edges"
        sizes="(min-width: 768px) 100vw, 180vw"
        className="aspect-square md:aspect-auto md:h-[84svh]"
        position="38% 50%"
        travel={7}
      />
      <Questions />
      <ContactClose />
      <MobileStickyCta phone={PHONE} bookLabel="Text us" contactId="contact" />
      <VilasCredit />
    </DemoShell>
  );
}
