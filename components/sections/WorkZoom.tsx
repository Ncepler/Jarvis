"use client";

// The work section: a depth grid of our style sites that the scroll dives into,
// landing on one real homepage with its name and buttons in a bar underneath,
// so nothing covers the site itself. Adapted from the parallax skill's
// PortfolioZoomHero. Each column sits at its own distance from one perspective
// camera; tile sizes are written in px so captures stay sharp. Captures come
// from scripts/capture-demos.mjs; rerun it when a demo's hero changes.
//
// On phones this section is also the hero. The same tiles start as a fan of
// phone screens under the name, spread into the wall as you scroll, and the
// one in the middle is the one the camera lands on. One object, start to end.

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { COPY } from "@/lib/site";
import { stylePickerEntries } from "@/lib/projects";
import { PhoneHeroText } from "./PhoneHeroText";

type Variant = "desktop" | "mobile";
type Photo = { url: string };

// Further down the same sites, so the grid shows whole websites.
const EXTRA = [
  "barber-wide-1", "florist-wide-1", "autobody-wide-2", "renovation-wide-1", "magician-wide-1",
  "powerwash-wide-1", "bakery-wide-2", "florist-wide-2", "landscaping-wide-2",
].map((n) => ({ url: `/work/${n}.webp` }));

// The first entry is the one the scroll lands on (auto body, `order: 0`).
const STYLES = stylePickerEntries;
// Opening screens and inner sections, alternating. Phones show phone captures.
const POOL: Record<Variant, Photo[]> = {
  desktop: STYLES.flatMap((e, i) => (i ? [EXTRA[i], { url: e.screenshot }] : [EXTRA[i]])),
  mobile: STYLES.slice(1).map((e) => ({ url: e.screenshotTall })),
};
// Height of the bar under the landed site. Matches .pz-bar in globals.css.
const BAR: Record<Variant, number> = { desktop: 104, mobile: 176 };

// Desktop captures by shape: [width / height, file suffix], narrowest first.
const SHAPES: [number, string][] = [
  [1536 / 990, "-990"],
  [1536 / 848, ""],
  [1536 / 768, "-768"],
  [1536 / 690, "-690"],
];
// The widest shape that doesn't crop the sides of the landed frame.
function pickShape() {
  const aspect = window.innerWidth / (window.innerHeight - BAR.desktop);
  if (aspect < 1.2) return "tall"; // upright tablets get the phone capture
  return SHAPES.findLast(([a]) => a <= aspect * 1.03)?.[1] ?? SHAPES[0][1];
}

// Phone hero: how much scroll (in screens) turns the fan into the wall.
const LEAD: Record<Variant, number> = { desktop: 0, mobile: 0.9 };
// The fan, by [column, row offset from the target]. x is in viewport widths from
// centre, w is relative to the middle phone, drop in viewport widths.
const FAN = [
  { col: 1, row: 0, x: 0, w: 1, drop: 0, r: 0, lag: 0, z: 100 },
  { col: 0, row: 0, x: -0.36, w: 0.84, drop: 0.13, r: -7, lag: 0.04, z: 60 },
  { col: 2, row: 0, x: 0.36, w: 0.84, drop: 0.13, r: 7, lag: 0.08, z: 59 },
  { col: 0, row: 1, x: -0.62, w: 0.7, drop: 0.32, r: -13, lag: 0.12, z: 50 },
  { col: 2, row: -1, x: 0.62, w: 0.7, drop: 0.32, r: 13, lag: 0.16, z: 49 },
];
const FAN_ASPECT = 1.95;

const D = 1000; // camera-to-grid distance; tile depths are multiples of it

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

const CONFIG: Record<
  Variant,
  { cols: number; colW: number; gapX: number; gapY: number; rows: number; aspect: number; depths: number[]; phases: number[] }
> = {
  // colW/gaps are fractions of viewport width. Depths are distance from
  // the camera relative to the target column (1): the columns either
  // side of centre sit nearer, the outer ones farther.
  desktop: {
    cols: 5,
    colW: 0.25,
    gapX: 0.02,
    gapY: 0.026,
    rows: 10,
    aspect: 848 / 1536,
    depths: [1.16, 0.9, 1, 0.86, 1.12],
    phases: [0.42, -0.31, 0, 0.27, -0.46],
  },
  mobile: {
    cols: 3,
    colW: 0.4,
    gapX: 0.035,
    gapY: 0.045,
    rows: 8,
    aspect: 1.5,
    depths: [0.88, 1, 1.14],
    phases: [-0.36, 0, 0.3],
  },
};

