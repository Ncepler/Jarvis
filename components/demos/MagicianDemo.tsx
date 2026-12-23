"use client";

// Style demo: Elias Vane, close-up and stage magician (sample act, not a real
// performer). Rebuilt 2026-12-23. The curtain lifts once, the name stands
// between the man and his cards, and the signature is a hand of real cards you
// can pick from: the backs are the ones in the photograph, the faces are the
// shows. Black stage, one oxblood curtain, ivory for the playbill.

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { heroConceptFor } from "@/lib/heroConcepts";
import { MagicianCursor } from "./MagicianCursor";
import { Drift, DriftPhoto, Lines } from "./motion";
import { PremiumHeroMedia } from "./PremiumHeroMedia";
import { DemoMarquee, DemoShell, MobileStickyCta, VilasCredit, type DemoTheme } from "./system";
import type { Tier } from "./VilasDemoBar";

const MAGICIAN_HERO = heroConceptFor("demo-magician");

const STAGE = "#0B0707";
const CURTAIN = "#5F0F19";
const RED = "#A81D26";
const IVORY = "#F4EBDB";

const THEME: DemoTheme = {
  bg: STAGE,
  surface: "#1A1010",
  fg: IVORY,
  body: "#DDD0BD",
  muted: "#B9A994",
  line: "rgba(244,235,219,.24)",
  accent: IVORY,
  onAccent: STAGE,
  font: "var(--font-tight)",
  display: "var(--font-playfair)",
  radius: "3px",
};

const NAME = "Elias Vane";
const PHONE = "(516) 555-0199";
const TEL = "tel:5165550199";
const EMAIL = "hello@eliasvane.demo";

const gutter = "px-5 md:px-12 lg:px-16";
const anchor = "scroll-mt-0";

const PHRASES = ["Close-up", "Stage", "Mentalism", "Galas", "Weddings"];

const SHOWS = [
  { label: "Close-up & strolling", desc: "Cards and coins, inches from your eyes, table to table.", rank: "A", suit: "♠" },
  { label: "Stage illusions", desc: "Built for a room, not a table: the big-stage set.", rank: "K", suit: "♥" },
  { label: "Mentalism", desc: "Predictions and mind-reading that shouldn't be possible.", rank: "Q", suit: "♣" },
  { label: "Corporate & galas", desc: "A room full of strangers, talking about one thing after.", rank: "J", suit: "♦" },
  { label: "Private & weddings", desc: "The moment everyone still brings up months later.", rank: "10", suit: "♥" },
];

const REACTIONS = [
  { line: "“I still don’t know how he did the card thing. I’ve looked it up. Nothing explains it.”", who: "Corporate holiday party guest" },
  { line: "“Our whole table stopped talking. That never happens at a wedding.”", who: "Wedding guest" },
  { line: "“He read my mind. Actually read it. I’m still weirded out.”", who: "Gala attendee" },
];

const VENUES = ["Corporate events", "Galas & fundraisers", "Private parties", "Weddings", "Theaters & live shows"];

function Nav() {
  return (
    <header className={`absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-6 pt-[70px] ${gutter}`} style={{ color: IVORY }}>
      <p className="ev-d text-[19px] leading-[1.15]">
        {NAME}
        <span className="block text-[13px]" style={{ fontFamily: "var(--d-font)", letterSpacing: 0 }}>
          Demo build, sample act
        </span>
      </p>
      <nav className="hidden gap-9 text-[15px] md:flex" aria-label="Section">
        {[
          ["Shows", "#services"],
          ["Watch", "#work"],
          ["About", "#about"],
          ["Book", "#contact"],
        ].map(([label, href]) => (
          <a key={href} href={href} className="ev-link py-1">
            {label}
          </a>
        ))}
      </nav>
      <a href={TEL} className="ev-link whitespace-nowrap py-1 text-[15px] tabular-nums">
        {PHONE}
      </a>
    </header>
  );
}

