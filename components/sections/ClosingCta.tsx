"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { COPY, SITE, isTBD } from "@/lib/site";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const LINE = {
  hidden: { y: "115%" },
  shown: { y: 0, transition: { duration: 0.7, ease: EASE } },
};

// How the page ends. One oversized two-line statement, one button, one email
// address. Same action name as everywhere else ("Start a project", §8). The
// button goes to /start, which is where every inbound lead now lands: the
// homepage no longer carries a second, shorter form of its own.
export function ClosingCta() {
  const reduced = useReducedMotion();

  return (
    <section id="contact" className="bg-ink px-6 py-28 text-center text-bg md:px-10 md:py-40">
      <div className="mx-auto max-w-5xl">
        <motion.h2
          className="font-display text-[clamp(2.5rem,8vw,7rem)] leading-[0.98] tracking-[-0.03em]"
          initial={reduced ? false : "hidden"}
          whileInView="shown"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ staggerChildren: 0.09 }}
        >
          {[COPY.closing.a, COPY.closing.b].map((text, i) => (
            <span key={text} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className={`block ${i ? "text-bg/65" : ""}`}
                variants={LINE}
              >
                {text}
              </motion.span>
            </span>
          ))}
        </motion.h2>
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.25 }}
        >
          <Link
            href="/start"
            className="press mt-12 inline-block cursor-pointer border border-accent bg-accent px-8 py-4 text-white transition-colors duration-200 hover:bg-accent/90"
          >
            {COPY.closing.cta} →
          </Link>
          <p className="mt-6 text-sm text-bg/70">{COPY.closing.responseTime}</p>
          {!isTBD(SITE.email) && (
            <p className="mt-3 text-sm text-bg/70">
              Or email us:{" "}
              <a
                href={`mailto:${SITE.email}`}
                className="text-bg underline underline-offset-4 transition-colors duration-200 hover:text-surface"
              >
                {SITE.email}
              </a>
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
