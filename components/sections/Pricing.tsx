import { Fold } from "@/components/Fold";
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
          <div className="border-t border-line">
            {COPY.pricing.rows.map((row) => (
              <Fold
                key={row.term}
                title={row.term}
                className="border-b border-line md:grid md:grid-cols-[11rem_1fr] md:gap-6 md:py-6"
              >
                <p className="pb-6 leading-relaxed text-muted md:pb-0">{row.body}</p>
              </Fold>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
