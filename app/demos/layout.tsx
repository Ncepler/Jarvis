import { Fraunces, Inter_Tight, Oswald, Playfair_Display } from "next/font/google";

// The demos' own faces, loaded here so the studio's pages never download them.

// Demo sites only — a neutral grotesque for the dark Axel's/Sallem-style
// contractor demos (components/demos/*). Kept separate from the Vilas brand
// faces so the demos never read like the studio's own wordmark.
const interTight = Inter_Tight({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-tight",
});

// Demo display serif — florist + bakery header type (SKILL §13a/§13b). Demo-only.
const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
});

// Demo condensed display — barber signage type (SKILL §13c). Demo-only.
const oswald = Oswald({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-oswald",
});

// Magician-only playbill display serif (SKILL §16b) — the theatrical
// exception. High-contrast Didone-ish serif for the vintage magic-poster
// feel; never used on any local-service demo or the main site.
const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
});

export default function DemosLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${interTight.variable} ${fraunces.variable} ${oswald.variable} ${playfair.variable}`}>
      {children}
    </div>
  );
}
