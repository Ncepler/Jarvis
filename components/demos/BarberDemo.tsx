"use client";

// Style demo: "Standard Barber Co.", an old barbershop in oxblood, cream and
// black. Oswald set enormous. The name is cut in two along a razor line and the
// halves slide apart as you scroll; the signature is the price board. Sample
// brand, not a client.

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { DemoHero, DemoMarquee, DemoShell, type DemoTheme, MobileStickyCta, VilasCredit } from "./system";
import { Drift, Lines, Pinned } from "./motion";
import { heroConceptFor } from "@/lib/heroConcepts";
import type { Tier } from "./VilasDemoBar";

const PREMIUM_HERO = heroConceptFor("demo-barber");
const OX = "#701A1E";
const CREAM = "#F1E6D2";
const BLACK = "#120E0B";

const THEME: DemoTheme = {
  bg: CREAM,
  surface: "#E6D8BE",
  fg: BLACK,
  body: "#40342A",
  muted: "#66574A",
  line: "#C8B798",
  accent: OX,
  onAccent: CREAM,
  font: "var(--font-tight)",
  display: "var(--font-oswald)",
  radius: "0px",
};

// The premium video hero was drawn for a dark page, so it keeps dark tokens.
const DARK = {
  "--d-bg": BLACK,
  "--d-surface": "#1E1712",
  "--d-fg": CREAM,
  "--d-body": "#DACBB2",
  "--d-muted": "#B5A48B",
  "--d-line": "#6B5B4A",
  "--d-hero-scrim": "linear-gradient(270deg, rgba(18,14,11,.82), transparent 26%), linear-gradient(0deg, rgba(18,14,11,.88), rgba(18,14,11,.1) 60%)",
  background: BLACK,
} as CSSProperties;

const NAME = "Standard Barber Co.";
const PHONE = "(631) 555-0185";
const TEL = "tel:6315550185";
const EMAIL = "hello@standardbarber.demo";
const SHAVE = "/previews/firstBarberImage.webp";
const SHOP = "/demos/barber/shop.webp";

const BOARD = [
  { name: "Haircut", price: "$35", note: "Scissor or clipper. No rush, no upsell." },
  { name: "Skin Fade", price: "$40", note: "Clean taper to the skin, blended by hand." },
  { name: "Beard & Line-up", price: "$20", note: "Trimmed, shaped, lined up sharp." },
  { name: "Hot-towel Shave", price: "$45", note: "Straight razor, hot towel, the full ritual." },
  { name: "The Works", price: "$70", note: "Cut, shave, and towel: the whole chair." },
  { name: "Kids (12 & under)", price: "$25", note: "Quick and easy, first cuts welcome." },
];

// Two photographs, three crops. `zoom` and `at` pick the detail.
const WORK = [
  { tag: "The shave", caption: "Straight razor, hot towel, no hurry", img: "/previews/firstBarberImage.webp", zoom: 1.75, at: "60% 52%" },
  { tag: "The chairs", caption: "Red leather, one barber to each", img: "/demos/barber/shop.webp", zoom: 1.35, at: "79% 78%" },
  { tag: "The light", caption: "Brass lamps down the mirror wall", img: "/demos/barber/shop.webp", zoom: 1.5, at: "12% 38%" },
];

const HOURS = [
  { day: "Monday", hours: "Closed" },
  { day: "Tuesday", hours: "9am – 7pm" },
  { day: "Wednesday", hours: "9am – 7pm" },
  { day: "Thursday", hours: "9am – 7pm" },
  { day: "Friday", hours: "9am – 7pm" },
  { day: "Saturday", hours: "9am – 7pm" },
  { day: "Sunday", hours: "Closed" },
];

const FAQ = [
  { q: "Do I need an appointment?", a: "No, walk-ins are always welcome. But booking online takes under a minute and skips the wait." },
  { q: "What are your hours?", a: "Tue–Sat, 9am to 7pm. If the pole out front is spinning, we're open and cutting." },
  { q: "Do you cut kids' hair?", a: "We do. Kids 12 and under are $25, and we keep it quick and easy for the first-timers." },
  { q: "How much is a cut?", a: "Haircut $35, skin fade $40, beard line-up $20, hot-towel shave $45. The works (cut, shave, towel) is $70." },
  { q: "Cash or card?", a: "Either. And if you rebook on the way out, your next chair's already on the calendar." },
];

const WRAP = "mx-auto w-full max-w-[1560px] px-5 md:px-10";
const OSW: CSSProperties = { fontFamily: "var(--font-oswald)", fontWeight: 600 };
const BIG = "uppercase leading-[0.98] tracking-[-0.02em] text-[clamp(3.2rem,8.4vw,8.75rem)]";

