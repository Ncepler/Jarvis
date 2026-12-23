"use client";

// Shared motion kit for the style demos (2026-12-23 revamp). Three ideas, taken
// from the parallax and Kopp skills, and nothing else:
//   1. layers move at different speeds,
//   2. a photo moves inside its frame,
//   3. text rises out of an edge, it doesn't just fade.
// Every piece writes CSS variables from one rAF loop and leaves the look to the
// demo that uses it. Everything is visible without JS, and static under
// prefers-reduced-motion.

import Image from "next/image";
import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

// Runs `read` every frame while the element is near the viewport, easing toward
// its value so wheel steps never show as jumps.
function useScrollVar(
  ref: RefObject<HTMLElement | null>,
  name: string,
  read: (r: DOMRect, vh: number) => number,
) {
  const readRef = useRef(read);
  readRef.current = read;
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    let raf = 0;
    let last = 0;
    let cur = Number.NaN;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const target = readRef.current(el.getBoundingClientRect(), window.innerHeight);
      const next = Number.isNaN(cur) ? target : cur + (target - cur) * (1 - Math.exp(-dt * 12));
      if (Number.isNaN(cur) || Math.abs(next - cur) > 0.00005) {
        cur = next;
        el.style.setProperty(name, cur.toFixed(4));
      }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        cancelAnimationFrame(raf);
        if (e.isIntersecting) {
          last = performance.now();
          raf = requestAnimationFrame(tick);
        }
      },
      { rootMargin: "20% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [ref, name]);
}

// A pinned scene. The inner stage sticks for `length` screens of scrolling and
// exposes --p, 0 at the start and 1 at the end, to everything inside it. Under
// reduced motion it is one ordinary screen, frozen at `still`.
export function Pinned({
  length = 2.4,
  still = 1,
  id,
  className = "",
  stageClassName = "",
  style,
  children,
}: {
  length?: number;
  still?: number;
  id?: string;
  className?: string;
  stageClassName?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useScrollVar(ref, "--p", (r, vh) => clamp(-r.top / Math.max(r.height - vh, 1), 0, 1));
  return (
    <section
      ref={ref}
      id={id}
      className={`dm-pinned relative ${className}`}
      style={{ "--len": length, "--p": 0, "--still": still, ...style } as CSSProperties}
    >
      <div className={`sticky top-0 h-[100svh] w-full overflow-hidden ${stageClassName}`}>{children}</div>
    </section>
  );
}

// Exposes --v to its children: -1 as it enters from below, 0 when centred, 1 as
// it leaves at the top. Multiply it by a distance to give a layer its speed.
export function Drift({
  className = "",
  style,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollVar(ref, "--v", (r, vh) =>
    clamp((vh / 2 - (r.top + r.height / 2)) / ((vh + r.height) / 2), -1, 1),
  );
  return (
    <div ref={ref} className={className} style={{ "--v": 0, ...style } as CSSProperties}>
      {children}
    </div>
  );
}

// A photo sliding inside its frame. Size the frame with className (an aspect
// ratio or a height). `travel` is how far the photo moves, in % of the frame.
export function DriftPhoto({
  src,
  alt,
  sizes = "100vw",
  travel = 7,
  position,
  priority,
  className = "",
  style,
  children,
}: {
  src: string;
  alt: string;
  sizes?: string;
  travel?: number;
  position?: string;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  return (
    <Drift className={`relative overflow-hidden ${className}`} style={style}>
      <div
        className="absolute inset-x-0 will-change-transform"
        style={{
          top: `${-travel}%`,
          bottom: `${-travel}%`,
          transform: `translate3d(0, calc(var(--v) * ${((travel / (100 + 2 * travel)) * 100).toFixed(3)}%), 0)`,
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          style={position ? { objectPosition: position } : undefined}
        />
      </div>
      {children}
    </Drift>
  );
}

// Text rising out of an edge, line by line. Pass one node per line. `load`
// plays on page load (heroes); otherwise it plays when scrolled into view.
export function Lines({
  lines,
  load = false,
  delay = 0,
  className = "",
  lineClassName = "",
}: {
  lines: ReactNode[];
  load?: boolean;
  delay?: number;
  className?: string;
  lineClassName?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || load || reducedMotion()) return;
    // Only hide what the visitor hasn't reached yet.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.state = "wait";
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.dataset.state = "in";
        io.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [load]);
  return (
    <span ref={ref} className={`dm-lines block ${className}`} data-load={load || undefined}>
      {lines.map((line, i) => (
        <span key={i} className={`dm-mask ${lineClassName}`}>
          <span className="dm-line" style={{ "--d": `${delay + i * 110}ms` } as CSSProperties}>
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}
