"use client";

import { motion, useReducedMotion } from "motion/react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const LINE = {
  hidden: { y: "115%" },
  shown: { y: 0, transition: { duration: 0.7, ease: EASE } },
};

// Two-line oversized section header (Axel-style: a bright lead line over a
// muted second line). Each line sits in an overflow-hidden mask and slides up
// from below as it scrolls into view — the quiet, repeated motion beat that
// carries the whole page between the one loud moment (the gallery). Reduced
// motion renders it flat. Headings are real <h2>s for outline/SEO; the inner
// spans do the moving.
export function SectionHeading({
  a,
  b,
  eyebrow,
  className = "",
}: {
  a: string;
  b: string;
  eyebrow?: string;
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <div className={className}>
      {eyebrow && (
        <motion.span
          className="mb-5 block font-mono text-[15px] font-bold uppercase tracking-[0.16em] text-accent"
          initial={reduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {eyebrow}
        </motion.span>
      )}
      {/* The h2 is what gets observed. The spans start fully clipped by their
          masks, so an observer on them would never fire. */}
      <motion.h2
        className="font-display text-title leading-[1.02]"
        initial={reduced ? false : "hidden"}
        whileInView="shown"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ staggerChildren: 0.08 }}
      >
        {[a, b].map((text, i) => (
          <span key={text} className="block overflow-hidden pb-[0.08em]">
            <motion.span
              className={`block ${i ? "text-muted" : ""}`}
              variants={LINE}
            >
              {text}
            </motion.span>
          </span>
        ))}
      </motion.h2>
    </div>
  );
}
