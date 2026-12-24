import { SITE } from "@/lib/site";
import { HeroActions } from "./HeroActions";
import { DesktopHero } from "./DesktopHero";

// Desktop: a fractured 3D tile grid with the wordmark baked in (FracturedHero).
// Phones: nothing here but the real heading. Their hero is the opening of the
// work section (WorkZoom), where the site screens rise under the name.
export function Hero() {
  const dotted = SITE.domain.slice(SITE.domain.indexOf("."));

  return (
    <section id="top" className="relative">
      <h1 className="sr-only">{`${SITE.brand.toUpperCase()}${dotted}`}</h1>
      <p className="sr-only max-md:hidden">{SITE.tagline}</p>
      <div className="max-md:hidden">
        <DesktopHero />
        <div className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center px-6">
          <HeroActions className="pointer-events-auto" />
        </div>
      </div>
    </section>
  );
}
