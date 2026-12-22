"use client";

// "Out in the world": real client sites in the Kopp hotel slider, a plain
// click-through carousel so it doesn't repeat the scroll zoom above it.
// Renders nothing if nothing is published: the site never fabricates a client
// (CLAUDE.md §7).

import { useMemo } from "react";
import KoppEffect from "@/components/kopp/KoppEffect";
import { hotelSlider } from "@/components/kopp/hotel-slider.js";
import "@/components/kopp/kopp.css";
import { SectionHeading } from "@/components/SectionHeading";
import { COPY } from "@/lib/site";
import type { ClientSite } from "@/lib/clientSites";

function label(site: ClientSite) {
  return site.build_type === "custom" ? "Custom build" : `Built from the ${site.style_name} style`;
}

type Item = { src: string; title: string; sub: string; text: string; url: string };

export function ClientSites({ sites }: { sites: ClientSite[] }) {
  const options = useMemo(() => {
    const items: Item[] = sites
      .filter((s) => s.image)
      .map((s) => ({
        // captures are large PNGs; let Next resize them
        src: `/_next/image?url=${encodeURIComponent(s.image!.url)}&w=1200&q=75`,
        title: s.name,
        sub: label(s),
        text: s.description ?? "",
        url: s.url,
      }));
    return {
      items,
      cta: "Visit the site",
      onOpen: (item: Item) => window.open(item.url, "_blank", "noopener,noreferrer"),
    };
  }, [sites]);

  if (options.items.length === 0) return null;

  return (
    <section id="clients" className="border-t border-line pt-24 md:pt-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          eyebrow="Client sites"
          a={COPY.headings.clientSites.a}
          b={COPY.headings.clientSites.b}
        />
      </div>

      <KoppEffect effect={hotelSlider} options={options} className="client-slider" />

      {/* the slider is drawn by script, so search engines get plain links */}
      <ul className="sr-only">
        {options.items.map((i) => (
          <li key={i.url}>
            <a href={i.url} tabIndex={-1}>
              {i.title}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
