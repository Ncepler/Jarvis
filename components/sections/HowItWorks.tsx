"use client";

import { motion, useReducedMotion } from "motion/react";
import { COPY } from "@/lib/site";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

// The five steps on the page's one dark band. Each step sits dim until it
// reaches reading height, then its rule draws across and the words light up.
export function HowItWorks() {
  const reduced = useReducedMotion() ?? false;

  return (
    <section id="process" className="bg-ink px-6 py-24 text-bg md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-title leading-[1.02]">
          <span className="block">{COPY.headings.process.a}</span>
          <span className="block text-bg/65">{COPY.headings.process.b}</span>
        </h2>
        <ol className="mt-12 grid gap-x-6 md:mt-16 lg:grid-cols-5">
          {COPY.howItWorks.steps.map((step, i) => (
            <motion.li
              key={step}
              className="relative flex items-baseline gap-6 py-7 lg:block"
              initial="dim"
              whileInView="lit"
              viewport={{ once: true, margin: "0px 0px -28% 0px" }}
              transition={{ delayChildren: reduced ? 0 : i * 0.05 }}
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-bg/20" />
              <motion.span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px origin-left bg-bg"
                variants={{ dim: { scaleX: 0 }, lit: { scaleX: 1, transition: { duration: reduced ? 0 : 0.9, ease: EASE } } }}
              />
              <motion.span
                className="shrink-0 font-display text-5xl leading-none tabular-nums lg:block"
                variants={{ dim: { opacity: 0.25 }, lit: { opacity: 1, transition: { duration: reduced ? 0 : 0.5 } } }}
              >
                {i + 1}
              </motion.span>
              <motion.span
                className="text-xl leading-snug lg:mt-6 lg:block lg:text-base"
                variants={{ dim: { opacity: 0.25 }, lit: { opacity: 1, transition: { duration: reduced ? 0 : 0.5 } } }}
              >
                {step}
              </motion.span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
