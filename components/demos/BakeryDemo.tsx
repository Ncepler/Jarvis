// Style demo: "Golden Hour Bakehouse" (sample brand, not a client). Rebuilt
// 2026-12-23. The page runs on the bakery's own clock: it opens at the oven in
// the dark, three full-screen hours stack over each other as the morning gets
// lighter, and it comes out into daylight at the menu, where every item is set
// huge and swaps the photo behind it. Palette taken from the oven photo.

"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { DemoMarquee, DemoShell, MobileStickyCta, VilasCredit, type DemoTheme } from "./system";
import { Drift, DriftPhoto, Lines } from "./motion";
import { RenovationScrollHero } from "./RenovationScrollHero";
import type { Tier } from "./VilasDemoBar";

const SOOT = "#1B0D08";
const BRICK = "#A32E1C";
const BUTTER = "#FFCF56";
const FLOUR = "#FBFAF7";

const THEME: DemoTheme = {
  bg: FLOUR,
  surface: "#FFFFFF",
  fg: SOOT,
  body: "#40281E",
  muted: "#6E5548",
  line: "rgba(27,13,8,.18)",
  accent: BRICK,
  onAccent: FLOUR,
  font: "var(--font-tight)",
  display: "var(--font-tight)",
  radius: "10px",
};

const NAME = "Golden Hour Bakehouse";
const PHONE = "(631) 555-0173";
const TEL = "tel:6315550173";
const EMAIL = "hello@goldenhour.demo";

const gutter = "px-5 md:px-10 lg:px-14";
const anchor = "scroll-mt-0";

const MENU = [
  { name: "Daily bread", desc: "Levain sourdough and seeded rye, 36-hour ferment, out of the oven at 7am.", price: "from $7", img: "/demos/bakery/bakehouse-bench.webp", pos: "14% 60%" },
  { name: "Morning pastry", desc: "Cardamom morning buns, croissants, and one very good cookie, small batches.", price: "from $4", img: "/demos/bakery/the-case.webp", pos: "50% 52%" },
  { name: "Cakes to order", desc: "Vanilla or chocolate, plus seasonal specials. Two days' notice.", price: "from $45", img: "/demos/bakery/cake.webp", pos: "50% 45%" },
  { name: "Wholesale", desc: "Standing morning deliveries of bread and pastry to cafés and restaurants nearby.", price: "ask us", img: "/previews/firstBakeryImage.webp", pos: "30% 60%" },
];

// Captions under the three photos of the morning.
const WORK = [
  { tag: "Bread", caption: "Loaves on the bench, before the street wakes up." },
  { tag: "Pastry", caption: "The case at 7am." },
  { tag: "Cookies and focaccia", caption: "Second tray, straight from the oven." },
];

const FAQ = [
  { q: "What days are you open?", a: "Wed–Sun, 7am until sold out. We post the morning's bake so you know what's in the case before you come." },
  { q: "Can I order ahead?", a: "Yes, order by 8pm and your bag is on the shelf with your name on it the next morning." },
  { q: "How much notice for a cake?", a: "Two days for whole cakes. Tell us vanilla or chocolate and the size and we'll have it ready." },
  { q: "Do you sell wholesale to cafés?", a: "We do, with standing morning deliveries of bread and pastry. Reach out and we'll talk about a route." },
  { q: "Do you do gluten-free?", a: "Not yet. We're a small flour-and-water shop and can't promise a clean kitchen for it. We'd rather be honest than careless." },
];

// ── Open/closed, read off the hours the page already states ────────────────
const OPEN_DAYS = new Set([0, 3, 4, 5, 6]);
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const HOURS_ROWS: { day: number; label: string; hours: string }[] = [
  { day: 1, label: "Monday", hours: "Closed" },
  { day: 2, label: "Tuesday", hours: "Closed" },
  { day: 3, label: "Wednesday", hours: "7am till sold out" },
  { day: 4, label: "Thursday", hours: "7am till sold out" },
  { day: 5, label: "Friday", hours: "7am till sold out" },
  { day: 6, label: "Saturday", hours: "7am till sold out" },
  { day: 0, label: "Sunday", hours: "7am till sold out" },
];

