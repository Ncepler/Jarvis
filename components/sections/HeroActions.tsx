import Link from "next/link";
import { COPY } from "@/lib/site";

// What we sell, what it costs, and the two ways forward — the first screen
// has to answer all three for someone arriving from a cold email.
export function HeroActions({ className = "" }: { className?: string }) {
  const h = COPY.hero;

  return (
    <div className={`flex flex-col items-center gap-4 text-center ${className}`}>
      <p className="max-w-xs text-sm text-ink md:max-w-none md:text-base">
        {h.what}
      </p>
      <div className="flex w-full max-w-xs flex-col gap-3 md:w-auto md:max-w-none md:flex-row">
        <Link
          href="/start"
          className="press flex min-h-12 items-center justify-center bg-accent px-7 text-sm font-semibold text-surface transition-colors duration-200 hover:bg-accent/90"
        >
          {h.cta}
        </Link>
        <a
          href="#work"
          className="press flex min-h-12 items-center justify-center border border-ink bg-bg px-7 text-sm font-semibold text-ink transition-colors duration-200 hover:bg-ink hover:text-surface"
        >
          {h.work}
        </a>
      </div>
      <p className="text-xs text-muted">{h.terms}</p>
    </div>
  );
}