const CSS = `
.std a:focus-visible, .std button:focus-visible { outline: 3px solid currentColor; outline-offset: 4px; }
.std-btn { display: inline-flex; min-height: 54px; align-items: center; padding: 0 clamp(1.1rem,2vw,1.7rem); font-size: 17px; font-weight: 600; transition: background-color 200ms, color 200ms, transform 160ms cubic-bezier(.23,1,.32,1); }
.std-btn:active { transform: scale(.97); }
.std-top { clip-path: polygon(-5% -10%, 105% -10%, 105% 45%, -5% 57%); }
.std-bot { clip-path: polygon(-5% 57.6%, 105% 45.6%, 105% 115%, -5% 115%); }
.std-l { display: inline-block; animation: std-top 1s cubic-bezier(.76,0,.24,1) calc(150ms + var(--i) * 55ms) both; }
.std-bot .std-l { animation-name: std-bot; }
@keyframes std-top { from { transform: translateY(62%); } }
@keyframes std-bot { from { transform: translateY(-66%); } }
.std-row { position: relative; isolation: isolate; color: ${CREAM}; transition: color 260ms 60ms; border-top: 2px solid rgba(241,230,210,.38); }
.std-row::before { content: ""; position: absolute; inset: -2px 0 0; z-index: -1; background: ${CREAM}; transform: scaleY(0); transform-origin: 50% 100%; transition: transform 420ms cubic-bezier(.76,0,.24,1); }
.std-row[data-on="true"] { color: ${OX}; }
.std-row[data-on="true"]::before { transform: scaleY(1); transform-origin: 50% 0; }
.std-row .n { transition: transform 520ms cubic-bezier(.16,1,.3,1); }
.std-row[data-on="true"] .n { transform: translate3d(.14em,0,0); }
.std-row .p { transform-origin: 100% 60%; transition: transform 520ms cubic-bezier(.16,1,.3,1); }
.std-row[data-on="true"] .p { transform: scale(1.22); }
.std-mq [role="marquee"] { border: 0 !important; padding-block: .85rem; }
.std-mq .demo-mq span { color: ${CREAM} !important; font-family: var(--font-oswald); font-weight: 600; text-transform: uppercase; }
.std-mq .demo-mq span[aria-hidden] { font-size: 9px; }
.std-mq .demo-mq span:not([aria-hidden]) { font-size: clamp(26px, 3vw, 44px); }
@media (prefers-reduced-motion: reduce) { .std-l { animation: none; } .std-row, .std-row::before, .std-row .n, .std-row .p { transition: none; } }
`;

function Nav() {
  return (
    <header className="absolute inset-x-0 top-0 z-40" style={{ color: CREAM }}>
      <div className={`${WRAP} flex items-center justify-between gap-6 pt-[68px]`}>
        <p className="text-[15px] font-medium">Standard Barber Co. <span className="block text-[13px] font-normal opacity-80 md:ml-2 md:inline">Demo site</span></p>
        <nav aria-label="Sections" className="hidden gap-9 text-[16px] font-medium md:flex">
          {[["Prices", "#services"], ["The shop", "#about"], ["Hours", "#hours"], ["Book", "#contact"]].map(([l, h]) => (
            <a key={h} href={h} className="py-3 underline-offset-[6px] hover:underline">
              {l}
            </a>
          ))}
        </nav>
        <a href={TEL} className="flex min-h-11 items-center text-[16px] font-semibold tabular-nums">
          {PHONE}
        </a>
      </div>
    </header>
  );
}

