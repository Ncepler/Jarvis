// Style demo: a flower shop, "Wildstem Florals" (sample brand, not a client).
// Rebuilt 2026-12-23. The idea: the page is a cutting table. Real flower
// cut-outs sit on flat colour, the finished bouquet stands in front of the
// name, and the signature scene gathers the loose stems into that bouquet as
// you scroll. Whole sections change colour (blush, butter, green, pistachio).
// The cut-outs have pale edges, so they only ever sit on the light colours.

"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { DemoMarquee, DemoShell, MobileStickyCta, VilasCredit, type DemoTheme } from "./system";
import { Drift, DriftPhoto, Lines, Pinned } from "./motion";
import { FloristScrollHero } from "./FloristScrollHero";
import type { Tier } from "./VilasDemoBar";

const BLUSH = "#F7D3CF";
const BUTTER = "#F9EBB4";
const PISTACHIO = "#DCE6C3";
const GREEN = "#12372F";
const WINE = "#8C2A43";

const THEME: DemoTheme = {
  bg: BLUSH,
  surface: "#FFF6F2",
  fg: GREEN,
  body: "#2C4A41",
  muted: "#48635A",
  line: "rgba(18,55,47,.22)",
  accent: WINE,
  onAccent: "#FFF6F2",
  font: "var(--font-tight)",
  display: "var(--font-fraunces)",
  radius: "4px",
};

const NAME = "Wildstem Florals";
const PHONE = "(516) 555-0167";
const TEL = "tel:5165550167";
const EMAIL = "hello@wildstem.demo";
const ADDRESS = "14 Maple Ave, Rockville Centre, NY";
const HOURS = "Tue–Sat 9–6, Sun 10–2";

const gutter = "px-5 md:px-12 lg:px-16";
const anchor = "scroll-mt-16";

// People shop a florist by why they're buying.
const OCCASIONS = [
  { name: "Weddings", note: "From two tables to the whole room." },
  { name: "Sympathy", note: "Quiet, handled, sent same-day." },
  { name: "Everyday", note: "Loose, seasonal, no two alike." },
  { name: "Events", note: "Dinners, openings, the long table." },
];

const BOUQUETS = [
  { name: "Seasonal hand-tie", occasion: "Everyday", price: "from $55" },
  { name: "Garden-style ceremony arch", occasion: "Weddings", price: "let's talk" },
  { name: "Long-table dinner runner", occasion: "Events", price: "let's talk" },
  { name: "Soft white standing spray", occasion: "Sympathy", price: "let's talk" },
  { name: "Weekly café arrangement", occasion: "Weekly", price: "from $40 / wk" },
  { name: "Market bunch, wrapped", occasion: "Everyday", price: "from $28" },
];

const VALUES = [
  { h: "Arranged the morning it ships", p: "Nothing sits in a cooler for a week. We build it the day it goes out." },
  { h: "Seasonal and local where we can", p: "We buy what's actually good that week, so it looks picked, never produced." },
  { h: "A real local florist", p: "You talk to the people holding the shears on Maple Ave, not a 1‑800 order desk." },
];

const FAQ = [
  { q: "Do you deliver?", a: "Yes, same-day across Rockville Centre and nearby towns for orders placed by 2pm, and scheduled delivery beyond that." },
  { q: "How far ahead should I book a wedding?", a: "The best dates book a season out. Reach out early with the venue and the month and we'll bring ideas to a first call." },
  { q: "Can I just say a budget and let you design?", a: "Absolutely. That's most of what we do. Give us a number and a vibe and we'll run with it." },
  { q: "Do you do sympathy arrangements on short notice?", a: "We do, same-day when we can. Call the shop and we'll handle it gently." },
  { q: "Can I set up weekly flowers?", a: "Yes. A standing weekly order for the house or a business, billed simply, skip any week by text." },
];

