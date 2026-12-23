"use client";

// Style demo: "Fresh Cut Lawn Co.", a friendly neighborhood mowing service
// with one graphic idea: the mown stripe. Green bars roll off the hero photo
// like a mower working the lawn, and the signature scene uses eight alternating
// passes (up one, down the next) as a real clip-path to cut from page to grass
// to plans. The plans are three flush stripes, the estimator is the middle of
// the page. Chunky soft serif over grass green, sun yellow kept for prices and
// the last call. A sample brand, not a client.

import Image from "next/image";
import { useState, type CSSProperties, type ReactNode } from "react";
import { ANCHOR_SCROLL_CLASS, DemoMarquee, DemoShell, type DemoTheme, MobileStickyCta, VilasCredit } from "./system";
import { Drift, Lines, Pinned } from "./motion";
import { LawnCareScrollHero } from "./LawnCareScrollHero";
import type { Tier } from "./VilasDemoBar";

const ACCENT = "#2C7A12"; // mid stripe of the lawn

const THEME: DemoTheme = {
  bg: "#F3F8EA",
  surface: "#FFFFFF",
  fg: "#12330B",
  body: "#2F4728",
  muted: "#566B4E",
  line: "#CFE0BD",
  accent: ACCENT,
  onAccent: "#FFFFFF",
  font: "var(--font-tight)",
  display: "var(--font-fraunces)",
  radius: "10px",
};

const DEEP = "#12330B";
const DARK = "#236A0D";
const LIGHT = "#2F8314";
const SUN = "#FFCB2E";

const PHONE = "(516) 555-0148";
const TEL = `tel:+1${PHONE.replace(/\D/g, "")}`;
const SMS = TEL.replace("tel:", "sms:");
const EMAIL = "hello@freshcut.demo";
const NAME = "Fresh Cut Lawn Co.";

const PLANS = [
  {
    name: "Basic Mow",
    price: "from $40",
    unit: "/ visit",
    blurb: "The weekly cut, done right.",
    includes: ["Mow, trim & edge", "Blown clean every time", "Same crew, same day"],
    popular: false,
  },
  {
    name: "Full Care",
    price: "from $65",
    unit: "/ visit",
    blurb: "Mowing plus a green, thick lawn.",
    includes: ["Everything in Basic Mow", "Seasonal fertilizing", "Weed & crabgrass control"],
    popular: true,
  },
  {
    name: "Seasonal",
    price: "from $90",
    unit: "/ visit",
    blurb: "The whole yard, all season.",
    includes: ["Everything in Full Care", "Spring & fall cleanups", "Mulch & fresh bed edges"],
    popular: false,
  },
];

// What the crew handles, season by season: one stripe each.
const SEASONS = [
  { tag: "Mowing", caption: "Weekly cut with clean edges" },
  { tag: "Stripes", caption: "Straight mow lines, front to back" },
  { tag: "Cleanup", caption: "Fall leaf cleanup: beds cleared" },
  { tag: "Mulch", caption: "Fresh mulch & re-cut bed lines" },
  { tag: "Treatment", caption: "Seasonal fertilizer application" },
  { tag: "Edging", caption: "Crisp walkway & driveway edges" },
];

const FAQ = [
  { q: "What areas do you serve?", a: "The South Shore of Nassau County and nearby towns. Send your address and we'll confirm you're on the route." },
  { q: "Do I need a contract?", a: "No. We run week to week. Skip a cut or cancel entirely by text, no penalty, no paperwork." },
  { q: "How do I get a price?", a: "Text a photo of the yard and your address. You'll have a firm weekly number that night, no site visit required." },
  { q: "What day will you come?", a: "You get a set day each week with the same crew. If weather pushes it, we'll text you the new day." },
  { q: "Are you insured?", a: "Yes, fully insured. Happy to send proof before your first visit." },
];

const SIZES = [
  { label: "Small", note: "Up to ¼ acre", base: 40 },
  { label: "Medium", note: "¼ to ½ acre", base: 55 },
  { label: "Large", note: "½ acre and up", base: 75 },
];
const FREQ = [
  { label: "Weekly", mult: 1 },
  { label: "Biweekly", mult: 1.25 }, // more growth per visit
];
const round5 = (n: number) => Math.round(n / 5) * 5;

