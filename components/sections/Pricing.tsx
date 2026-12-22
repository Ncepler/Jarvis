import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { COPY } from "@/lib/site";

// The fine print behind the three price cards: what the money covers, as
// rows you can scan. The prices themselves live on the cards.
export function Pricing() {
  return (
    <section
      id="pricing"
      className="border-t border-line px-6 py-24 md:px-10 md:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.3fr] md:gap-16">
        <SectionHeading
          eyebrow="Pricing"
          a={COPY.headings.pricing.a}
          b={COPY.headings.pricing.b}
          className="md:sticky md:top-24 md:self-start"
        />

        <Reveal delay={0.08}>
          <dl className="border-t border-line">
            {COPY.pricing.rows.map((row) => (
              <div
                key={row.term}
                className="grid gap-2 border-b border-line py-6 sm:grid-cols-[11rem_1fr] sm:gap-6"
              >
                <dt className="font-semibold">{row.term}</dt>
                <dd className="leading-relaxed text-muted">{row.body}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
