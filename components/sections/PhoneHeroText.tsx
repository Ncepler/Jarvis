import Link from "next/link";
import { COPY, SITE } from "@/lib/site";

// The words of the phone hero. Server-rendered, so the name, the offer and both
// buttons are there before any of the motion starts (WorkZoom.tsx).
export function PhoneHeroText() {
  const h = COPY.hero;
  const dotted = SITE.domain.slice(SITE.domain.indexOf("."));

  return (
    <div className="px-5 pt-[clamp(1.5rem,6svh,3.5rem)] text-center">
      <p aria-hidden="true" className="overflow-hidden font-wordmark text-[clamp(2.75rem,14.6vw,4.5rem)] font-medium leading-[1.1] tracking-[-0.03em] text-ink">
        <span className="hero-line block">{`${SITE.brand.toUpperCase()}${dotted}`}</span>
      </p>
      <p className="hero-after mt-2 text-[clamp(1rem,4.3vw,1.2rem)] leading-snug text-ink">{SITE.tagline}</p>
      <p className="hero-after mx-auto mt-2 max-w-[18rem] text-balance text-sm leading-snug text-muted">{h.what}</p>
      <div className="hero-after mt-5 grid grid-cols-2 gap-2.5">
        <Link
          href="/start"
          className="press flex min-h-12 items-center justify-center bg-accent text-sm font-semibold text-surface"
        >
          {h.cta}
        </Link>
        <a
          href="#work"
          className="press flex min-h-12 items-center justify-center border border-ink bg-bg text-sm font-semibold text-ink"
        >
          {h.work}
        </a>
      </div>
    </div>
  );
}