function bakeryStatus(now: Date): string {
  const day = now.getDay();
  const hour = now.getHours();
  if (OPEN_DAYS.has(day) && hour >= 7 && hour < 12) return "Open now, until it's gone";
  if (OPEN_DAYS.has(day) && hour < 7) return "Opens today at 7am";
  for (let i = 1; i <= 7; i++) {
    const next = (day + i) % 7;
    if (OPEN_DAYS.has(next)) return `Closed now. Opens 7am ${i === 1 ? "tomorrow" : DAY_NAMES[next]}`;
  }
  return "Closed";
}

// Null until mounted, so the server never guesses the visitor's clock.
function useClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

function Button({ children, tone = "brick" }: { children: ReactNode; tone?: "brick" | "butter" | "soot" }) {
  const c = { brick: [BRICK, FLOUR], butter: [BUTTER, SOOT], soot: [SOOT, FLOUR] }[tone];
  return (
    <a
      href="#contact"
      className="gh-btn inline-flex min-h-[54px] items-center justify-center whitespace-nowrap px-7 text-[17px] font-bold tracking-[-0.01em]"
      style={{ background: c[0], color: c[1], borderRadius: "var(--d-radius)" }}
    >
      {children}
    </a>
  );
}

function Nav({ status, solid }: { status: string; solid?: boolean }) {
  return (
    <header
      className={`${solid ? "relative pb-5" : "absolute inset-x-0 top-0"} z-20 flex items-start justify-between gap-6 pt-[72px] ${gutter}`}
      style={{ color: FLOUR, background: solid ? SOOT : undefined }}
    >
      <p className="gh-h max-w-[9ch] text-[22px] leading-[0.95] md:max-w-none">
        {NAME}
        <span className="mt-1.5 block text-[13px] font-medium tracking-normal">Demo build</span>
      </p>
      <nav className="hidden gap-8 pt-0.5 text-[16px] font-semibold md:flex" aria-label="Section">
        {[
          ["The morning", "#work"],
          ["Menu", "#services"],
          ["Story", "#about"],
          ["Visit", "#contact"],
        ].map(([label, href]) => (
          <a key={href} href={href} className="gh-link">
            {label}
          </a>
        ))}
      </nav>
      <p className="max-w-[17ch] pt-0.5 text-right text-[15px] font-semibold leading-[1.35] md:max-w-none md:text-[16px]">{status}</p>
    </header>
  );
}

function Hero({ status }: { status: string }) {
  return (
    <Drift className="relative h-[100svh] min-h-[660px] overflow-hidden" style={{ background: SOOT, color: FLOUR }}>
      <div className="gh-oven absolute inset-x-0 top-0" style={{ transform: "translate3d(0, calc(var(--v) * 16svh), 0)" }}>
        <Image
          src="/demos/bakery/oven.webp"
          alt="A loaf coming out of a glowing brick oven on a peel"
          fill
          priority
          sizes="(min-width: 768px) 100vw, 130vh"
          className="gh-settle object-cover"
          style={{ objectPosition: "54% 100%" }}
        />
        <div className="absolute inset-x-0 top-0 h-[180px]" style={{ background: "linear-gradient(180deg, rgba(27,13,8,.86), rgba(27,13,8,0))" }} />
        <div className="absolute inset-x-0 -bottom-px h-[34%]" style={{ background: `linear-gradient(0deg, ${SOOT} 6%, rgba(27,13,8,0))` }} />
      </div>
      <Nav status={status} />
      <div className={`absolute inset-x-0 bottom-0 pb-7 md:pb-9 ${gutter}`}>
        <h1 className="gh-h gh-hero-type" style={{ color: BUTTER }}>
          <span className="block md:inline-block"><Lines load delay={150} lines={["Baked at 4am."]} /></span>{" "}
          <span className="block md:inline-block"><Lines load delay={300} lines={["Gone by noon."]} /></span>
        </h1>
        <div className="mt-4 flex flex-col gap-5 md:mt-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[46ch] text-[17px] leading-[1.5] md:text-[19px]">
            Sourdough, morning buns, and one very good cookie. Small batches, every morning, in Sayville.
          </p>
          <div className="flex items-center gap-6 md:pr-20">
            <Button tone="butter">Order ahead</Button>
            <a href={TEL} className="gh-link inline-flex min-h-[44px] items-center whitespace-nowrap text-[17px] font-bold tabular-nums">
              <span className="md:hidden">Call us</span>
              <span className="hidden md:inline">{PHONE}</span>
            </a>
          </div>
        </div>
      </div>
    </Drift>
  );
}