const ENTRANCE_MS = 1500;

type TileDef = {
  key: string;
  col: number;
  row: number;
  aspect: number;
  image: Photo;
  isTarget: boolean;
  fan: number; // index into FAN, or -1
};

type TileGeo = {
  wx: number;
  wy: number;
  ww: number;
  wh: number;
  restW: number;
  restH: number;
  Z: number;
  dir: number;
  delay: number;
  shade: number;
};

type Geometry = {
  W: number;
  H: number;
  tiles: TileGeo[];
  targetIndex: number;
  Sf: number;
  A: number;
  bar: number;
  fanW: number; // middle phone in the hero
  fanTop: number;
};

function hash(a: number, b: number) {
  const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function buildTiles(variant: Variant, clients: Photo[]): TileDef[] {
  const { cols, rows, aspect } = CONFIG[variant];
  const phone = variant === "mobile";
  // Phones mix in the client sites the fan isn't already showing.
  const spare = clients.slice(FAN.length - 1);
  const pool = phone ? POOL.mobile.flatMap((s, i) => (spare[i] ? [s, spare[i]] : [s])) : POOL[variant];
  const step = phone ? 3 : 4; // keeps repeats far apart
  const centre = (cols - 1) / 2;
  const targetRow = Math.floor(rows / 2);
  const tiles: TileDef[] = [];
  for (let col = 0; col < cols; col++) {
    for (let row = 0; row < rows; row++) {
      const isTarget = col === centre && row === targetRow;
      const fan = phone ? FAN.findIndex((f) => f.col === col && f.row === row - targetRow) : -1;
      const image = isTarget
        ? { url: STYLES[0].screenshot }
        : ((fan > 0 && clients[fan - 1]) || pool[(col * step + row) % pool.length]);
      tiles.push({
        key: `${col}-${row}`,
        col,
        row,
        aspect,
        image,
        isTarget,
        fan,
      });
    }
  }
  return tiles;
}

function measure(variant: Variant, defs: TileDef[], W: number, H: number, textBottom: number): Geometry {
  const cfg = CONFIG[variant];
  const centre = (cfg.cols - 1) / 2;
  const colW = W * cfg.colW;
  const gapX = W * cfg.gapX;
  const gapY = W * cfg.gapY;
  const targetRow = Math.floor(cfg.rows / 2);

  // Stack each column top to bottom, then slide it so the target sits
  // just below centre and every other column is out of step with it.
  const rest: { x: number; y: number; w: number; h: number }[] = [];
  for (let col = 0; col < cfg.cols; col++) {
    const colDefs = defs.filter((d) => d.col === col);
    let y = 0;
    const ys = colDefs.map((d) => {
      const h = colW * d.aspect;
      const top = y;
      y += h + gapY;
      return { top, h };
    });
    const anchor = ys[targetRow];
    const anchorCentre = anchor.top + anchor.h / 2;
    const want = col === centre ? H * 0.54 : H * 0.5 + cfg.phases[col] * colW;
    const shift = want - anchorCentre;
    const x = W / 2 + (col - centre) * (colW + gapX);
    ys.forEach(({ top, h }) => rest.push({ x, y: top + shift + h / 2, w: colW, h }));
  }

  let targetIndex = 0;
  const tiles = defs.map((d, i) => {
    if (d.isTarget) targetIndex = i;
    const r = rest[i];
    const depth = cfg.depths[d.col];
    const Z = depth * D;
    const dist = Math.abs(d.col - centre);
    return {
      // World coordinates, chosen so that at rest (camera at the origin)
      // each tile projects exactly onto its laid-out screen rect.
      wx: ((r.x - W / 2) * Z) / D,
      wy: ((r.y - H / 2) * Z) / D,
      ww: (r.w * Z) / D,
      wh: (r.h * Z) / D,
      restW: r.w,
      restH: r.h,
      Z,
      dir: dist % 2 === 0 ? -1 : 1,
      delay: dist * 90 + hash(d.col, d.row) * 420,
      // Farther columns sit dimmer: an atmospheric depth cue.
      shade: clamp((depth - 0.9) * 1.5, 0, 0.32),
    };
  });

  const t = tiles[targetIndex];
  // The middle phone fills what the hero text leaves, running off the bottom.
  const fanTop = textBottom + 28;
  const fanW = clamp((H - fanTop + 44) / FAN_ASPECT, W * 0.46, W * 0.6);
  return { W, H, tiles, targetIndex, Sf: W / t.restW, A: H * 0.34, bar: BAR[variant], fanW, fanTop };
}

export function WorkZoom({ clients }: { clients: Photo[] }) {
  // null until measured, so phones never download the desktop wall
  const [variant, setVariant] = useState<Variant | null>(null);
  const [reduced, setReduced] = useState(false);
  const [shape, setShape] = useState("");
  const [landed, setLanded] = useState(false);
  const [everLanded, setEverLanded] = useState(false);
  const [active, setActive] = useState(0);
  // phones load the hero's own screens first, then the rest of the wall
  const [wall, setWall] = useState(false);
  const introRef = useRef<HTMLDivElement>(null);

  const heroRef = useRef<HTMLDivElement>(null);

  const defs = useMemo(() => (variant ? buildTiles(variant, clients) : []), [variant, clients]);

  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shadeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bezelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const landingRef = useRef<HTMLDivElement>(null);
  const loadbarRef = useRef<HTMLDivElement>(null);
  const landedRef = useRef(false);

  useEffect(() => {
    const mq = matchMedia("(min-width: 768px)");
    const rm = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setVariant(mq.matches ? "desktop" : "mobile");
      setReduced(rm.matches);
      setShape(pickShape());
    };
    sync();
    mq.addEventListener("change", sync);
    rm.addEventListener("change", sync);
    window.addEventListener("resize", sync);
    return () => {
      mq.removeEventListener("change", sync);
      rm.removeEventListener("change", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  useEffect(() => {
    let timer = 0;
    const go = () => {
      timer = window.setTimeout(() => setWall(true), 600);
    };
    const now = () => setWall(true);
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go);
    window.addEventListener("scroll", now, { once: true, passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", go);
      window.removeEventListener("scroll", now);
    };
  }, []);

  // Reduced motion has no scroll loop, so watch the still version instead.
  useEffect(() => {
    if (!reduced) return;
    const root = document.documentElement;
    const io = new IntersectionObserver(
      ([entry]) => root.toggleAttribute("data-work-landed", entry.isIntersecting),
      { threshold: 0.6 },
    );
    const el = document.getElementById("work");
    if (el) io.observe(el);
    return () => {
      io.disconnect();
      root.removeAttribute("data-work-landed");
    };
  }, [reduced]);

  useEffect(() => {
    if (reduced || !variant || defs.length === 0) return;
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const lead = LEAD[variant];
    const size = () =>
      measure(variant, defs, stage.clientWidth, stage.clientHeight, heroRef.current?.offsetHeight ?? 0);
    let geo = size();
    let hp = lead ? 0 : 1; // phone hero progress: 0 = fan, 1 = wall
    let raf = 0;
    let last = performance.now();
    let start = 0; // set when the section is first reached
    let visible = true;
    let scrolled = -1; // smoothed scroll in screens; -1 = not yet initialised
    let pS = 0; // the same, as progress through the dive
    let mx = 0;
    let my = 0;
    let mxS = 0;
    let myS = 0;
    let dirty = true;
    let lastSig = "";

    const onResize = () => {
      geo = size();
      dirty = true;
    };
    // the web font can change where the hero text ends
    if (lead) document.fonts?.ready.then(onResize);
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const render = (now: number) => {
      const { W, H, tiles, targetIndex, Sf, A, bar, fanW, fanTop } = geo;
      const landH = H - bar;
      const elapsed = start ? now - start : 0;

      // Dive progress: starts after a little scroll, lands with a
      // stretch of scroll left over to sit on the full-bleed hero.
      const e = clamp((pS - 0.1) / 0.66);
      const eZ = easeInOutCubic(e);
      const pre = smooth(0, 0.12, pS);
      const s = Math.pow(Sf, eZ) * lerp(1 + 0.06 * pre, 1, eZ);
      const target = tiles[targetIndex];
      const Zc = target.Z - D / s;

      const entr = (t: TileGeo) =>
        lead ? 0 : t.dir * H * 1.25 * (1 - easeOutExpo(clamp((elapsed - t.delay) / ENTRANCE_MS)));
      const offY = (t: TileGeo) => t.dir * A * pS + entr(t);

      const eCam = easeInOutCubic(clamp(e * 1.12));
      const camX = lerp(0, target.wx, eCam) + mxS * 34 * (1 - e);
      const camY = lerp(0, target.wy + offY(target), eCam) + myS * 22 * (1 - e);
      const m = easeInOutCubic(smooth(0.25, 1, e));
      const others = 1 - smooth(0.78, 0.96, e);

      for (let i = 0; i < tiles.length; i++) {
        const t = tiles[i];
        const el = tileRefs.current[i];
        const box = imgRefs.current[i];
        const shade = shadeRefs.current[i];
        if (!el || !box || !shade) continue;
        const isTarget = i === targetIndex;
        const Zr = t.Z - Zc;
        if (!isTarget && (Zr < D * 0.14 || others <= 0.001)) {
          el.style.visibility = "hidden";
          continue;
        }
        const k = D / Zr;
        let cx = W / 2 + (t.wx - camX) * k;
        let cy = H / 2 + (t.wy + offY(t) - camY) * k - (isTarget ? (bar / 2) * m : 0);
        let fw = t.ww * k;
        let fh = t.wh * k;
        if (isTarget) fh *= lerp(1, landH / (t.restH * Sf), m);

        // Phone hero: `u` runs from the tile's place in the fan to its place in
        // the wall. Tiles outside the fan rise in from below the screen.
        let u = 1;
        let rot = 0;
        if (hp < 1) {
          const f = FAN[defs[i].fan];
          if (f) {
            u = smooth(f.lag, 1, hp);
            const w = fanW * f.w;
            const h = w * FAN_ASPECT;
            const order = defs[i].fan;
            const rise = H * 0.8 * (1 - easeOutExpo(clamp((elapsed - 120 - order * 90) / 1500)));
            const bob = Math.sin(now / 1500 + order * 1.7) * 5;
            cx = lerp(W / 2 + f.x * W, cx, u);
            cy = lerp(fanTop + f.drop * W + h / 2 + bob, cy, u) + rise * (1 - u);
            fw = lerp(w, fw, u);
            fh = lerp(h, fh, u);
            rot = f.r * (1 - u);
          } else {
            u = smooth(0.15 + hash(defs[i].col, defs[i].row) * 0.2, 1, hp);
            // only the tiles the wall will show; the rest stay off screen
            if (cy > -fh / 2) cy += (H * 1.1 - Math.min(cy, H * 0.8) + fh) * (1 - u);
          }
        }

        if (cx + fw / 2 < -60 || cx - fw / 2 > W + 60 || cy + fh / 2 < -60 || cy - fh / 2 > H + 60) {
          el.style.visibility = "hidden";
          continue;
        }
        el.style.visibility = "visible";
        el.style.transform = `translate3d(${(cx - fw / 2).toFixed(2)}px, ${(cy - fh / 2).toFixed(2)}px, 0)${rot ? ` rotate(${rot.toFixed(2)}deg)` : ""}`;
        const bezel = bezelRefs.current[i];
        if (bezel) {
          el.style.borderRadius = `${(26 * (1 - u)).toFixed(1)}px`;
          bezel.style.opacity = (1 - u).toFixed(3);
        }
        el.style.width = `${fw.toFixed(2)}px`;
        el.style.height = `${fh.toFixed(2)}px`;

        // Photo-in-frame parallax: the photo is larger than its frame
        // and lags behind the frame's own motion across the screen.
        const parX = clamp((W / 2 - cx) / (W * 0.6), -1, 1);
        const parY = clamp((H / 2 - cy) / (H * 0.6), -1, 1);
        let iw: number;
        let ih: number;
        let pull = 1;
        if (isTarget) {
          // Sized to the final full-bleed frame, scaled by the camera,
          // and starting a little zoomed in so the frame opens up faster
          // than the photo grows -- the reveal from the reference.
          const bw = (W * s) / Sf;
          const bh = (landH * s) / Sf;
          const cover = Math.max(fw / bw, fh / bh);
          const kk = Math.max(cover, lerp(1.08, 1, easeOutCubic(e)));
          iw = bw * kk;
          ih = bh * kk;
          pull = 1 - e;
          el.style.opacity = "1";
          shade.style.opacity = (t.shade * (1 - e)).toFixed(3);
        } else {
          iw = fw * 1.06;
          ih = fh * 1.06;
          el.style.opacity = others.toFixed(3);
          shade.style.opacity = Math.min(0.75, t.shade + e * 0.35).toFixed(3);
        }
        if (bezelRefs.current[i] && u < 1) {
          // in the fan each phone shows its whole screen, uncropped
          iw = lerp(fw, iw, u);
          ih = lerp(fh, ih, u);
          shade.style.opacity = (t.shade * u).toFixed(3);
        }
        const left = (fw - iw) / 2 + parX * ((iw - fw) / 2) * pull;
        const top = (fh - ih) / 2 + parY * ((ih - fh) / 2) * pull;
        box.style.transform = `translate3d(${left.toFixed(2)}px, ${top.toFixed(2)}px, 0)`;
        box.style.width = `${iw.toFixed(2)}px`;
        box.style.height = `${ih.toFixed(2)}px`;
      }

      if (introRef.current) {
        const o = smooth(0.72, 0.98, hp) * (1 - smooth(0.05, 0.17, pS));
        introRef.current.style.opacity = o.toFixed(3);
        introRef.current.style.visibility = o < 0.02 ? "hidden" : "visible";
      }
      if (heroRef.current && lead) {
        const o = 1 - smooth(0.12, 0.5, hp);
        heroRef.current.style.opacity = o.toFixed(3);
        heroRef.current.style.visibility = o < 0.02 ? "hidden" : "visible";
        heroRef.current.style.transform = `translate3d(0, ${(-hp * H * 0.28).toFixed(1)}px, 0)`;
      }
      if (loadbarRef.current) {
        loadbarRef.current.style.transform = `scaleX(${smooth(0.8, 0.97, e).toFixed(4)})`;
        loadbarRef.current.style.opacity = (1 - smooth(0.975, 1, e)).toFixed(3);
      }
      if (landingRef.current) {
        landingRef.current.style.opacity = smooth(0.9, 1, e).toFixed(3);
      }
      const nowLanded = e > 0.96;
      if (nowLanded !== landedRef.current) {
        landedRef.current = nowLanded;
        setLanded(nowLanded);
        if (nowLanded) setEverLanded(true);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.064, (now - last) / 1000);
      last = now;

      const rect = section.getBoundingClientRect();
      const covered = landedRef.current && rect.bottom > window.innerHeight * 0.6;
      document.documentElement.toggleAttribute("data-work-landed", covered);
      if (!start && rect.top < window.innerHeight * 0.6) start = now;
      const screens = Math.max(0.01, rect.height / stage.clientHeight - 1);
      const at = clamp(-rect.top / stage.clientHeight, 0, screens);
      // touch scrolling is already smooth, so phones follow the finger closer
      scrolled = scrolled < 0 ? at : scrolled + (at - scrolled) * (1 - Math.exp(-dt * (lead ? 14 : 7)));
      if (Math.abs(at - scrolled) < 0.0002) scrolled = at;
      if (lead) hp = clamp(scrolled / lead);
      pS = clamp((scrolled - lead) / (screens - lead));
      mxS += (mx - mxS) * (1 - Math.exp(-dt * 3.5));
      myS += (my - myS) * (1 - Math.exp(-dt * 3.5));

      const entering = start > 0 && now - start < ENTRANCE_MS * 1.7 + 600;
      const floating = hp < 0.98 && lead > 0;
      const sig = `${hp.toFixed(4)}|${pS.toFixed(5)}|${mxS.toFixed(4)}|${myS.toFixed(4)}`;
      if (visible && (dirty || entering || floating || sig !== lastSig)) {
        render(now);
        lastSig = sig;
        dirty = false;
      }
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) dirty = true;
    });
    io.observe(section);
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.removeAttribute("data-work-landed");
      io.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [variant, defs, reduced]);

  const style = STYLES[active];

  const tab = landed || reduced ? 0 : -1;

  const landing = (
    <>
      {/* the site itself opens the style too; the button below is the keyboard path */}
      <Link href={style.route} tabIndex={-1} aria-hidden="true" className="pz-open" />
      <div className="pz-bar">
        <h3 className="pz-name font-display">{style.label}</h3>
        <div className="pz-actions">
          <Link href={style.route} tabIndex={tab} className="pz-btn pz-btn-solid press">
            View this style
          </Link>
          <Link href={`/start?style=${style.slug}`} tabIndex={tab} className="pz-btn press">
            Start with this style
          </Link>
        </div>
        <div className="pz-thumbs" role="group" aria-label="Pick a style">
          {STYLES.map((e, i) => (
            <button
              key={e.slug}
              type="button"
              className="pz-thumb"
              tabIndex={tab}
              aria-label={e.label}
              aria-current={i === active}
              onClick={() => setActive(i)}
            >
              <Image src={e.screenshot} alt="" fill sizes="96px" className="object-cover" />
            </button>
          ))}
        </div>
      </div>
    </>
  );

  // the landed homepage; the other styles mount once reached so they crossfade
  const photos = STYLES.map((e, i) =>
    i === 0 || i === active || everLanded || reduced ? (
      <div key={e.slug} className={`pz-fadeimg ${i === active ? "" : "is-off"}`} style={{ opacity: i === active ? 1 : 0 }}>
        <Image
          src={variant === "desktop" && shape !== "tall" ? e.screenshot.replace(".webp", `${shape}.webp`) : e.screenshotTall}
          alt={i === active ? `The ${e.label} style's homepage` : ""}
          fill
          priority={i === 0 && variant === "mobile"}
          quality={variant === "mobile" ? 75 : 90}
          sizes="100vw"
          className="object-cover object-top"
        />
      </div>
    ) : null,
  );

  const title = `${COPY.headings.gallery.a} ${COPY.headings.gallery.b}`;

  if (reduced) {
    return (
      <section aria-label={title} className="pz relative">
        <div id="top-phone" className="relative h-[100svh] overflow-hidden md:hidden">
          <PhoneHeroText />
          <div className="mx-auto mt-8 flex w-[116%] -translate-x-[7%] items-start justify-center gap-3">
            {[clients[0]?.url ?? STYLES[1].screenshotTall, STYLES[0].screenshotTall, clients[1]?.url ?? STYLES[2].screenshotTall].map((src, i) => (
              <div key={src} className={`relative aspect-[1/1.95] w-1/2 overflow-hidden rounded-[26px] border-[5px] border-ink ${i === 1 ? "" : "mt-12"}`}>
                <Image src={src} alt="" fill sizes="50vw" className="object-cover object-top" />
              </div>
            ))}
          </div>
        </div>
        <div id="work" className="relative h-[100svh] overflow-hidden">
          <div className="pz-still">{photos}</div>
          <div className="pz-landing is-live" style={{ opacity: 1 }}>
            {landing}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-label={title} ref={sectionRef} className="pz relative h-[390svh] md:h-[300svh]">
      <div id="top-phone" className="pointer-events-none absolute inset-x-0 top-0 h-[60svh] md:hidden" />
      <div id="work" className="pointer-events-none absolute inset-x-0 top-[90svh] h-px md:top-0" />
      <div ref={stageRef} className="pz-stage">
        <div ref={heroRef} className="absolute inset-x-0 top-0 z-[150] md:hidden">
          <PhoneHeroText />
        </div>
        {defs.map((d, i) => {
          const depthZ = CONFIG[variant ?? "desktop"].depths[d.col];
          return (
            <div
              key={d.key}
              ref={(el) => {
                tileRefs.current[i] = el;
              }}
              className="pz-tile"
              aria-hidden={!d.isTarget}
              style={{ visibility: "hidden", zIndex: d.isTarget ? 100 : (FAN[d.fan]?.z ?? Math.round((2 - depthZ) * 20)) }}
            >
              <div
                ref={(el) => {
                  imgRefs.current[i] = el;
                }}
                className="pz-img"
              >
                {d.isTarget ? (
                  photos
                ) : (variant === "desktop" || d.fan >= 0 || wall) && (
                  <Image src={d.image.url} alt="" fill sizes={variant === "desktop" ? "34vw" : "60vw"} className="object-cover object-top" />
                )}
              </div>
              <div
                ref={(el) => {
                  shadeRefs.current[i] = el;
                }}
                className="pz-shade"
                style={{ opacity: 0 }}
              />
              {d.fan >= 0 && (
                <div
                  ref={(el) => {
                    bezelRefs.current[i] = el;
                  }}
                  className="pz-bezel"
                />
              )}
            </div>
          );
        })}

        <div ref={introRef} className="pz-intro max-md:invisible">
          <h2 className="font-display text-title leading-[1.02]">
            <span className="block">{COPY.headings.gallery.a}</span>
            <span className="block text-muted">{COPY.headings.gallery.b}</span>
          </h2>
          <a href="#services" className="mt-4 inline-block text-sm text-accent underline underline-offset-4">
            Skip to prices
          </a>
        </div>
        <div ref={loadbarRef} className="pz-loadbar" aria-hidden="true" />
        <div ref={landingRef} className={`pz-landing ${landed ? "is-live" : ""}`} aria-hidden={!landed}>
          {landing}
        </div>
      </div>
    </section>
  );
}
