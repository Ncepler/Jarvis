import { Opening } from "@/components/Opening";
import type { Viewport } from "next";
import { getImageProps } from "next/image";
import { Footer } from "@/components/Footer";
import { PhoneMenu } from "@/components/PhoneMenu";
import { PinnedLogo } from "@/components/PinnedLogo";
import { SmoothScroll } from "@/components/SmoothScroll";
import { StickyStartButton } from "@/components/StickyStartButton";
import { About } from "@/components/sections/About";
import { ClientSites } from "@/components/sections/ClientSites";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { DoTheMath } from "@/components/sections/DoTheMath";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Pricing } from "@/components/sections/Pricing";
import { Seo } from "@/components/sections/Seo";
import { Services } from "@/components/sections/Services";
import { WorkZoom } from "@/components/sections/WorkZoom";
import "@/components/menu/menu.css";
import { stylePickerEntries } from "@/lib/projects";
import { listClientSites } from "@/lib/clientSites";

// Lets the phone menu and the full-screen client view clear the home bar.
export const viewport: Viewport = { viewportFit: "cover", themeColor: "#efe9dd" };

// A server component so the "Out in the world" gallery can read real client
// sites out of Supabase at request time (Noah adds rows by hand — no
// redeploy needed for them to show up).
export default async function Home() {
  const clientSites = await listClientSites();

  const phones = clientSites.flatMap((s) => (s.phone ? [{ url: s.phone }] : []));

  // Start fetching the phone hero's screens from the HTML itself. Sizes match
  // the images in WorkZoom, or the browser would download them twice.
  const heroScreens = [
    { src: stylePickerEntries[0].screenshotTall, sizes: "100vw" },
    ...phones.slice(0, 2).map((p) => ({ src: p.url, sizes: "60vw" })),
  ].map((i) => getImageProps({ ...i, alt: "", fill: true }).props);

  return (
    <>
      {heroScreens.map((i) => (
        <link
          key={i.src}
          rel="preload"
          as="image"
          media="(max-width: 767px)"
          imageSrcSet={i.srcSet}
          imageSizes={i.sizes}
          fetchPriority="high"
        />
      ))}
      <Opening />
      <SmoothScroll />
      <PhoneMenu />
      <div id="site">
      <PinnedLogo />
      <StickyStartButton />
      <main>
        <Hero />
        {/* proof first, then price */}
        <WorkZoom clients={phones} />
        <ClientSites sites={clientSites} />
        <Services />
        <HowItWorks />
        <DoTheMath />
        <Pricing />
        <Seo />
        <Faq />
        <About />
        <ClosingCta />
      </main>
      <Footer />
      </div>
    </>
  );
}