function Cut({ word }: { word: string }) {
  return (
    <span aria-hidden className="relative block whitespace-nowrap">
      {["std-top", "std-bot"].map((half, h) => (
        <span
          key={half}
          className={`block ${h ? "absolute inset-0" : "relative"}`}
          style={{ transform: `translate3d(calc(max(0, var(--v)) * ${h ? 16 : -16}vw), 0, 0)` }}
        >
          <span className={`${half} block`}>
            {word.split("").map((c, i) => (
              <span key={i} className="std-l" style={{ "--i": i } as CSSProperties}>
                {c}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

function Hero() {
  return (
    <Drift className="relative h-[100svh] min-h-[640px] overflow-hidden" style={{ background: BLACK, color: CREAM }}>
      <div className="absolute inset-x-0 bottom-0 top-[13svh] md:top-0" style={{ transform: "translate3d(0, calc(var(--v) * 14%), 0)" }}>
        <Image src={SHAVE} alt="A customer leaning back for a hot-towel shave with a straight razor" fill priority sizes="(min-width: 768px) 100vw, 190vw" className="object-cover object-[56%_50%] md:object-[50%_0%]" />
      </div>
      <div aria-hidden className="absolute inset-x-0 top-0 h-[46%]" style={{ background: "linear-gradient(180deg, rgba(18,14,11,.92) 30%, transparent)" }} />
      <div aria-hidden className="absolute right-0 top-0 hidden h-full w-[26%] md:block" style={{ background: "linear-gradient(270deg, rgba(18,14,11,.8), transparent)" }} />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[42%] md:h-[36%]" style={{ background: "linear-gradient(0deg, rgba(18,14,11,.94) 40%, transparent)" }} />
      <h1 aria-label={NAME} className="absolute inset-x-0 top-[112px] flex justify-center uppercase leading-[1.12] tracking-[-0.03em] text-[23.2vw] md:top-[88px] md:text-[min(23.4vw,44svh)]" style={{ ...OSW, fontWeight: 700 }}>
        <Cut word="Standard" />
      </h1>
      <div className={`${WRAP} absolute inset-x-0 bottom-[88px] flex flex-col gap-6 md:bottom-12 md:flex-row md:items-end md:justify-between`}>
        <p className="uppercase leading-[1.02] text-[13vw] md:text-[min(5.6vw,10svh)]" style={OSW}>
          <Lines load delay={700} lines={["A good cut.", "Every time."]} />
        </p>
        <div className="md:mr-24 md:max-w-[26rem]">
          <p className="hidden text-[18px] leading-[1.5] md:block">Four chairs on Main Street in Patchogue. Book online or walk in.</p>
          <div className="flex gap-3 md:mt-5">
            <a href="#contact" className="std-btn" style={{ background: CREAM, color: BLACK }}>
              Book a chair
            </a>
            <a href="#services" className="std-btn" style={{ background: OX, color: CREAM }}>
              See prices
            </a>
          </div>
        </div>
      </div>
    </Drift>
  );
}

function Statement() {
  return (
    <section className="py-16 md:py-24">
      <div className={`${WRAP} grid gap-8 md:grid-cols-12 md:items-end`}>
        <h2 className={`${BIG} md:col-span-8 md:!text-[min(7.8vw,8.2rem)]`} style={{ ...OSW, color: OX }}>
          <Lines lines={["Old-school chair.", "No nonsense."]} />
        </h2>
        <p className="max-w-[40ch] text-[18px] leading-[1.55] md:col-span-4" style={{ color: "var(--d-body)" }}>
          No app trying to upsell you pomade. No rotating stranger who has never seen your hairline. Just a good cut from the same barbers, every visit.
        </p>
      </div>
    </section>
  );
}

// The board. A row turns over when you point at it, or when it reaches the
// middle of the screen on a phone.
function PriceBoard() {
  const [on, setOn] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const rows = list.current?.querySelectorAll("li");
    if (!rows) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setOn(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-48% 0px -48% 0px" },
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);
  return (
    <section id="services" className="scroll-mt-0 pt-20" style={{ background: OX, color: CREAM }}>
      <div className={`${WRAP} flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 pb-6`}>
        <h2 className="text-[24px] font-semibold md:text-[28px]">The board</h2>
        <p className="text-[17px]">Cash or card. No upsell.</p>
      </div>
      <ul ref={list}>
        {BOARD.map((b, i) => (
          <li key={b.name} data-i={i}>
            <a href="#contact" data-on={on === i} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} className="std-row block !outline-offset-[-6px]">
              <span className={`${WRAP} grid grid-cols-[1fr_auto] items-center gap-x-5 py-3 md:grid-cols-[1fr_15rem_minmax(9vw,auto)] md:gap-x-8 md:py-0`}>
                <span className="n block uppercase leading-[1.05] tracking-[-0.02em] text-[8.7vw] md:text-[min(6.5vw,8.2rem)] md:leading-[1.22]" style={OSW}>
                  {b.name}
                </span>
                <span className="order-last col-span-2 text-[16px] leading-[1.4] md:order-none md:col-span-1 md:text-[17px]">{b.note}</span>
                <span className="p block text-right uppercase leading-[1.05] tabular-nums tracking-[-0.02em] text-[9.6vw] md:text-[min(6.5vw,8.2rem)] md:leading-[1.22]" style={OSW}>
                  {b.price}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Walk through the shop: the photo tracks from the lamp to the chairs, then the
// card slides up over it. The card is in normal flow, so it needs no script.
function Shop() {
  return (
    <div id="about" className="relative" style={{ background: BLACK }}>
      <Pinned length={2.3}>
        <div className="absolute inset-y-0 left-0 w-[max(134vw,178svh)]" style={{ transform: "translate3d(calc(var(--p) * (100vw - 100%)), 0, 0)" }}>
          <Image src={SHOP} alt="The shop: red leather chairs in a row, a mosaic tile floor and brass lamps along the mirrors" fill sizes="(min-width: 768px) 134vw, 380vw" className="object-cover" />
        </div>
      </Pinned>
      <div className="relative z-10 -mt-[78svh] flex min-h-[78svh] items-start justify-end pb-[8svh]">
        <div className="mr-auto w-[92%] px-5 py-10 md:mr-0 md:w-[min(50vw,760px)] md:px-14 md:py-14" style={{ background: CREAM, color: BLACK }}>
          <h2 className="uppercase leading-[1.02] tracking-[-0.02em] text-[clamp(2.9rem,6vw,6.25rem)]" style={OSW}>
            <Lines lines={["Leather, brass,", "warm light."]} />
          </h2>
          <p className="mt-6 max-w-[46ch] text-[18px] leading-[1.6]">
            You sit down, the chair goes back, and nobody checks the clock. Worn leather, a hot towel, lamplight on the mirrors. It&apos;s a room you would sit in anyway. The haircut is a bonus.
          </p>
        </div>
      </div>
    </div>
  );
}

function Details() {
  const spans = ["md:col-span-6", "md:col-span-3 md:mt-40", "md:col-span-3 md:mt-16"];
  const ratios = ["aspect-[4/5] md:aspect-[5/6]", "aspect-square md:aspect-[3/5]", "aspect-square md:aspect-[4/5]"];
  return (
    <section id="work" className="scroll-mt-10 pt-16 md:pt-28" style={{ background: BLACK, color: CREAM }}>
      <div className={`${WRAP} grid gap-x-6 gap-y-9 md:grid-cols-12`}>
        {WORK.map((w, i) => (
          <figure key={w.tag} className={spans[i % 3]}>
            <Drift className={`relative overflow-hidden ${ratios[i % 3]}`}>
              <div className="absolute inset-x-0 -inset-y-[8%]" style={{ transform: "translate3d(0, calc(var(--v) * 6.5%), 0)" }}>
                <Image src={w.img} alt={w.caption} fill sizes={i ? "(min-width: 768px) 60vw, 200vw" : "(min-width: 768px) 110vw, 260vw"} className="object-cover" style={{ objectPosition: w.at, transform: `scale(${w.zoom})`, transformOrigin: w.at }} />
              </div>
            </Drift>
            <figcaption className="mt-4">
              <span className="block text-[26px] uppercase leading-[1.1]" style={OSW}>
                {w.tag}
              </span>
              <span className="mt-1 block text-[16px] leading-[1.45] text-[#DACBB2]">{w.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

const minutes = (raw: string) => {
  const m = raw.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)$/i);
  if (!m) return -1;
  return ((Number(m[1]) % 12) + (m[3].toLowerCase() === "pm" ? 12 : 0)) * 60 + Number(m[2] ?? 0);
};

// Today and open/closed come from the visitor's clock, after mount.
function Hours() {
  const [today, setToday] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const read = () => {
      const now = new Date();
      const d = (now.getDay() + 6) % 7;
      const [a, b] = (HOURS[d]?.hours ?? "").split("–");
      const t = now.getHours() * 60 + now.getMinutes();
      setToday(d);
      setOpen(!!b && t >= minutes(a) && t < minutes(b));
    };
    read();
    const id = window.setInterval(read, 60_000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <section id="hours" className="scroll-mt-10 pb-16 pt-16 md:pb-24 md:pt-28" style={{ background: BLACK, color: CREAM }}>
      <div className={WRAP}>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h2 className={BIG} style={OSW}>
            <Lines lines={["Walk in,", "or call ahead."]} />
          </h2>
          <p className="max-w-[34ch] text-[18px] leading-[1.55] text-[#DACBB2]">
            {today !== null && <strong className="block font-semibold text-[#F1E6D2]">{open ? "We're open right now." : "We're closed right now."}</strong>}
            No appointment needed. If the pole&apos;s spinning, we&apos;re cutting.
          </p>
        </div>
        <ul className="mt-10 grid md:mt-14 md:grid-cols-7">
          {HOURS.map((h, i) => {
            const shut = h.hours === "Closed";
            const now = i === today;
            return (
              <li
                key={h.day}
                className="flex items-center justify-between px-4 py-3 md:h-52 md:flex-col md:items-start md:py-5"
                style={{ background: now ? CREAM : shut ? "#251C16" : OX, color: now ? OX : CREAM, boxShadow: `inset 0 0 0 1px ${BLACK}` }}
              >
                <span className="text-[24px] uppercase leading-[1.1] md:text-[min(2.3vw,34px)]" style={OSW}>
                  {h.day}
                </span>
                <span className="text-[17px] font-medium tabular-nums">
                  {now && <span className="mr-2 md:mr-0 md:block">Today</span>}
                  {h.hours}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section className="py-16 md:py-24">
      <div className={WRAP}>
        <h2 className="sr-only">Questions</h2>
        <dl>
          {FAQ.map((f, i) => (
            <div key={f.q} className="grid gap-3 py-6 md:grid-cols-12 md:gap-8 md:py-8" style={{ borderTop: i ? `3px solid ${BLACK}` : undefined }}>
              <dt className="text-[clamp(1.75rem,3vw,3rem)] uppercase leading-[1.08] tracking-[-0.01em] md:col-span-7" style={{ ...OSW, color: BLACK }}>
                {f.q}
              </dt>
              <dd className="max-w-[46ch] text-[18px] leading-[1.55] md:col-span-5 md:pt-1" style={{ color: "var(--d-body)" }}>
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
    <section id="contact" className="grid md:min-h-[100svh] md:grid-cols-[1.35fr_1fr]" style={{ background: OX, color: CREAM }}>
      <div className="flex flex-col justify-between gap-12 px-5 pb-10 pt-20 md:px-10 md:pt-28">
        <h2 className="uppercase leading-[0.98] tracking-[-0.025em] text-[clamp(4.2rem,8.5vw,9.5rem)]" style={OSW}>
          <Lines lines={["Your chair’s", "waiting."]} />
        </h2>
        <div>
          <a href={TEL} className="inline-block text-[clamp(2.6rem,5.4vw,5.5rem)] leading-[1.1] tabular-nums underline decoration-2 underline-offset-[0.14em]" style={OSW}>
            {PHONE}
          </a>
          <div className="mt-8 grid gap-6 text-[18px] leading-[1.5] sm:grid-cols-2">
            <p>
              311 Main St, Patchogue, NY
              <br />
              Tue–Sat, 9am–7pm
            </p>
            <p>
              <a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 sm:min-h-0">
                {EMAIL}
              </a>
              <br />
              Call, email, or just come by.
            </p>
          </div>
          <p className="mt-10 text-[15px]">{NAME} A sample site for a made-up business.</p>
        </div>
      </div>
      <Drift className="relative h-[110vw] overflow-hidden md:h-auto">
        <div className="absolute inset-x-0 -inset-y-[7%]" style={{ transform: "translate3d(0, calc(var(--v) * 6%), 0)" }}>
          <Image src={SHOP} alt="A red leather barber chair on the tile floor" fill sizes="(min-width: 768px) 130vw, 260vw" className="object-cover" style={{ objectPosition: "80% 50%", transform: "scale(1.18)", transformOrigin: "80% 90%" }} />
        </div>
      </Drift>
    </section>
  );
}

export function BarberDemo({ tier = "basic" }: { tier?: Tier }) {
  return (
    <DemoShell accent={OX} theme={THEME}>
      <style>{CSS}</style>
      <div className="std relative">
        <Nav />
        {tier === "premium" ? (
          <div style={DARK}>
            <DemoHero
              heroImage={SHAVE}
              eyebrow="Barbershop · Patchogue"
              line1="A GOOD CUT."
              line2="EVERY TIME."
              sub="Four chairs, no rush, no upsell. Book online or walk in."
              primaryCta="Book a chair"
              phone={PHONE}
              mediaLabel="Hero: the shop floor"
              premium={PREMIUM_HERO}
            />
          </div>
        ) : (
          <Hero />
        )}
        <div className="std-mq" style={{ background: OX }}>
          <DemoMarquee terms={["Cuts", "Fades", "Beards", "Shaves", "Kids"]} />
        </div>
        <Statement />
        <PriceBoard />
        <Shop />
        <Details />
        <Hours />
        <Questions />
        <ContactBlock />
      </div>
      <MobileStickyCta phone={PHONE} bookLabel="Book a chair" contactId="contact" />
      <VilasCredit />
    </DemoShell>
  );
}