// Lifts once, on its own, in CSS. Any key, tap or scroll sends it straight up.
function Curtain() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const skip = () => {
      if (ref.current) ref.current.style.display = "none";
    };
    const events = ["pointerdown", "keydown", "wheel", "touchmove"] as const;
    events.forEach((e) => window.addEventListener(e, skip, { once: true, passive: true }));
    return () => events.forEach((e) => window.removeEventListener(e, skip));
  }, []);
  return <div ref={ref} aria-hidden className="ev-curtain ev-folds pointer-events-none absolute inset-x-0 top-0 z-30 h-[106%]" />;
}

function Hero({ tier }: { tier: Tier }) {
  const premium = tier === "premium" && MAGICIAN_HERO;
  return (
    <Drift className="relative h-[100svh] min-h-[680px] overflow-hidden" style={{ background: STAGE }}>
      {premium ? (
        <PremiumHeroMedia concept={MAGICIAN_HERO} fallbackImage="/demos/magician/cards.webp" />
      ) : (
        <div className="ev-figure ev-figure-back absolute">
          <Image src="/demos/magician/portrait.webp" alt="Elias Vane in a black suit, face in shadow, holding a fan of red cards" fill priority sizes="(min-width: 768px) 96vh, 80vh" className="object-cover" />
        </div>
      )}
      <Nav />
      <h1 className="ev-d ev-name absolute inset-x-0 z-[1]" style={{ transform: "translate3d(0, calc(var(--v) * -10svh), 0)" }}>
        <Lines load delay={650} lines={["Elias"]} /> <Lines load delay={780} lines={["Vane"]} />
      </h1>
      {!premium && (
        <div aria-hidden className="ev-figure pointer-events-none absolute z-[2]">
          {/* the cards and hand, cut out of the same photograph, in register */}
          <Image src="/demos/magician/portrait-fan.webp" alt="" width={820} height={820} priority sizes="(min-width: 768px) 55vh, 48vh" className="absolute h-auto" style={{ left: "20%", top: "40%", width: "54.667%" }} />
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 z-[2] h-[24%] md:hidden" style={{ background: `linear-gradient(0deg, ${STAGE} 72%, rgba(11,7,7,0))` }} />
      <div className={`absolute inset-x-0 bottom-0 z-[3] flex flex-col gap-4 pb-8 md:flex-row md:items-end md:justify-between md:pb-12 ${gutter}`}>
        <p className="ev-d text-[25px] leading-[1.15] md:text-[34px]">
          You won&apos;t
          <br className="hidden md:block" /> believe your eyes.
        </p>
        <a href="#contact" className="ev-btn inline-flex min-h-[54px] items-center self-start whitespace-nowrap px-8 text-[17px] font-semibold md:mr-20 md:self-auto" style={{ background: IVORY, color: STAGE }}>
          Book the show
        </a>
      </div>
      <Curtain />
    </Drift>
  );
}

// ── Signature: pick a card ─────────────────────────────────────────────────
function CardBack({ className = "", sizes = "300px" }: { className?: string; sizes?: string }) {
  return (
    <span className={`ev-face ${className}`}>
      <span className="absolute inset-[4.5%] overflow-hidden rounded-[.35em]">
        <Image src="/demos/magician/card-back.webp" alt="" fill sizes={sizes} />
      </span>
    </span>
  );
}

const isRed = (suit: string) => suit === "♥" || suit === "♦";

function PickACard() {
  const [picked, setPicked] = useState<number | null>(null);
  const mid = (SHOWS.length - 1) / 2;
  const show = picked === null ? null : SHOWS[picked];
  return (
    <section id="services" className={`ev-folds relative overflow-hidden ${anchor}`} style={{ color: IVORY }}>
      <Drift className={`relative flex min-h-[92svh] flex-col items-center pb-24 pt-[84px] md:min-h-[100svh] md:pb-14 md:pt-[96px] ${gutter}`}>
        <h2 className="ev-d text-center text-[clamp(62px,11vw,176px)] leading-[0.9]">
          <Lines lines={["Pick a card."]} />
        </h2>
        <div className="ev-fan relative w-full flex-1" data-picked={picked !== null}>
          {SHOWS.map((s, i) => (
            <button
              key={s.label}
              type="button"
              className="ev-card"
              data-on={picked === i}
              aria-pressed={picked === i}
              aria-label={picked === i ? `${s.label}. ${s.desc} Put it back.` : `Turn over card ${i + 1} of ${SHOWS.length}`}
              onClick={() => setPicked((p) => (p === i ? null : i))}
              style={{ "--i": i - mid, "--a": Math.abs(i - mid) } as CSSProperties}
            >
              <span className="ev-flip">
                <CardBack />
                <span className="ev-face ev-front" style={{ color: isRed(s.suit ?? "") ? RED : "#17100E" }}>
                  <span className="ev-index">
                    {s.rank}
                    <br />
                    {s.suit}
                    {"\uFE0E"}
                  </span>
                  <span className="ev-pip">
                    {s.suit}
                    {"\uFE0E"}
                  </span>
                  <span className="ev-label ev-d">{s.label}</span>
                  <span className="ev-desc">{s.desc}</span>
                  <span className="ev-index ev-index-b">
                    {s.rank}
                    <br />
                    {s.suit}
                    {"\uFE0E"}
                  </span>
                </span>
              </span>
            </button>
          ))}
        </div>
        <p className="relative z-20 flex min-h-[44px] flex-wrap items-center justify-center gap-x-6 text-center text-[17px]" aria-live="polite">
          {show ? (
            <>
              <button type="button" className="ev-link min-h-[44px] underline" onClick={() => setPicked(null)}>
                Put it back
              </button>
              <a href="#contact" className="ev-link inline-flex min-h-[44px] items-center underline">
                Ask about this one
              </a>
            </>
          ) : (
            <span className="ev-hint">Five cards, five kinds of show. Tap one.</span>
          )}
        </p>
      </Drift>
    </section>
  );
}

// ── Watch it happen. The photograph, with more cards thrown between you and
// it. `near` sets size, blur and speed together.
const THROWN = [
  { l: "8%", t: "58%", near: 0.7, r: -24, y: 38 },
  { l: "66%", t: "9%", near: 0.42, r: 18, y: -46 },
  { l: "86%", t: "22%", near: 0.55, r: 34, y: 50 },
  { l: "72%", t: "78%", near: 1.5, r: -38, y: -30 },
];

function Watch() {
  return (
    <section id="work" className={anchor} style={{ background: "#000" }}>
      <Drift className="relative h-[92svh] overflow-hidden md:h-[112svh]">
        <div className="ev-hands-box absolute inset-x-0 -inset-y-[7%]" style={{ transform: "translate3d(0, calc(var(--v) * 6%), 0)" }}>
          <Image src="/demos/magician/cards.webp" alt="Two hands in the dark with red playing cards flying between them" fill sizes="(min-width: 768px) 112vw, 180vh" className="ev-hands object-cover" />
        </div>
        <h2 className={`ev-d absolute left-0 top-[88px] z-[1] text-[clamp(60px,7.6vw,124px)] leading-[0.9] md:top-[104px] ${gutter}`}>
          <Lines lines={["Watch", "it happen."]} />
        </h2>
        {THROWN.map((c) => (
          <div
            key={c.l}
            aria-hidden
            className="ev-thrown absolute"
            style={
              {
                left: c.l,
                top: c.t,
                zIndex: c.near > 1 ? 2 : 0,
                "--cw": `calc(${c.near} * clamp(90px, 13vw, 200px))`,
                filter: c.near > 1 ? "blur(3px)" : c.near < 0.5 ? "blur(1px) brightness(.6)" : "brightness(.85)",
                transform: `translate3d(0, calc(var(--v) * ${-70 * c.near}svh), 0) perspective(900px) rotate(calc(${c.r}deg + var(--v) * ${c.r * 2}deg)) rotateY(calc(${c.y}deg + var(--v) * ${c.y * 1.6}deg)) rotateX(24deg)`,
              } as CSSProperties
            }
          >
            <CardBack sizes="240px" />
          </div>
        ))}
      </Drift>
    </section>
  );
}

// ── The playbill: what people say, then where he works, set like a poster. ──
function Playbill() {
  return (
    <section style={{ background: IVORY, color: "#1A0F0D" }}>
      <div className={`py-20 md:py-28 ${gutter}`}>
        <h2 className="ev-d text-[clamp(44px,6.4vw,104px)] leading-[0.95]">
          <Lines lines={["What the room", "says after."]} />
        </h2>
        <p className="mt-4 text-[15px]">Illustrative reactions for this demo, not real client quotes.</p>
        <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12 md:gap-x-10 md:gap-y-14">
          {REACTIONS.map((r, i) => (
            <figure key={r.line} className={["md:col-span-9", "md:col-span-5 md:col-start-2", "md:col-span-5"][i % 3]}>
              <blockquote className={`ev-d leading-[1.14] ${i % 3 === 0 ? "text-[32px] md:text-[58px]" : "text-[26px] md:text-[36px]"}`} style={{ color: i % 3 === 0 ? RED : undefined }}>
                {r.line}
              </blockquote>
              <figcaption className="mt-4 text-[16px]">{r.who}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className={`border-t pb-16 pt-8 text-center md:pb-20 ${gutter}`} style={{ borderColor: "#1A0F0D" }}>
        <h2 className="text-[17px] font-semibold md:text-[20px]">Any room with people paying attention</h2>
        <ul className="ev-d mt-4 md:mt-6">
          {VENUES.map((v, i) => (
            <li key={v} className="whitespace-nowrap leading-[1.04]" style={{ fontSize: `min(${(172 / v.length).toFixed(2)}vw, 17vw)`, color: i % 2 ? RED : undefined }}>
              {v}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className={`grid md:grid-cols-[1.1fr_1fr] ${anchor}`} style={{ background: STAGE, color: IVORY }}>
      <DriftPhoto
        src="/demos/magician/portrait.webp"
        alt="Elias Vane, his face half lit from below"
        sizes="(min-width: 768px) 56vw, 110vw"
        position="50% 0%"
        className="ev-closeup aspect-square md:aspect-auto md:min-h-[96svh]"
      />
      <div className={`flex flex-col justify-center py-16 md:py-24 ${gutter}`}>
        <h2 className="ev-d text-[clamp(42px,5.2vw,82px)] leading-[0.98]">
          <Lines lines={["No smoke machines.", "No cartoon", "top hat."]} />
        </h2>
        <p className="mt-8 max-w-[34rem] text-[18px] leading-[1.65]" style={{ color: "var(--d-body)" }}>
          Elias started with a deck of cards and an audience of one: himself, in a mirror, for longer than he&apos;d like to admit. These days it&apos;s close-up rooms, full stages, and the occasional wedding.
        </p>
        <p className="mt-4 max-w-[34rem] text-[18px] leading-[1.65]" style={{ color: "var(--d-body)" }}>
          The method never changes. Get close enough that people stop looking for the seam, then give them a moment they can&apos;t explain.
        </p>
      </div>
    </section>
  );
}

function Booking() {
  return (
    <section id="contact" className={`ev-folds pt-28 md:pt-32 ${anchor} ${gutter}`} style={{ color: IVORY }}>
      <h2 className="ev-d text-[clamp(60px,14.2vw,228px)] leading-[0.86]">
        <Lines lines={["Book", "the show."]} />
      </h2>
      <div className="mt-12 grid gap-10 pb-20 md:mt-20 md:grid-cols-[1fr_1.1fr] md:gap-20 md:pb-28">
        <p className="max-w-[34rem] text-[19px] leading-[1.6]">
          Tell me the date and the room. I&apos;ll tell you what fits: close-up for cocktail hour, a stage set for the main event, or both.
        </p>
        <div>
          <a href={TEL} className="ev-d ev-link block text-[clamp(38px,4.8vw,74px)] leading-[1.05]">
            {PHONE}
          </a>
          <a href={`mailto:${EMAIL}`} className="ev-link mt-3 inline-flex min-h-[44px] items-center text-[19px]">
            {EMAIL}
          </a>
          <p className="mt-2 text-[17px]">Based on Long Island, NY. Available across the tri-state area.</p>
        </div>
      </div>
    </section>
  );
}

// Every card face up in a plain grid. Used for reduced motion and for no JS.
const FACE_UP = `
  .ev-fan { display: flex; flex-wrap: wrap; justify-content: center; gap: 18px; padding-block: 32px; --cw: 250px; }
  .ev-card, .ev-fan[data-picked="true"] .ev-card { position: relative; left: auto; top: auto; margin: 0; transform: none; transition: none; filter: none; }
  .ev-flip, .ev-card[data-on="true"] .ev-flip { transform: rotateY(180deg); transition: none; }
  .ev-hint { display: none; }
`;

const CSS = `
.ev-d { font-family: var(--d-display); font-weight: 500; letter-spacing: -0.03em; }
.ev-d .dm-mask { padding-bottom: .26em; margin-bottom: -.26em; }
.ev-link { text-underline-offset: 5px; text-decoration-thickness: 1px; }
.ev-btn { transition: transform 200ms cubic-bezier(.16,1,.3,1), filter 200ms; }
.ev-btn:active { transform: scale(.97); }
.demo-shell :is(a, button):focus-visible { outline: 2px solid ${IVORY}; outline-offset: 4px; }
@media (hover: hover) { .ev-link:hover { text-decoration-line: underline; } .ev-btn:hover { filter: brightness(.9); } }

/* velvet: long soft folds, nothing drawn */
.ev-folds {
  background-color: ${CURTAIN};
  background-image:
    linear-gradient(180deg, rgba(20,2,4,.5), rgba(20,2,4,0) 26%, rgba(20,2,4,0) 70%, rgba(20,2,4,.42)),
    repeating-linear-gradient(90deg, rgba(20,2,4,.42) 0, rgba(190,40,50,.16) 3.1vw, rgba(20,2,4,.1) 5.2vw, rgba(170,34,44,.12) 7.4vw, rgba(20,2,4,.42) 9.7vw);
}
.ev-curtain { animation: ev-lift 1150ms cubic-bezier(.76,0,.24,1) 350ms both; }
@keyframes ev-lift { to { transform: translateY(-101%); } }

.ev-figure { --fh: 88svh; height: var(--fh); width: calc(var(--fh) * .75); left: 50%; top: 34px; margin-left: calc(var(--fh) * -.375); transform: translate3d(0, calc(var(--v) * 8svh), 0); }
.ev-figure-back { -webkit-mask-image: linear-gradient(90deg, transparent, #000 16%, #000 84%, transparent); mask-image: linear-gradient(90deg, transparent, #000 16%, #000 84%, transparent); }
.ev-name { font-size: 39vw; line-height: .8; top: 30svh; padding-inline: 14px; color: ${IVORY}; }
.ev-name .dm-lines:last-child { text-align: right; margin-top: 17svh; }
@media (max-width: 767px) and (max-height: 760px) { .ev-name { top: 156px; } .ev-name .dm-lines:last-child { margin-top: 96px; } }
@media (min-width: 768px) {
  .ev-figure { --fh: 128svh; top: 0; }
  .ev-name { font-size: min(17.6vw, 36svh); display: flex; justify-content: space-between; top: 50svh; padding-inline: 2.2vw; }
  .ev-name .dm-lines:last-child { margin-top: 0; }
}
.ev-closeup img { transform: scale(1.75); transform-origin: 54% 12%; }
@media (max-width: 767px) { .ev-hands { object-position: 60% 50%; } .ev-hands-box { top: 24% !important; } }

.ev-fan { --cw: min(41vw, 25svh); --step: .36; --turn: 10deg; --pick: 1.8; --py: .02; perspective: 1500px; min-height: 440px; }
@media (min-width: 768px) { .ev-fan { --cw: min(17vw, 30svh); --step: .8; --turn: 7deg; --pick: 1.32; --py: .05; min-height: 420px; } }
.ev-face { position: absolute; inset: 0; display: block; background: #F7F1E6; border-radius: .8em; backface-visibility: hidden; -webkit-backface-visibility: hidden; box-shadow: 0 1px 1px rgba(0,0,0,.25), 0 14px 30px rgba(12,1,2,.42); }
.ev-card, .ev-thrown { width: var(--cw); aspect-ratio: 5 / 7; font-size: calc(var(--cw) * .05); }
.ev-card {
  --open: clamp(0, calc((var(--v) + 1) * 1.9 - .3), 1);
  position: absolute; left: 50%; top: 50%; margin-left: calc(var(--cw) * -.5); margin-top: calc(var(--cw) * -.7);
  transform-style: preserve-3d; cursor: pointer;
  transform: translate3d(calc(var(--i) * var(--step) * var(--cw) * var(--open)), calc(var(--a) * var(--a) * .075 * var(--cw) * var(--open)), calc(var(--i) * 6px)) rotate(calc(var(--i) * var(--turn) * var(--open)));
  transition: transform 800ms cubic-bezier(.16,1,.3,1), filter 500ms;
}
.ev-flip { position: absolute; inset: 0; display: block; transform-style: preserve-3d; transition: transform 1000ms cubic-bezier(.76,0,.24,1); }
.ev-front { transform: rotateY(180deg); text-align: left; }
@media (hover: hover) { .ev-card:not([data-on="true"]):hover .ev-flip { transform: translate3d(0, -9%, 40px) rotateX(6deg) rotateY(-7deg); transition: transform 350ms cubic-bezier(.16,1,.3,1); } }
.ev-fan[data-picked="true"] .ev-card { filter: brightness(.55); transform: translate3d(calc(var(--i) * (var(--step) + .16) * var(--cw)), calc((var(--a) * var(--a) * .075 + .34) * var(--cw)), calc(var(--i) * 6px - 60px)) rotate(calc(var(--i) * var(--turn))); }
.ev-fan[data-picked="true"] .ev-card[data-on="true"] { filter: none; z-index: 10; transform: translate3d(0, calc(var(--py) * var(--cw)), 160px) scale(var(--pick)); transition: transform 1000ms cubic-bezier(.76,0,.24,1), filter 500ms; }
.ev-card[data-on="true"] .ev-flip { transform: rotateY(180deg); }
.ev-index { position: absolute; left: .75em; top: .7em; font-family: var(--d-display); font-weight: 600; font-size: 1.7em; line-height: 1; text-align: center; }
.ev-index-b { left: auto; top: auto; right: .75em; bottom: .7em; transform: rotate(180deg); }
.ev-pip { position: absolute; inset-inline: 0; top: 13%; font-size: 5.2em; line-height: 1; text-align: center; }
.ev-label { position: absolute; inset-inline: 1em; bottom: 43%; font-size: 2.25em; line-height: 1; text-align: center; font-weight: 600; }
.ev-desc { position: absolute; left: 2em; right: 2em; top: 61%; font-size: 1.16em; line-height: 1.4; text-align: center; color: #2B1D19; }

.ev-mq [role="marquee"] { border: 0 !important; padding-block: .9rem; }
.ev-mq [role="marquee"] span { color: ${STAGE} !important; font-family: var(--d-display); font-size: clamp(24px, 2.6vw, 38px); line-height: 1.2; }
.ev-mq [role="marquee"] span[aria-hidden] { font-size: 9px; color: ${RED} !important; }
@media (prefers-reduced-motion: reduce) { .ev-curtain { display: none; } ${FACE_UP} }
@media (scripting: none) { ${FACE_UP} }
`;

export function MagicianDemo({ tier = "basic" }: { tier?: Tier }) {
  return (
    <DemoShell accent={IVORY} theme={THEME}>
      <style>{CSS}</style>
      <MagicianCursor>
        <Hero tier={tier} />
        <div className="ev-mq" style={{ background: IVORY }}>
          <DemoMarquee terms={PHRASES} />
        </div>
        <PickACard />
        <Watch />
        <Playbill />
        <About />
        <Booking />
        <footer className={`flex flex-wrap justify-between gap-x-10 gap-y-3 py-8 text-[15px] ${gutter}`} style={{ background: STAGE, color: "#DDD0BD" }}>
          <p>© 2026 {NAME}. Demo build, not a real performer.</p>
          <p className="md:pr-20">Close enough to see it. Still won&apos;t believe it.</p>
        </footer>
      </MagicianCursor>
      <VilasCredit />
      <MobileStickyCta phone={PHONE} bookLabel="Book the show" contactId="contact" />
    </DemoShell>
  );
}