// ── The morning. Three sticky screens, each sliding over the last: plain CSS,
// so it works the same with no JS. The room gets lighter each time.
function Hour({
  time,
  line,
  body,
  bg,
  fg,
  children,
}: {
  time: string;
  line: string;
  body: string;
  bg: string;
  fg: string;
  children: ReactNode;
}) {
  return (
    <article className="gh-hour sticky top-0 flex h-[100svh] flex-col overflow-hidden md:block" style={{ background: bg, color: fg }}>
      {children}
      <div className={`relative z-10 mt-auto pb-24 pt-6 md:absolute md:bottom-0 md:left-0 md:pb-12 ${gutter}`}>
        <h3 className="gh-h gh-time">{time}</h3>
        <p className="gh-h mt-4 max-w-[16ch] text-[28px] leading-[1] md:mt-6 md:text-[40px]">{line}</p>
        <p className="mt-3 max-w-[38ch] text-[17px] leading-[1.5] md:text-[18px]">{body}</p>
      </div>
    </article>
  );
}

function HourPhoto({ i, src, alt, pos, sizes, className }: { i: number; src: string; alt: string; pos: string; sizes: string; className: string }) {
  const w = WORK[i];
  return (
    <figure className={className}>
      <DriftPhoto src={src} alt={alt} position={pos} sizes={sizes} travel={8} className="h-full w-full" />
      {w && (
        <figcaption className={`absolute bottom-0 right-0 px-4 py-3 text-[14px] font-semibold md:text-[15px] ${i === 1 ? "md:pr-28" : ""}`} style={{ background: SOOT, color: FLOUR }}>
          {w.tag}. <span className="font-normal">{w.caption}</span>
        </figcaption>
      )}
    </figure>
  );
}

function Morning() {
  return (
    <section id="work" className={`relative ${anchor}`}>
      <h2 className="sr-only">The morning, 4am to noon</h2>
      <Hour time="4am" line="Lights on, dough out." body="Mixed by hand, shaped on a floured bench. The sourdough has already had 36 hours." bg={SOOT} fg={FLOUR}>
        <HourPhoto
          i={0}
          src="/demos/bakery/bakehouse-bench.webp"
          alt="Proofed loaves in baskets on a floured bench, the oven lit behind them and blue dawn in the window"
          pos="58% 50%"
          sizes="(min-width: 768px) 150vh, 160vh"
          className="relative h-[56svh] w-full md:absolute md:right-0 md:top-0 md:h-[72svh] md:w-[74%]"
        />
      </Hour>
      <Hour time="7am" line="Doors open." body="Bread comes out of the oven as you come in. If it's in the case, we baked it here this morning." bg={BRICK} fg={FLOUR}>
        <HourPhoto
          i={1}
          src="/previews/firstBakeryImage.webp"
          alt="The pastry case, shelves of croissants, twists and rolls"
          pos="40% 50%"
          sizes="(min-width: 768px) 120vh, 160vw"
          className="relative h-[56svh] w-full md:absolute md:right-0 md:top-0 md:h-full md:w-[58%]"
        />
      </Hour>
      <Hour time="10am" line="Filling the case again." body="Small batches all morning. When the case is empty, that's the day." bg={BUTTER} fg={SOOT}>
        <HourPhoto
          i={2}
          src="/demos/bakery/the-case.webp"
          alt="Trays of chocolate chip cookies and rosemary focaccia"
          pos="50% 92%"
          sizes="(min-width: 768px) 60vw, 100vw"
          className="relative h-[56svh] w-full md:absolute md:right-10 md:top-[84px] md:h-[46svh] md:w-[56%] lg:right-14"
        />
      </Hour>
    </section>
  );
}