// ── Cut-outs ───────────────────────────────────────────────────────────────
const CUT = {
  bouquet: { src: "/demos/florist/cut-bouquet.webp", w: 1074, h: 909 },
  roses: { src: "/demos/florist/cut-roses.webp", w: 309, h: 292 },
  peonies: { src: "/demos/florist/cut-peonies.webp", w: 303, h: 322 },
  ranunculus: { src: "/demos/florist/cut-ranunculus.webp", w: 215, h: 251 },
  eucalyptus: { src: "/demos/florist/cut-eucalyptus.webp", w: 367, h: 367 },
  paper: { src: "/demos/florist/cut-paper.webp", w: 329, h: 367 },
  ribbon: { src: "/demos/florist/cut-ribbon.webp", w: 249, h: 318 },
  stems: { src: "/demos/florist/cut-stems.webp", w: 283, h: 341 },
} as const;
type CutName = keyof typeof CUT;

function Cut({
  name,
  alt = "",
  className = "",
  style,
  priority,
  sizes = "300px",
}: {
  name: CutName;
  alt?: string;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
  sizes?: string;
}) {
  const c = CUT[name];
  return (
    <Image
      src={c.src}
      alt={alt}
      width={c.w}
      height={c.h}
      sizes={sizes}
      priority={priority}
      className={`pointer-events-none select-none ${className}`}
      style={style}
    />
  );
}

function Button({ children, tone = "wine", href = "#contact" }: { children: ReactNode; tone?: "wine" | "light"; href?: string }) {
  return (
    <a
      href={href}
      className="wf-btn inline-flex min-h-[52px] items-center justify-center whitespace-nowrap rounded-full px-7 text-[16px] font-semibold"
      style={tone === "wine" ? { background: WINE, color: "#FFF6F2" } : { background: BUTTER, color: GREEN }}
    >
      {children}
    </a>
  );
}

function Nav() {
  return (
    <header className={`relative z-20 flex items-center justify-between gap-6 pt-[72px] ${gutter}`} style={{ color: GREEN }}>
      <p className="text-[15px] font-semibold">
        {NAME} <span className="font-normal opacity-75">/ demo build</span>
      </p>
      <nav className="hidden gap-8 text-[15px] font-medium md:flex" aria-label="Section">
        {[
          ["The shop", "#about"],
          ["Occasions", "#services"],
          ["Prices", "#work"],
          ["Visit", "#contact"],
        ].map(([label, href]) => (
          <a key={href} href={href} className="wf-link py-2">
            {label}
          </a>
        ))}
      </nav>
      <a href={TEL} className="wf-link inline-flex min-h-[44px] items-center whitespace-nowrap text-[15px] font-semibold tabular-nums">
        {PHONE}
      </a>
    </header>
  );
}

// Writes --mx / --my (-1..1) on the hero so the loose flowers lean with the
// mouse. Mouse only, off under reduced motion.
function usePointerLean() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let raf = 0;
    const cur = { x: 0, y: 0 };
    const to = { x: 0, y: 0 };
    const tick = () => {
      cur.x += (to.x - cur.x) * 0.07;
      cur.y += (to.y - cur.y) * 0.07;
      el.style.setProperty("--mx", cur.x.toFixed(3));
      el.style.setProperty("--my", cur.y.toFixed(3));
      raf = Math.abs(to.x - cur.x) + Math.abs(to.y - cur.y) > 0.002 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      to.x = (e.clientX / window.innerWidth) * 2 - 1;
      to.y = (e.clientY / window.innerHeight) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    el.addEventListener("pointermove", move, { passive: true });
    return () => {
      el.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);
  return ref;
}

// `near` is how close the piece is to you: it scales both the scroll speed and
// the lean, so near things move more.
const LOOSE: { name: CutName; near: number; rot: number; cls: string }[] = [
  { name: "roses", near: 1.5, rot: -14, cls: "-left-[7%] top-[33%] w-[120px] md:left-[5%] md:top-[45%] md:w-[190px]" },
  { name: "ranunculus", near: 2.1, rot: 10, cls: "hidden md:block md:left-[20%] md:top-[47%] md:w-[96px]" },
  { name: "peonies", near: 1.1, rot: 12, cls: "-right-[8%] top-[27%] w-[116px] md:right-[4%] md:top-[42%] md:w-[205px]" },
];

