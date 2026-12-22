import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { COPY } from "@/lib/site";

// The five steps, rendered as numbered editorial rows: an oversized display
// numeral leads each line, hairline between. Quiet on purpose — the gallery is
// the one loud beat; this just answers "what am I signing up for."
export function HowItWorks() {
  return (
    <section
      id="process"
      className="border-t border-line px-6 py-24 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="The process"
          a={COPY.headings.process.a}
          b={COPY.headings.process.b}
        />
        <ol className="mt-14 grid gap-x-6 lg:grid-cols-5">
          {COPY.howItWorks.steps.map((step, i) => (
            <li key={step} className="border-t border-ink">
              <Reveal
                delay={i * 0.06}
                className="flex items-baseline gap-6 py-6 lg:block"
              >
                <span className="shrink-0 font-display text-4xl leading-none text-accent tabular-nums lg:block">
                  0{i + 1}
                </span>
                <span className="text-lg leading-snug lg:mt-5 lg:block lg:text-base">
                  {step}
                </span>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