// ── Signature: the menu. The active item is whichever row you point at or
// focus; on phones it is the row crossing the middle of the screen.
function Menu() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const list = listRef.current;
    if (!list || window.matchMedia("(min-width: 768px) and (hover: hover)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-56% 0px -26% 0px" },
    );
    list.querySelectorAll("[data-i]").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  return (
    <section id="services" className={`relative z-10 ${anchor}`} style={{ background: FLOUR, color: SOOT }}>
      <div className="md:grid md:min-h-[100svh] md:grid-cols-[1.45fr_1fr]">
        <div className="sticky top-0 z-10 h-[46svh] overflow-hidden md:order-2 md:h-[100svh]" style={{ background: BUTTER }}>
          {MENU.map((m, i) => (
            <div key={m.name} className="gh-shot absolute inset-0" data-on={i === active} aria-hidden={i !== active}>
              <Image src={m.img} alt={m.name} fill sizes="(min-width: 768px) 60vw, 130vw" className="object-cover" style={{ objectPosition: m.pos }} />
            </div>
          ))}
        </div>
        <div className={`flex flex-col justify-center py-10 md:py-24 ${gutter}`}>
          <h2 className="text-[17px] font-semibold md:text-[19px]">On the counter, until noon</h2>
          <ul ref={listRef} className="mt-4 md:mt-8">
            {MENU.map((m, i) => (
              <li key={m.name} data-i={i} data-on={i === active} className="gh-item border-t" style={{ borderColor: "var(--d-line)" }} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}>
                <a href="#contact" onFocus={() => setActive(i)} className="block py-8 md:py-5" aria-label={`${m.name}, ${m.price}. ${m.desc}`}>
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="gh-h gh-item-name">{m.name}</span>
                    <span className="shrink-0 whitespace-nowrap text-[17px] font-bold tabular-nums md:text-[21px]">{m.price}</span>
                  </span>
                  <span className="gh-item-desc mt-2 block max-w-[46ch] text-[17px] leading-[1.5] md:text-[18px]">{m.desc}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Cakes() {
  return (
    <section className="relative grid overflow-hidden md:grid-cols-[1fr_1.1fr]" style={{ background: BRICK, color: FLOUR }}>
      <DriftPhoto
        src="/demos/bakery/cake.webp"
        alt="A pale green buttercream cake topped with piped orange and red flowers"
        sizes="(min-width: 768px) 50vw, 100vw"
        position="50% 40%"
        className="aspect-[4/5] md:aspect-auto md:min-h-[96svh]"
      />
      <div className={`flex flex-col justify-center py-16 md:py-24 ${gutter}`}>
        <h2 className="gh-h text-[clamp(58px,8.6vw,136px)] leading-[0.84]">
          <Lines lines={["Need", "a cake?", <span key="c" style={{ color: BUTTER }}>Two days.</span>]} />
        </h2>
        <p className="mt-8 max-w-[36ch] text-[19px] leading-[1.5]">
          Vanilla or chocolate, sized for the table, from $45. Order two days ahead and it&apos;s ready when you walk in.
        </p>
        <div className="mt-8">
          <Button tone="butter">Order a cake</Button>
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section id="about" className={`${anchor} py-20 md:py-32 ${gutter}`} style={{ background: FLOUR, color: SOOT }}>
      <div className="md:grid md:grid-cols-12">
        <h2 className="sr-only">Our story</h2>
        <p className="gh-h text-[clamp(32px,4.7vw,72px)] leading-[1] md:col-span-11">
          We&apos;re a small bakehouse that does a few things, every day, instead of a long menu we phone in.
        </p>
        <p className="mt-8 max-w-[44ch] text-[18px] leading-[1.6] md:col-span-5 md:col-start-7 md:mt-14 md:text-[20px]">
          Sourdough on a long ferment. Pastry out before the morning rush. Cakes to order. Nothing is trucked in, and when the case is empty we&apos;re proud of it.
        </p>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section className={`pb-20 md:pb-28 ${gutter}`} style={{ background: FLOUR, color: SOOT }}>
      <h2 className="gh-h text-[clamp(38px,5vw,76px)] leading-[0.9]">Before you order</h2>
      <div className="mt-8 border-b md:mt-12" style={{ borderColor: "var(--d-line)" }}>
        {FAQ.map((f, i) => (
          <details key={f.q} open={i === 0} className="gh-faq border-t" style={{ borderColor: "var(--d-line)" }}>
            <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-[20px] font-bold tracking-[-0.02em] md:text-[26px]">
              {f.q}
              <span aria-hidden className="gh-plus shrink-0 text-[28px] font-medium leading-none" style={{ color: BRICK }}>
                +
              </span>
            </summary>
            <p className="max-w-[60ch] pb-7 text-[17px] leading-[1.6] md:text-[19px]">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Visit({ status, today }: { status: string; today: number | null }) {
  return (
    <section id="contact" className={`${anchor} pt-24 md:pt-28 ${gutter}`} style={{ background: BUTTER, color: SOOT }}>
      <h2 className="gh-h text-[clamp(64px,14.4vw,230px)] leading-[0.8]">
        <Lines lines={["Come hungry."]} />
      </h2>
      <div className="mt-12 grid gap-12 pb-16 md:mt-20 md:grid-cols-[1.1fr_1fr] md:gap-20 md:pb-24">
        <div>
          <a href={TEL} className="gh-h gh-link inline-block text-[clamp(36px,4.6vw,70px)] leading-[1.05]">
            {PHONE}
          </a>
          <br />
          <a href={`mailto:${EMAIL}`} className="gh-link mt-2 inline-flex min-h-[44px] items-center text-[19px] font-semibold">
            {EMAIL}
          </a>
          <p className="mt-6 max-w-[38ch] text-[19px] leading-[1.5]">
            22 Main St, Sayville, NY. Order by 8pm and your bag is on the shelf with your name on it. Cakes need two days.
          </p>
          <a href={TEL} className="gh-btn mt-8 inline-flex min-h-[54px] items-center px-7 text-[17px] font-bold" style={{ background: SOOT, color: FLOUR, borderRadius: "var(--d-radius)" }}>
            Call in an order
          </a>
        </div>
        <div>
          <p className="text-[19px] font-bold">{status}</p>
          <table className="mt-4 w-full text-left text-[17px] md:text-[18px]">
            <caption className="sr-only">Opening hours</caption>
            <tbody>
              {HOURS_ROWS.map((r) => {
                const on = r.day === today;
                return (
                  <tr key={r.day} className="border-t" style={{ borderColor: "rgba(27,13,8,.28)", background: on ? SOOT : undefined, color: on ? BUTTER : undefined }}>
                    <th scope="row" className="py-2.5 pl-3 font-semibold">
                      {r.label}
                      {on && <span className="font-normal">, today</span>}
                    </th>
                    <td className="py-2.5 pr-3 text-right">{r.hours}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

const CSS = `
.gh-h { font-family: var(--d-display); font-weight: 900; letter-spacing: -0.048em; word-spacing: .06em; }
.gh-h .dm-mask { padding-bottom: .3em; margin-bottom: -.3em; }
.gh-hero-type { font-size: clamp(42px, 13.1vw, 96px); line-height: .9; white-space: nowrap; }
@media (min-width: 768px) { .gh-hero-type { font-size: 7.3vw; } }
.gh-oven { height: 74svh; }
@media (min-width: 768px) { .gh-oven { height: 88svh; } }
@keyframes gh-settle { from { transform: scale(1.09); } }
.gh-settle { transform-origin: 50% 60%; animation: gh-settle 1800ms cubic-bezier(.16,1,.3,1) both; }
.gh-time { font-size: clamp(104px, 34vw, 170px); line-height: .74; letter-spacing: -.05em; }
@media (min-width: 768px) { .gh-time { font-size: min(27vw, 50svh); } }

.gh-link { text-underline-offset: 5px; text-decoration-thickness: 2px; }
.gh-btn { transition: transform 200ms cubic-bezier(.16,1,.3,1), filter 200ms; }
.gh-btn:active { transform: scale(.97); }
.demo-shell a:focus-visible, .demo-shell summary:focus-visible { outline: 3px solid currentColor; outline-offset: 4px; }
@media (hover: hover) { .gh-link:hover { text-decoration-line: underline; } .gh-btn:hover { filter: brightness(1.08); } }

/* The new photo wipes up over the old one, which softens and holds under it. */
.gh-shot { clip-path: inset(100% 0 0 0); filter: blur(14px); z-index: 1; transition: clip-path 0s 900ms, filter 700ms; }
.gh-shot img { transform: scale(1.14); transition: transform 1100ms cubic-bezier(.76,0,.24,1); }
.gh-shot[data-on="true"] { clip-path: inset(0); filter: blur(0); z-index: 2; transition: clip-path 900ms cubic-bezier(.76,0,.24,1), filter 900ms; }
.gh-shot[data-on="true"] img { transform: scale(1.02); }

.gh-item-name { font-size: clamp(38px, 11vw, 56px); line-height: .9; }
@media (min-width: 768px) { .gh-item-name { font-size: clamp(44px, 6.3vw, 104px); } }
.gh-item-name, .gh-item-desc { transition: transform 600ms cubic-bezier(.16,1,.3,1), color 300ms; }
.gh-item[data-on="true"] .gh-item-name { color: ${BRICK}; }
@media (min-width: 768px) { .gh-item[data-on="true"] .gh-item-name { transform: translateX(.16em); } }

.gh-faq summary::-webkit-details-marker { display: none; }
.gh-plus { transition: transform 300ms cubic-bezier(.16,1,.3,1); }
.gh-faq[open] .gh-plus { transform: rotate(45deg); }

.gh-mq [role="marquee"] { border: 0 !important; padding-block: 1.4rem; }
.gh-mq [role="marquee"] span { color: ${SOOT} !important; font-weight: 900; font-size: clamp(40px, 6vw, 88px); letter-spacing: -.048em; line-height: 1; }
.gh-mq [role="marquee"] span span span { padding-inline: .28em; }
.gh-mq [role="marquee"] span[aria-hidden] { font-size: 14px; color: ${BRICK} !important; }
@media (prefers-reduced-motion: reduce) {
  .gh-settle { animation: none; }
  .gh-hour { position: relative; }
  .gh-shot, .gh-shot img, .gh-shot[data-on="true"], .gh-item-name { transition: none; }
}
`;

export function BakeryDemo({ tier = "basic" }: { tier?: Tier }) {
  const now = useClock();
  const status = now ? bakeryStatus(now) : "Wed–Sun from 7am";
  return (
    <DemoShell accent={BRICK} theme={THEME}>
      <style>{CSS}</style>
      {tier === "premium" ? (
        <>
          <Nav status={status} solid />
          <RenovationScrollHero
            videoSrc="/videos/bakery-hero.mp4"
            posterSrc="/videos/bakery-hero-poster.jpg"
            eyebrow="Bakery, Sayville"
            line1="Baked at 4am."
            line2="Gone by noon."
            subline="Sourdough, morning buns, and one very good cookie, baked in small batches every morning. When the case is empty, that's the day."
            cta="Order ahead"
            dualTone
            scrollVh={500}
          />
        </>
      ) : (
        <Hero status={status} />
      )}
      <Morning />
      <Menu />
      <Cakes />
      <Story />
      <div className="gh-mq" style={{ background: BUTTER, "--d-line": "transparent" } as CSSProperties}>
        <DemoMarquee terms={["Sourdough", "Pastry", "Cakes", "Focaccia", "Cookies"]} />
      </div>
      <div className="pt-20 md:pt-28" style={{ background: FLOUR }}>
        <Questions />
      </div>
      <Visit status={status} today={now ? now.getDay() : null} />
      <footer className={`flex flex-wrap justify-between gap-x-10 gap-y-3 py-8 text-[15px] ${gutter}`} style={{ background: SOOT, color: FLOUR }}>
        <p>© 2026 {NAME}. Demo build, a sample business.</p>
        <p className="md:pr-20">Wed–Sun, 7am until sold out</p>
      </footer>
      <VilasCredit />
      <MobileStickyCta phone={PHONE} bookLabel="Order ahead" contactId="contact" />
    </DemoShell>
  );
}