function Hero() {
  const lean = usePointerLean();
  return (
    <div ref={lean} style={{ "--mx": 0, "--my": 0, background: BLUSH } as CSSProperties}>
      <Drift className="relative flex min-h-[100svh] flex-col overflow-hidden">
        <Nav />
        <h1
          className="wf-word relative text-center"
          style={{ transform: "translate3d(0, calc(var(--v) * 22svh), 0)" }}
        >
          <Lines load lines={["Wildstem"]} />
        </h1>

        {LOOSE.map((l) => (
          <div
            key={l.name}
            aria-hidden
            className={`absolute z-[1] ${l.cls}`}
            style={{
              transform: `translate3d(calc(var(--mx) * ${-12 * l.near}px), calc(var(--v) * ${-26 * l.near}svh + var(--my) * ${-9 * l.near}px), 0) rotate(calc(${l.rot}deg + var(--v) * ${l.near * 22}deg))`,
            }}
          >
            <Cut name={l.name} className="wf-pop h-auto w-full" style={{ "--d": `${500 + l.near * 160}ms` } as CSSProperties} priority />
          </div>
        ))}

        <div
          className="wf-hero-bq relative z-[2] mx-auto"
          style={{ transform: "translate3d(calc(var(--mx) * -7px), calc(var(--v) * -9svh), 0)" }}
        >
          <Cut
            name="bouquet"
            alt="A wrapped bouquet of roses, peonies and ranunculus tied with a rose ribbon"
            priority
            sizes="(min-width: 768px) 60vw, 100vw"
            className="wf-pop h-auto w-full"
            style={{ "--d": "180ms" } as CSSProperties}
          />
        </div>

        <div className={`relative z-[3] mt-auto grid gap-6 pb-8 pt-5 md:absolute md:inset-x-0 md:bottom-0 md:grid-cols-[minmax(0,330px)_minmax(0,300px)] md:items-end md:justify-between md:pb-12 ${gutter}`}>
          <div>
            <p className="wf-d text-[38px] leading-[1] md:text-[46px]">Picked, not produced.</p>
            <p className="mt-3 max-w-[34ch] text-[16px] leading-[1.5] md:text-[17px]">
              Seasonal stems, arranged the morning you order them. Walk in, call ahead, or have us keep the house in flowers.
            </p>
          </div>
          <div className="flex items-center gap-5 md:flex-col md:items-start md:pr-0">
            <Button>Order for pickup</Button>
            <p className="hidden text-[15px] leading-[1.45] md:block">
              14 Maple Ave, Rockville Centre
              <span className="block">{HOURS}</span>
            </p>
          </div>
        </div>
      </Drift>
    </div>
  );
}

// ── Signature: the bouquet gathers ─────────────────────────────────────────
// left/top/w are the piece's place inside the bouquet box (% of the box). dx/dy
// is where it starts, in vw/svh away from that place. a..b is its slice of --p.
type Piece = { name: CutName; l: number; t: number; w: number; dx: number; dy: number; r0: number; r1: number; a: number; b: number; z: number };
const PIECES: Piece[] = [
  { name: "stems", l: 34, t: 54, w: 27, dx: 24, dy: 24, r0: 96, r1: 30, a: 0.02, b: 0.3, z: 1 },
  { name: "eucalyptus", l: 2, t: 6, w: 38, dx: -14, dy: -30, r0: -70, r1: -22, a: 0.06, b: 0.36, z: 2 },
  { name: "paper", l: 34, t: 28, w: 34, dx: 32, dy: -8, r0: 70, r1: 34, a: 0.34, b: 0.62, z: 1 },
  { name: "peonies", l: 42, t: 6, w: 36, dx: 16, dy: -34, r0: 60, r1: 4, a: 0.14, b: 0.42, z: 4 },
  { name: "roses", l: 22, t: 14, w: 36, dx: -26, dy: 20, r0: -80, r1: -4, a: 0.18, b: 0.48, z: 5 },
  { name: "ranunculus", l: 63, t: 26, w: 21, dx: 24, dy: 6, r0: 80, r1: 14, a: 0.24, b: 0.52, z: 5 },
  { name: "ribbon", l: 38, t: 60, w: 23, dx: 4, dy: 40, r0: -60, r1: 0, a: 0.42, b: 0.7, z: 6 },
];
const MAKING = [
  { at: 0.02, text: "We buy what's good that week." },
  { at: 0.22, text: "We cut and arrange it the day it goes out." },
  { at: 0.44, text: "Paper, ribbon, tied by hand." },
  { at: 0.7, text: "Order by 2pm, it arrives today." },
];

