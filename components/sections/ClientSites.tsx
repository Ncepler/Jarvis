"use client";

// "Out in the world": real client sites, laid out after Kopp's "invisible page
// change" rows. Uneven frames, the smaller ones drift further than the page,
// each page scrolls a little inside its frame, and names settle letter by
// letter. No pinning and no dimmed full-screen photo: WorkZoom, right above,
// already does both.
// Renders nothing if nothing is published: the site never fabricates a client
// (CLAUDE.md §7).

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { SectionHeading } from "@/components/SectionHeading";
import { COPY } from "@/lib/site";
import type { ClientSite } from "@/lib/clientSites";

// Kopp's two curves: big surfaces ease in and out, text only eases out.
const CURTAIN: [number, number, number, number] = [0.76, 0, 0.24, 1];
const OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

// Desktop placement, repeating every six. `drift` is px either side of rest.
// The heading shares the first row with the first site.
const SLOTS = [
  { place: "md:col-start-6 md:col-end-13", drift: 24, vw: 58 },
  { place: "md:col-start-1 md:col-end-6", drift: 70, vw: 40 },
  { place: "md:col-start-7 md:col-end-13 md:mt-28", drift: 36, vw: 50 },
  { place: "md:col-start-1 md:col-end-8", drift: 24, vw: 58 },
  { place: "md:col-start-9 md:col-end-13 md:mt-40", drift: 80, vw: 33 },
  { place: "md:col-start-3 md:col-end-11", drift: 24, vw: 66 },
];

function label(site: ClientSite) {
  return site.build_type === "custom" ? "Custom build" : `Built from our ${site.style_name} style`;
}

// Letters start skewed and squashed, then stand up. Words stay unbroken.
function Name({ text, still }: { text: string; still: boolean }) {
  let k = 0;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, w) => (
          <span key={w}>
            {w > 0 && " "}
            <span className="inline-block whitespace-nowrap">
              {[...word].map((c) => {
                const i = k++;
                return (
                  <motion.span
                    key={i}
                    className="inline-block"
                    variants={{
                      hidden: { opacity: 0, y: `${(i % 3) * 14 - 14}%`, skewX: -38, scaleY: 0.25 },
                      shown: {
                        opacity: 1,
                        y: "0%",
                        skewX: 0,
                        scaleY: 1,
                        transition: still
                          ? { duration: 0 }
                          : { duration: 0.85, delay: 0.25 + i * 0.022, ease: OUT },
                      },
                    }}
                  >
                    {c}
                  </motion.span>
                );
              })}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}

function Site({ site, index }: { site: ClientSite; index: number }) {
  const slot = SLOTS[index % SLOTS.length];
  const still = useReducedMotion() ?? false;
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [slot.drift, -slot.drift]);
  // The top of the page holds until mid-screen, then scrolls inside its frame.
  // 13.5% is exactly what a 16:10 capture has spare in a 1.85:1 frame.
  const page = useTransform(scrollYProgress, [0, 0.5, 1], still ? ["0%", "0%", "0%"] : ["0%", "0%", "-13.5%"]);

  return (
    <li
      ref={ref}
      // phones: full-bleed on alternating sides
      className={`${index % 2 ? "-ml-6 mr-6" : "-mr-6 ml-6"} md:mx-0 ${slot.place}`}
    >
      <motion.div style={{ y: drift }}>
        <motion.a
          href={site.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group block"
          // The server always renders "hidden", so reduced motion has to jump to
          // "shown" rather than skip it, or the names never appear.
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: still ? 0 : 0.3 }}
        >
          <motion.div
            className="relative aspect-[1.85] overflow-hidden bg-line"
            variants={{
              hidden: { clipPath: "inset(16% 9% 16% 9%)" },
              shown: { clipPath: "inset(0% 0% 0% 0%)", transition: still ? { duration: 0 } : { duration: 1.05, ease: CURTAIN } },
            }}
          >
            <motion.div className="absolute inset-x-0 top-0 aspect-[16/10]" style={{ y: page }}>
              <Image
                src={site.image!.url}
                alt={`The ${site.name} homepage`}
                fill
                sizes={`(min-width: 768px) ${slot.vw}vw, 100vw`}
                quality={90}
                className="object-cover object-left-top"
              />
            </motion.div>
          </motion.div>

          <div className={`mt-5 ${index % 2 ? "pl-6 md:pl-0" : "pr-6 md:pr-0"}`}>
            <h3 className="font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.05] tracking-[-0.02em] text-ink">
              <Name text={site.name} still={still} />
            </h3>
            <p className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-sm text-muted">
              <span>{label(site)}</span>
              <span className="text-accent underline decoration-transparent underline-offset-4 transition-colors duration-200 group-hover:decoration-current group-focus-visible:decoration-current">
                View live{" "}
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:transform-none"
                >
                  →
                </span>
              </span>
            </p>
          </div>
        </motion.a>
      </motion.div>
    </li>
  );
}

export function ClientSites({ sites }: { sites: ClientSite[] }) {
  const shown = sites.filter((s) => s.image);
  if (shown.length === 0) return null;

  return (
    <section id="clients" className="overflow-x-clip px-6 pb-28 pt-24 md:px-10 md:pb-40 md:pt-32">
      <div className="mx-auto grid max-w-[1400px] gap-y-16 md:grid-cols-12 md:gap-x-6 md:gap-y-16">
        <SectionHeading
          className="text-balance md:col-start-1 md:col-end-6 md:row-start-1"
          eyebrow="Client sites"
          a={COPY.headings.clientSites.a}
          b={COPY.headings.clientSites.b}
        />
        <ul className="contents">
          {shown.map((site, i) => (
            <Site key={site.id} site={site} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