const NAV = [
  ["About", "#about"],
  ["Plans", "#services"],
  ["Estimate", "#estimate"],
  ["What we do", "#work"],
] as const;

const FAT: CSSProperties = { fontFamily: "var(--d-display)", fontWeight: 800, letterSpacing: "-0.045em", lineHeight: 0.88 };
const FOCUS = "outline-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-current";

// ── The mower. Eight passes; odd ones run up, even ones run down. Each pass i
// has its own progress var, and one polygon walks all eight, so photo, type and
// color are cut by the same clip.
const PASSES = 8;
const passVars = (start: string, speed: number, reverse = false) =>
  Object.fromEntries(
    Array.from({ length: PASSES }, (_, i) => {
      const order = reverse ? PASSES - 1 - i : i;
      return [`--t${i}`, `clamp(0%, calc((var(--p) - ${start}) * ${speed}% - ${order * 26}%), 100%)`];
    }),
  );
const mowClip = (() => {
  const x = (i: number) => `${(i * 100) / PASSES}%`;
  const top: string[] = [];
  const bottom: string[] = [];
  for (let i = 0; i < PASSES; i++) {
    const down = i % 2 === 0;
    const t = down ? "0%" : `calc(100% - var(--t${i}))`;
    const b = down ? `var(--t${i})` : "100%";
    top.push(`${x(i)} ${t}`, `${x(i + 1)} ${t}`);
    bottom.unshift(`${x(i + 1)} ${b}`, `${x(i)} ${b}`);
  }
  return `polygon(${[...top, ...bottom].join(", ")})`;
})();

const stripes = (a: string, b: string): CSSProperties => ({
  background: `repeating-linear-gradient(90deg, ${a} 0 12.5vw, ${b} 12.5vw 25vw)`,
});

const FC_CSS = `
@keyframes fc-down { to { transform: translateY(101%); } }
@keyframes fc-up { to { transform: translateY(-101%); } }
.fc-bar { animation: fc-down 1150ms cubic-bezier(.76,0,.24,1) forwards; }
.fc-bar:nth-child(even) { animation-name: fc-up; }
@keyframes fc-settle { from { transform: scale(1.08); } }
.fc-settle { animation: fc-settle 1800ms cubic-bezier(.16,1,.3,1) both; }

.fc-panel { position: absolute; inset: 0; }
.fc-drop { transform: translateY(calc(var(--p) * -6svh)); }
.fc-grass { transform: translateY(calc((var(--p) - .45) * -9%)) scale(1.02); }

.fc-mq .d-marquee-mask { border: 0 !important; padding-block: 18px 24px; }
.fc-mq .d-marquee-track span span span:first-child { font-family: var(--d-display); font-weight: 800; font-size: clamp(38px, 5vw, 76px); letter-spacing: -.045em; line-height: 1.05; color: var(--d-accent) !important; padding-inline: .35em; }
.fc-mq .d-marquee-track span span span:last-child { display: none; }

/* plans: each stripe is mown in from its own end as it scrolls up */
@media (min-width: 768px) {
  .fc-plan { --g: clamp(0%, calc((var(--v) + .82) * 210% - var(--i) * 22%), 100%); }
  .fc-plan[data-dir="down"] { clip-path: inset(0 0 calc(100% - var(--g)) 0); }
  .fc-plan[data-dir="up"] { clip-path: inset(calc(100% - var(--g)) 0 0 0); }
}

.fc-lot { transition: transform 260ms cubic-bezier(.16,1,.3,1), box-shadow 200ms ease; }
.fc-lot:active { transform: scale(.97); }
.fc-yard { transition: background-size 500ms cubic-bezier(.16,1,.3,1), filter 250ms ease; }
@keyframes fc-tick { from { transform: translateY(105%); } }
.fc-price { display: inline-block; animation: fc-tick 520ms cubic-bezier(.16,1,.3,1) both; }
.fc-thumb { transition: transform 320ms cubic-bezier(.76,0,.24,1); }

.fc-season .fc-word { transition: transform 500ms cubic-bezier(.16,1,.3,1); }
@media (hover: hover) {
  .fc-season:hover .fc-word { transform: translateY(-14px); }
  .fc-btn:hover { filter: brightness(1.08); }
  .fc-link:hover { text-decoration: underline; text-underline-offset: 5px; text-decoration-thickness: 2px; }
}
.fc-btn { transition: filter 180ms ease, transform 160ms ease; }
.fc-faq summary { list-style: none; cursor: pointer; }
.fc-faq summary::-webkit-details-marker { display: none; }
.fc-plus { transition: transform 220ms cubic-bezier(.16,1,.3,1); }
.fc-faq[open] .fc-plus { transform: rotate(45deg); }

@media (prefers-reduced-motion: reduce) {
  .fc-bar { display: none; }
  .fc-settle, .fc-price { animation: none; }
  .fc-lot, .fc-yard, .fc-thumb, .fc-word, .fc-plus { transition: none !important; }
  FLAT
}
@media (scripting: none) { FLAT }
`.replaceAll(
  "FLAT",
  `.fc-mow.dm-pinned { height: auto; }
  .fc-mow > div { position: static; height: auto; overflow: visible; }
  .fc-mow .fc-panel { position: relative; clip-path: none !important; min-height: 76svh; }
  .fc-drop, .fc-grass { transform: none; }`,
);