function Gather() {
  return (
    <Pinned id="about" length={2.4} className="wf-gather" style={{ background: BUTTER, color: GREEN }}>
      <h2 className="sr-only">How a bouquet is made</h2>
      <div className={`flex h-full flex-col pt-[84px] md:grid md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] md:items-center md:pt-0 ${gutter}`}>
        <ol className="wf-d relative z-10 flex flex-col gap-3 text-[25px] leading-[1.08] md:gap-7 md:text-[clamp(32px,3.5vw,54px)]">
          {MAKING.map((m) => (
            <li
              key={m.at}
              className="wf-step"
              style={{ "--on": `clamp(0, calc((var(--p) - ${m.at}) * 12), 1)` } as CSSProperties}
            >
              {m.text}
            </li>
          ))}
        </ol>
        <div className="wf-box relative mx-auto">
          {PIECES.map((c) => (
            <div
              key={c.name}
              aria-hidden
              className="wf-piece absolute"
              style={
                {
                  left: `${c.l}%`,
                  top: `${c.t}%`,
                  width: `${c.w}%`,
                  zIndex: c.z,
                  "--k": `clamp(0, calc((var(--p) - ${c.a}) / ${(c.b - c.a).toFixed(2)}), 1)`,
                  "--dx": `${c.dx}vw`,
                  "--dy": `${c.dy}svh`,
                  "--r0": `${c.r0}deg`,
                  "--r1": `${c.r1}deg`,
                } as CSSProperties
              }
            >
              <Cut name={c.name} className="h-auto w-full" />
            </div>
          ))}
          <div className="wf-final absolute inset-0 z-10">
            <Cut name="bouquet" alt="The finished bouquet, wrapped and tied" sizes="(min-width: 768px) 50vw, 90vw" className="h-auto w-full" />
          </div>
        </div>
      </div>
    </Pinned>
  );
}

// ── The shop, in green ─────────────────────────────────────────────────────
function Shop() {
  return (
    <section className="grid md:grid-cols-[0.8fr_1.2fr]" style={{ background: GREEN, color: "#F6EFDF" }}>
      <DriftPhoto
        src="/previews/firstFloristImage.webp"
        alt="Buckets of pink, coral and cream peonies in the shop"
        sizes="(min-width: 768px) 60vw, 180vw"
        position="0% 50%"
        className="aspect-[5/7] md:aspect-auto md:min-h-[92svh]"
      />
      <div className={`flex flex-col justify-between gap-14 py-16 md:py-24 ${gutter}`}>
        <h2 className="wf-d text-[clamp(44px,6vw,92px)] leading-[0.95]">
          <Lines lines={["A small shop.", "Real flowers."]} />
        </h2>
        <div className="grid gap-9">
          {VALUES.map((v) => (
            <div key={v.h} className="max-w-[30rem]">
              <h3 className="wf-d text-[26px] leading-[1.15] md:text-[30px]" style={{ color: BUTTER }}>
                {v.h}
              </h3>
              <p className="mt-2 text-[17px] leading-[1.55]">{v.p}</p>
            </div>
          ))}
          <p className="text-[17px] leading-[1.55]">Family-run. Come in and talk to the maker.</p>
        </div>
      </div>
    </section>
  );
}

// ── Occasions as photo moments ─────────────────────────────────────────────
// The name sits on a tab of page colour cut into the photo's corner, so it is
// huge without ever sitting on the picture.
function Tab({ i, className = "" }: { i: number; className?: string }) {
  const o = OCCASIONS[i];
  if (!o) return null;
  return (
    <figcaption className={`absolute bottom-0 max-w-[88%] pt-4 md:pt-6 ${className}`} style={{ background: BLUSH, color: GREEN }}>
      <h3 className="wf-d text-[clamp(46px,8vw,124px)] leading-[0.86]">{o.name}</h3>
      <p className="mt-3 text-[17px] md:text-[19px]">{o.note}</p>
    </figcaption>
  );
}

