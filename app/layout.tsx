import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import {
  Inter,
  Syne,
  Space_Grotesk,
  Space_Mono,
} from "next/font/google";
import { SITE, SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Studio display face — section titles + closing CTA on the main Vilas site.
const syne = Syne({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-syne",
});

// Wordmark face — variable (300 dim helpers / 700 bright core in the reveal).
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-grotesk",
});

// Utility/mono — ".studio" and small UI labels. 700 added for the bumped
// eyebrow labels (Noah's fix, §3 note) — everything else still uses 400.
const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-space-mono",
});

// The search/share snippet is the first trust impression — a prospect from a
// cold email Googles the name to check it's real (CLAUDE.md §1). So the meta
// reads like a plain, real business and links unfurl with title + description.
// TODO(name): real OG image + favicon still pending (needs a designed asset, §12).
const META_TITLE = `${SITE.name}: web design studio for small businesses`;
const META_DESCRIPTION = `A web design studio. We build websites for local businesses that look expensive — and aren't.`;

// Organization, not LocalBusiness — Vilas has no physical location, so no
// address/geo claims. Rendered as a plain <script> in the body; JSON-LD is
// picked up by crawlers regardless of where in the document it sits.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE_URL,
  logo: `${SITE_URL}/vilas-mark.webp`,
  areaServed: "United States",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: META_TITLE,
  description: META_DESCRIPTION,
  applicationName: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: META_TITLE,
    description: META_DESCRIPTION,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: META_TITLE,
    description: META_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`${inter.variable} ${syne.variable} ${spaceGrotesk.variable} ${spaceMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