function Btn({ href, children, tone = "sun" }: { href: string; children: ReactNode; tone?: "sun" | "deep" | "white" }) {
  const c = { sun: [SUN, DEEP], deep: [DEEP, "#fff"], white: ["#fff", DEEP] }[tone];
  return (
    <a
      href={href}
      className={`fc-btn d-press inline-flex min-h-[56px] items-center justify-center whitespace-nowrap px-7 text-[17px] font-bold tracking-[-0.01em] ${FOCUS}`}
      style={{ background: c[0], color: c[1], borderRadius: "var(--d-radius)" }}
    >
      {children}
    </a>
  );
}

function Nav({ over }: { over: boolean }) {
  return (
    <header
      className={`${over ? "absolute inset-x-0 top-0 pb-12" : "relative pb-4"} z-40 px-5 pt-[72px] md:px-10`}
      style={over ? { color: "#fff", background: "linear-gradient(180deg, rgba(12,34,8,.7) 35%, transparent)" } : { color: "var(--d-fg)" }}
    >
      <div className="flex items-center justify-between gap-5">
        <a href="#home" className={`flex min-h-[44px] items-center gap-3 ${FOCUS}`}>
          <span className="flex flex-col gap-x-3 gap-y-1 sm:flex-row sm:items-baseline">
          <span className="text-[23px] md:text-[29px]" style={{ ...FAT, letterSpacing: "-0.035em", lineHeight: 1 }}>
            {NAME}
          </span>
          <span className="whitespace-nowrap text-[13px] leading-none opacity-90">Demo build</span>
          </span>
        </a>
        <nav aria-label="Section" className="hidden gap-8 text-[16px] font-semibold lg:flex">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className={`fc-link py-3 ${FOCUS}`}>
              {label}
            </a>
          ))}
        </nav>
        <a href={TEL} className={`fc-link shrink-0 py-3 text-[17px] font-bold tabular-nums ${FOCUS}`}>
          <span className="sm:hidden">Call</span>
          <span className="hidden sm:inline">{PHONE}</span>
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden text-white">
      <div className="fc-settle absolute inset-0">
        <Image
          src="/demos/lawncare/hero-lawn.webp"
          alt="Freshly striped front lawn leading to a white colonial house in low sun"
          fill
          priority
          sizes="(min-width: 768px) 100vw, 180vh"
          className="object-cover object-[46%_50%]"
        />
      </div>
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[52%]"
        style={{ background: "linear-gradient(0deg, rgba(14,44,6,.82) 0%, rgba(14,44,6,.5) 50%, transparent)" }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 flex">
        {Array.from({ length: PASSES }, (_, i) => (
          <div key={i} className="fc-bar h-full flex-1" style={{ background: i % 2 ? LIGHT : DARK, animationDelay: `${120 + i * 75}ms`, marginRight: -1 }} />
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 px-5 pb-8 md:px-10 md:pb-9">
        <h1
          className="whitespace-nowrap text-[18.2vw] md:flex md:gap-[0.24em] md:text-[10vw] lg:text-[10.3vw]"
          style={{ ...FAT, letterSpacing: "-0.055em", lineHeight: 0.84 }}
        >
          <Lines load delay={620} lines={["Your lawn,"]} />
          <Lines load delay={760} lines={["handled."]} />
        </h1>
        <div className="mt-7 flex flex-col items-start gap-6 md:mt-9 md:flex-row-reverse md:items-center md:justify-between md:pr-20">
          <Btn href={SMS}>Text a photo, get a price</Btn>
          <p className="max-w-[44ch] pr-14 text-[17px] font-medium leading-[1.45] md:pr-0 md:text-[20px]">
            Weekly mowing, cleanups and edging on the South Shore. Same crew every week, no contracts.
          </p>
        </div>
      </div>
    </section>
  );
}

function MowScene() {
  return (
    <Pinned id="about" length={2.8} className="fc-mow">
      <div className="fc-panel flex items-center" style={{ background: "var(--d-bg)" }}>
        <div className="fc-drop w-full px-5 md:px-10">
          <h2 className="text-[clamp(60px,12.4vw,212px)]" style={{ ...FAT, color: "var(--d-accent)" }}>
            Show up.
            <br />
            Cut it right.
          </h2>
          <p className="mt-8 max-w-[46ch] text-[19px] leading-[1.5] md:ml-auto md:mr-[6vw] md:mt-10 md:text-[22px]" style={{ color: "var(--d-fg)" }}>
            Lawn care isn&apos;t complicated. It&apos;s whether the crew shows up, does it right, and you never have to
            chase them. That&apos;s the whole job.
          </p>
        </div>
      </div>

      <div className="fc-panel overflow-hidden text-white" style={{ ...passVars("0.1", 900), clipPath: mowClip } as CSSProperties}>
        <div className="fc-grass absolute inset-x-0 -bottom-[6%] h-[114%]">
          <Image
            src="/demos/lawncare/lawn-aerial.webp"
            alt="A lawn from above, half mowed into clean diagonal stripes"
            fill
            sizes="(min-width: 768px) 115vw, 205vh"
            className="object-cover object-[58%_50%]"
          />
        </div>
        <div aria-hidden className="absolute inset-0" style={{ background: "repeating-linear-gradient(90deg, rgba(9,38,2,.5) 0 12.5%, rgba(9,38,2,.24) 12.5% 25%)" }} />
        <ul className="relative flex h-full min-h-[76svh] flex-col justify-center gap-[0.14em] px-5 text-[clamp(47px,8.6vw,148px)] md:px-10" style={{ ...FAT, lineHeight: 0.96 }}>
          <li>Same crew.</li>
          <li>Every week.</li>
          <li>Skip anytime.</li>
          <li style={{ color: SUN }}>Fully insured.</li>
        </ul>
      </div>

      <div
        className="fc-panel flex flex-col justify-end text-white"
        style={{ ...passVars("0.58", 900, true), clipPath: mowClip, ...stripes(DARK, LIGHT) } as CSSProperties}
      >
        <div className="px-5 pb-[14svh] md:px-10 md:pb-[9svh]">
          <h2 className="text-[clamp(64px,13.4vw,230px)]" style={FAT}>
            Pick a plan.
            <br />
            We’ll mow.
          </h2>
          <p className="mt-7 max-w-[44ch] text-[19px] leading-[1.45] md:text-[22px]">
            Three ways to do it, all week to week. A firm price up front, and no contract to trap you if we don&apos;t earn it.
          </p>
        </div>
      </div>
    </Pinned>
  );
}

const PLAN_LOOK = [
  { bg: "#DDF0C4", fg: DEEP, price: DEEP, dir: "down" },
  { bg: LIGHT, fg: "#FFFFFF", price: SUN, dir: "up" },
  { bg: DEEP, fg: "#F3F8EA", price: "#F3F8EA", dir: "down" },
] as const;

function Plans() {
  return (
    <section id="services" className={ANCHOR_SCROLL_CLASS} aria-label="Plans">
      <Drift className="grid md:grid-cols-3">
        {PLANS.map((p, i) => {
          const k = PLAN_LOOK[i % PLAN_LOOK.length];
          const [from, amount] = p.price.split(" ");
          return (
            <article
              key={p.name}
              data-dir={k.dir}
              className="fc-plan flex flex-col px-5 py-12 md:min-h-[86svh] md:px-10 md:py-14"
              style={{ background: k.bg, color: k.fg, "--i": i } as CSSProperties}
            >
              <h3 className="text-[clamp(38px,3.6vw,60px)]" style={{ ...FAT, lineHeight: 0.95 }}>
                {p.name}
              </h3>
              <p className="mt-3 text-[18px] font-medium">
                {p.blurb}
                {p.popular && <strong className="font-extrabold"> Most picked.</strong>}
              </p>
              <p className="mt-10 md:mt-auto md:pt-14">
                <span className="block text-[18px] font-semibold">{amount ? from : ""}</span>
                <span className="text-[112px] md:text-[clamp(80px,12.2vw,212px)] tabular-nums" style={{ ...FAT, lineHeight: 0.84, color: k.price }}>
                  {amount ?? p.price}
                </span>
                <span className="ml-2 whitespace-nowrap text-[18px] font-semibold md:ml-0 md:block xl:ml-2 xl:inline">{p.unit}</span>
              </p>
              <ul className="mt-8 space-y-1.5 text-[18px] font-medium leading-[1.4] md:min-h-[96px]">
                {p.includes.map((inc) => (
                  <li key={inc}>{inc}</li>
                ))}
              </ul>
              <div className="mt-8">
                <Btn href="#freshcut-contact" tone={p.popular ? "sun" : i === 0 ? "deep" : "white"}>
                  Start {p.name}
                </Btn>
              </div>
            </article>
          );
        })}
      </Drift>
    </section>
  );
}

// ── Instant estimate: lot size x frequency, one very large number.
const LOT_SIZE = ["46%", "70%", "100%"]; // the drawn yard grows with the lot

function Estimate() {
  const [size, setSize] = useState(1);
  const [freq, setFreq] = useState(0);
  const per = round5(SIZES[size].base * FREQ[freq].mult);

  return (
    <section id="estimate" className={`px-5 py-16 md:px-10 md:py-24 ${ANCHOR_SCROLL_CLASS}`} style={{ background: "var(--d-bg)" }}>
      <div className="grid items-stretch gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-7">
          <h2 className="text-[clamp(46px,5.6vw,94px)]" style={{ ...FAT, color: "var(--d-fg)" }}>
            <Lines lines={["Got a yard?", "Here’s your price."]} />
          </h2>

          <fieldset className="mt-10 md:mt-12">
            <legend className="text-[18px] font-bold" style={{ color: "var(--d-fg)" }}>
              How big is it?
            </legend>
            <div className="mt-4 grid grid-cols-3 gap-3 md:gap-4">
              {SIZES.map((s, i) => {
                const on = i === size;
                return (
                  <label
                    key={s.label}
                    className="fc-lot relative flex cursor-pointer flex-col bg-white p-3 has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-4 md:p-4"
                    style={{
                      borderRadius: "var(--d-radius)",
                      boxShadow: on ? `inset 0 0 0 4px ${DEEP}` : "inset 0 0 0 1px var(--d-line)",
                      outlineColor: DEEP,
                    }}
                  >
                    <input type="radio" name="fc-size" checked={on} onChange={() => setSize(i)} className="absolute h-px w-px opacity-0" />
                    <span aria-hidden className="flex aspect-[5/4] items-end">
                      <span
                        className="fc-yard block"
                        style={{
                          width: LOT_SIZE[i],
                          height: LOT_SIZE[i],
                          borderRadius: 5,
                          background: `repeating-linear-gradient(90deg, ${LIGHT} 0 16px, #58A834 16px 32px)`,
                          filter: on ? "none" : "saturate(.35) brightness(1.25)",
                        }}
                      />
                    </span>
                    <span className="mt-3 text-[clamp(20px,1.9vw,28px)]" style={{ ...FAT, letterSpacing: "-0.03em", lineHeight: 1, color: "var(--d-fg)" }}>
                      {s.label}
                    </span>
                    <span className="mt-1.5 text-[14px] leading-[1.3] md:text-[16px]">{s.note}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="text-[18px] font-bold" style={{ color: "var(--d-fg)" }}>
              How often?
            </legend>
            <div className="relative mt-4 grid grid-cols-2 bg-white p-1.5" style={{ borderRadius: 14, boxShadow: "inset 0 0 0 1px var(--d-line)" }}>
              <span
                aria-hidden
                className="fc-thumb absolute inset-y-1.5 left-1.5 w-[calc(50%-6px)]"
                style={{ background: DEEP, borderRadius: "var(--d-radius)", transform: `translateX(${freq * 100}%)` }}
              />
              {FREQ.map((f, i) => (
                <label
                  key={f.label}
                  className="relative flex min-h-[60px] cursor-pointer items-center justify-center text-[19px] font-bold transition-colors duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-4"
                  style={{ color: i === freq ? "#fff" : "var(--d-fg)", outlineColor: DEEP }}
                >
                  <input type="radio" name="fc-freq" checked={i === freq} onChange={() => setFreq(i)} className="absolute h-px w-px opacity-0" />
                  {f.label}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="flex flex-col justify-between gap-8 overflow-hidden px-6 py-8 md:col-span-5 md:px-9 md:py-10" style={{ background: SUN, color: DEEP, borderRadius: 18 }}>
          <p className="text-[19px] font-bold">Roughly</p>
          <div>
            <output aria-live="polite" className="block">
              <span className="block overflow-hidden pb-[0.05em] text-[clamp(140px,17.6vw,300px)] tabular-nums" style={{ ...FAT, letterSpacing: "-0.07em", lineHeight: 0.84, marginLeft: "-0.03em" }}>
                <span key={per} className="fc-price">
                  ${per}
                </span>
              </span>
              <span className="mt-3 block text-[22px] font-bold tracking-[-0.02em]">
                a visit, {FREQ[freq].label.toLowerCase()}, {SIZES[size].label.toLowerCase()} lawn
              </span>
            </output>
          </div>
          <div>
            <Btn href="#freshcut-contact" tone="deep">
              Lock in this price
            </Btn>
            <p className="mt-5 max-w-[42ch] text-[16px] font-medium leading-[1.45]">
              A rough estimate, not a quote. Text a photo and we&apos;ll confirm a firm number that night.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Seasons() {
  return (
    <section id="work" className={ANCHOR_SCROLL_CLASS} style={{ background: DEEP }} aria-labelledby="fc-seasons">
      <h2 id="fc-seasons" className="sr-only">
        What we handle, every season
      </h2>
      <ul className="grid text-white md:h-[78svh] md:min-h-[560px] md:grid-cols-6">
        {SEASONS.map((s, i) => (
          <li
            key={s.tag}
            className="fc-season flex items-center justify-between gap-5 px-5 py-5 md:flex-col md:items-start md:px-5 md:pb-9 md:pt-8"
            style={{ background: i % 2 ? LIGHT : DARK }}
          >
            <h3
              className="fc-word shrink-0 text-[42px] md:rotate-180 md:text-[clamp(72px,8.6vw,148px)] md:[writing-mode:vertical-rl]"
              style={{ ...FAT, lineHeight: 0.9 }}
            >
              {s.tag}
            </h3>
            <p className="max-w-[20ch] text-right text-[16px] font-medium leading-[1.35] md:text-left md:text-[17px]">{s.caption}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Questions() {
  return (
    <section className="grid gap-10 px-5 py-16 md:grid-cols-12 md:px-10 md:py-24">
      <h2 className="text-[clamp(50px,6.2vw,104px)] md:col-span-5" style={{ ...FAT, color: "var(--d-accent)" }}>
        <Lines lines={["Over the", "fence"]} />
      </h2>
      <div className="grid gap-3 md:col-span-7">
        {FAQ.map((f, i) => (
          <details key={f.q} className="fc-faq bg-white" style={{ borderRadius: "var(--d-radius)" }} open={i === 1}>
            <summary className={`flex min-h-[68px] items-center justify-between gap-6 px-6 py-3 text-[20px] font-bold leading-[1.2] tracking-[-0.02em] md:text-[23px] ${FOCUS}`} style={{ color: "var(--d-fg)" }}>
              {f.q}
              <span aria-hidden className="fc-plus text-[30px] leading-none" style={{ color: "var(--d-accent)" }}>
                +
              </span>
            </summary>
            <p className="max-w-[60ch] px-6 pb-6 text-[17px] leading-[1.55]">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function ContactClose() {
  return (
    <section id="freshcut-contact" className={ANCHOR_SCROLL_CLASS} style={{ background: SUN, color: DEEP }}>
      <div id="contact" className="grid gap-10 px-5 pb-14 pt-16 md:grid-cols-12 md:gap-8 md:px-10 md:pb-16 md:pt-20">
        <h2 className="text-[clamp(60px,10.6vw,182px)] md:col-span-12" style={FAT}>
          <Lines lines={["Get your price", "tonight."]} />
        </h2>
        <p className="max-w-[42ch] text-[19px] font-medium leading-[1.5] md:col-span-5 md:pt-3">
          Text a photo of your yard and your address, or just call. You&apos;ll have a real price the same day. No
          contracts, no pressure.
        </p>
        <div className="flex flex-col items-start gap-3 md:col-span-7 md:pl-8">
          <a href={TEL} className={`fc-link whitespace-nowrap text-[clamp(44px,6.2vw,104px)] tabular-nums ${FOCUS}`} style={{ ...FAT, lineHeight: 1 }}>
            {PHONE}
          </a>
          <a href={`mailto:${EMAIL}`} className={`fc-link inline-flex min-h-[44px] items-center text-[20px] font-bold ${FOCUS}`}>
            {EMAIL}
          </a>
          <div className="mt-3">
            <Btn href={SMS} tone="deep">
              Text a photo
            </Btn>
          </div>
        </div>
      </div>
      <footer className="flex flex-col gap-4 px-5 py-8 text-[16px] leading-[1.5] md:flex-row md:items-center md:justify-between md:px-10 md:pr-28" style={{ background: DEEP, color: "#DDF0C4" }}>
        <p>
          {NAME}, South Shore, Nassau County, NY.
          <br />
          Mon to Sat, 7am to 5pm. Fully insured.
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-7 font-semibold">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className={`fc-link inline-flex min-h-[44px] items-center ${FOCUS}`}>
              {label}
            </a>
          ))}
        </nav>
      </footer>
    </section>
  );
}

export function LawnCareDemo({ tier = "basic" }: { tier?: Tier }) {
  return (
    <DemoShell accent={ACCENT} theme={THEME}>
      <style>{FC_CSS}</style>
      <Nav over={tier !== "premium"} />
      {tier === "premium" ? (
        <LawnCareScrollHero
          eyebrow="Lawn care · Nassau County"
          line1="Your lawn,"
          line2="handled."
          subline="Weekly mowing, cleanups and edging on the South Shore. Same crew every week, no contracts."
          cta="Get a free quote"
          contactId="freshcut-contact"
        />
      ) : (
        <Hero />
      )}
      <MowScene />
      <Plans />
      <Estimate />
      <div className="fc-mq" style={{ background: "#DDF0C4" }}>
        <DemoMarquee terms={["Mowing", "Cleanups", "Edging", "Mulch", "Fertilizing"]} />
      </div>
      <Seasons />
      <Questions />
      <ContactClose />
      <MobileStickyCta phone={PHONE} bookLabel="Get a quote" contactId="freshcut-contact" />
      <VilasCredit />
    </DemoShell>
  );
}