function Occasions() {
  return (
    <section id="services" className={anchor} style={{ background: BLUSH }}>
      <h2 className="sr-only">Occasions</h2>
      <figure className="relative">
        <DriftPhoto
          src="/demos/florist/wedding-table.webp"
          alt="A long wooden table set for a wedding with a runner of roses and greenery"
          className="h-[70svh] md:h-[86svh]"
        />
        <Tab i={0} className="left-0 pl-5 pr-7 md:pl-16 md:pr-14" />
      </figure>

      <div className={`grid gap-14 py-16 md:grid-cols-12 md:gap-0 md:py-24 ${gutter}`}>
        <Drift className="md:col-span-5">
          <figure style={{ transform: "translate3d(0, calc(var(--v) * -30px), 0)" }}>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image src="/demos/florist/market-bunch.webp" alt="A market bunch wrapped in brown paper" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" style={{ objectPosition: "50% 70%" }} />
            </div>
            <figcaption className="pt-5">
              <h3 className="wf-d text-[clamp(46px,6vw,92px)] leading-[0.9]">{OCCASIONS[2]?.name}</h3>
              <p className="mt-2 text-[17px] md:text-[19px]">{OCCASIONS[2]?.note}</p>
            </figcaption>
          </figure>
        </Drift>
        <Drift className="md:col-span-5 md:col-start-8 md:mt-[12svh]">
          <figure style={{ transform: "translate3d(0, calc(var(--v) * -110px), 0)" }}>
            <figcaption className="pb-5">
              <h3 className="wf-d text-[clamp(46px,6vw,92px)] leading-[0.9]">{OCCASIONS[1]?.name}</h3>
              <p className="mt-2 text-[17px] md:text-[19px]">{OCCASIONS[1]?.note}</p>
            </figcaption>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image src="/demos/florist/sympathy-spray.webp" alt="A standing spray of white lilies and greenery" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" style={{ objectPosition: "50% 45%" }} />
            </div>
          </figure>
        </Drift>
      </div>

      <div className="grid md:grid-cols-[1.25fr_1fr]" style={{ background: GREEN, color: "#F6EFDF" }}>
        <figure className="relative">
          <DriftPhoto
            src="/demos/florist/long-table.webp"
            alt="A candlelit dinner table with a runner of coral flowers down its whole length"
            sizes="(min-width: 768px) 56vw, 100vw"
            travel={9}
            className="aspect-[4/5] md:aspect-auto md:h-[90svh]"
          />
          <Tab i={3} className="left-0 pl-5 pr-7 md:pl-16 md:pr-12" />
        </figure>
        <div className={`flex flex-col justify-center py-16 ${gutter}`}>
          <h2 className="wf-d text-[clamp(40px,4.6vw,70px)] leading-[0.98]">
            <Lines lines={["Getting married?", "Let's talk early."]} />
          </h2>
          <p className="mt-7 max-w-[32rem] text-[18px] leading-[1.6]">
            The best dates book a season out. Tell us the venue and the month, and we&apos;ll bring ideas to a first call. The call costs nothing.
          </p>
          <p className="mt-5 max-w-[32rem] text-[18px] leading-[1.6]">Everything is designed around your room and sourced that week.</p>
          <div className="mt-9">
            <Button tone="light">Start a wedding inquiry</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Prices, then the standing order ────────────────────────────────────────
function Prices() {
  return (
    <section id="work" className={anchor} style={{ background: PISTACHIO }}>
      <div className={`grid gap-12 py-20 md:grid-cols-[1.35fr_1fr] md:gap-16 md:py-28 ${gutter}`}>
        <div>
          <h2 className="wf-d text-[clamp(44px,6vw,92px)] leading-[0.95]">
            <Lines lines={["What it costs"]} />
          </h2>
          <ul className="mt-10 md:mt-14">
            {BOUQUETS.map((b) => (
              <li key={b.name} className="flex items-baseline justify-between gap-6 border-t py-4 md:py-5" style={{ borderColor: "var(--d-line)" }}>
                <span className="wf-d text-[22px] leading-[1.15] md:text-[32px]">{b.name}</span>
                <span className="shrink-0 text-[16px] font-semibold tabular-nums md:text-[19px]" style={{ color: WINE }}>
                  {b.price}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <Drift className="relative">
          <DriftPhoto
            src="/demos/florist/hand-tie.webp"
            alt="A seasonal hand-tie wrapped in paper on the shop bench"
            sizes="(min-width: 768px) 40vw, 100vw"
            position="46% 50%"
            className="aspect-[4/5] md:h-full"
          />
          <div aria-hidden className="absolute -bottom-12 left-[8%] w-[130px] md:w-[190px]" style={{ transform: "translate3d(0, calc(var(--v) * -70px), 0) rotate(calc(var(--v) * 14deg - 8deg))" }}>
            <Cut name="ribbon" className="h-auto w-full" />
          </div>
        </Drift>
      </div>
    </section>
  );
}

function Weekly() {
  return (
    <section className="grid md:grid-cols-[1fr_1.5fr]" style={{ background: BUTTER }}>
      <div className={`flex flex-col justify-center py-16 md:py-24 ${gutter}`}>
        <h2 className="wf-d text-[clamp(42px,5vw,76px)] leading-[0.95]">
          <Lines lines={["Fresh stems,", "every week."]} />
        </h2>
        <p className="mt-6 max-w-[30rem] text-[18px] leading-[1.6]">
          A standing order for the house, the restaurant, or the front desk, weekly or every other week. We pick what&apos;s best, from $40 a week. Skip any week by text.
        </p>
        <div className="mt-8">
          <Button>Start weekly flowers</Button>
        </div>
      </div>
      <DriftPhoto
        src="/demos/florist/cooler.webp"
        alt="The shop cooler, with buckets of garden roses, ranunculus and lisianthus"
        sizes="(min-width: 768px) 60vw, 100vw"
        position="62% 50%"
        className="aspect-[4/3] md:aspect-auto md:min-h-[76svh]"
      />
    </section>
  );
}

function Questions() {
  return (
    <section className={`py-20 md:py-28 ${gutter}`} style={{ background: BLUSH }}>
      <h2 className="wf-d text-[clamp(40px,4.6vw,68px)] leading-[0.98]">
        <Lines lines={["Worth knowing"]} />
      </h2>
      <dl className="mt-10 gap-x-16 md:mt-14 md:columns-2">
        {FAQ.map((f) => (
          <div key={f.q} className="mb-9 break-inside-avoid">
            <dt className="wf-d text-[23px] leading-[1.2] md:text-[27px]">{f.q}</dt>
            <dd className="mt-2 max-w-[36rem] text-[17px] leading-[1.6]">{f.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

// ── Walk in ────────────────────────────────────────────────────────────────
function Doorway() {
  return (
    <Pinned id="contact" length={1.45} still={0.3} className="wf-door" style={{ background: GREEN, color: "#FFF6F2" }}>
      <div
        className="absolute inset-0"
        style={{ transform: "scale(calc(1 + var(--p) * .32))", transformOrigin: "52% 56%" }}
      >
        <Image
          src="/demos/florist/doorway.webp"
          alt="Looking through the open green door into the shop, buckets of flowers on both sides"
          fill
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "54% 50%" }}
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1/2" style={{ background: "linear-gradient(0deg, rgba(8,20,18,.82), rgba(8,20,18,0))" }} />
      <div className={`absolute inset-x-0 bottom-0 grid gap-6 pb-10 md:grid-cols-[1fr_auto] md:items-end md:gap-12 md:pb-14 ${gutter}`}>
        <h2 className="wf-d text-[clamp(56px,10.5vw,168px)] leading-[0.86]" style={{ transform: "translate3d(0, calc((1 - var(--p)) * 5svh), 0)" }}>
          <Lines lines={["Come", "on in."]} />
        </h2>
        <address className="p-6 text-[17px] not-italic leading-[1.5] md:mr-6 md:w-[380px] md:p-8" style={{ background: BLUSH, color: GREEN }}>
          <a href={TEL} className="wf-d wf-link block text-[32px] leading-[1.2] md:text-[36px]">
            {PHONE}
          </a>
          <a href={`mailto:${EMAIL}`} className="wf-link inline-flex min-h-[44px] items-center">
            {EMAIL}
          </a>
          <p>{ADDRESS}</p>
          <p>{HOURS}</p>
          <p className="mt-3">Call ahead and it&apos;s wrapped when you get here.</p>
        </address>
      </div>
    </Pinned>
  );
}

const CSS = `
.wf-d { font-family: var(--d-display); font-weight: 480; letter-spacing: -0.035em; text-wrap: balance; }
.wf-d .dm-mask { padding-bottom: .26em; margin-bottom: -.26em; }
.wf-word { font-family: var(--d-display); font-weight: 560; letter-spacing: -0.055em; font-size: 23vw; line-height: .8; padding-top: 8px; color: ${WINE}; }
.wf-word .dm-mask { padding-bottom: .1em; margin-bottom: -.1em; }
.wf-hero-bq { width: min(108vw, 60svh, max(250px, 100svh - 376px)); max-width: none; margin-top: -6.5vw; }
@media (min-width: 768px) {
  .wf-word { font-size: 23.4vw; margin-top: -1vw; }
  .wf-hero-bq { width: min(56vw, 78svh); margin-top: -8.4vw; margin-bottom: -4svh; }
}
@keyframes wf-pop { from { opacity: 0; transform: translateY(60px) scale(.92); } }
.wf-pop { animation: wf-pop 1100ms cubic-bezier(.16,1,.3,1) var(--d, 0ms) both; }
.wf-link { text-underline-offset: 5px; text-decoration-thickness: 1px; }
.wf-btn { transition: transform 200ms cubic-bezier(.16,1,.3,1), filter 200ms; }
.wf-btn:active { transform: scale(.97); }
.demo-shell a:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
@media (hover: hover) { .wf-link:hover { text-decoration-line: underline; } .wf-btn:hover { filter: brightness(1.12); } }

.wf-step { opacity: calc(.42 + var(--on) * .58); transform: translate3d(calc(var(--on) * .35em), 0, 0); }
.wf-box { width: min(92vw, 56svh); aspect-ratio: 1074 / 909; margin-block: auto; }
@media (min-width: 768px) { .wf-box { width: min(48vw, 88svh); margin-block: 0; } }
.wf-piece {
  --e: calc(var(--k) * var(--k) * (3 - 2 * var(--k)));
  --f: calc(1 - var(--e));
  opacity: clamp(0, calc((.86 - var(--p)) * 14), 1);
  transform: translate3d(calc(var(--dx) * var(--f)), calc(var(--dy) * var(--f)), 0) rotate(calc(var(--r0) * var(--f) + var(--r1) * var(--e)));
  will-change: transform;
}
.wf-final {
  --g: clamp(0, calc((var(--p) - .68) * 9), 1);
  opacity: var(--g);
  transform: scale(calc(.93 + var(--g) * .07));
}
.wf-mq [role="marquee"] { border: 0 !important; padding-block: 1.1rem; }
.wf-mq [role="marquee"] span { color: ${GREEN} !important; font-family: var(--d-display); font-size: clamp(34px, 5vw, 68px); letter-spacing: -.03em; line-height: 1.1; }
.wf-mq [role="marquee"] span[aria-hidden] { font-size: 12px; color: ${WINE} !important; }
@media (prefers-reduced-motion: reduce) {
  .wf-pop { animation: none; }
  .wf-piece { display: none; }
}
`;

export function FloristDemo({ tier = "basic" }: { tier?: Tier }) {
  return (
    <DemoShell accent={WINE} theme={THEME}>
      <style>{CSS}</style>
      {tier === "premium" ? (
        <>
          <div className="pb-5" style={{ background: BLUSH }}>
            <Nav />
          </div>
          <FloristScrollHero
            eyebrow="Flower shop, Rockville Centre"
            line1="Picked,"
            line2="not produced."
            subline="Seasonal stems, arranged the morning you order them. Walk in, call ahead, or set up weekly flowers for the house."
            cta="Order for pickup"
          />
        </>
      ) : (
        <Hero />
      )}
      <Gather />
      <Shop />
      <div className="wf-mq" style={{ background: BUTTER }}>
        <DemoMarquee terms={["Weddings", "Events", "Daily", "Weekly", "Sympathy"]} />
      </div>
      <Occasions />
      <Prices />
      <Weekly />
      <Questions />
      <Doorway />
      <footer className={`flex flex-wrap justify-between gap-x-10 gap-y-3 py-8 text-[15px] ${gutter}`} style={{ background: GREEN, color: "#F6EFDF" }}>
        <p>© 2026 {NAME}. Demo build, a sample business.</p>
        <p className="md:pr-20">Rockville Centre and nearby Long Island towns</p>
      </footer>
      <VilasCredit />
      <MobileStickyCta phone={PHONE} bookLabel="Order" contactId="contact" />
    </DemoShell>
  );
}
