"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { bottomMorph } from "@/components/menu/bottom-morph.js";
import { COPY, SITE } from "@/lib/site";

const OPTIONS = {
  links: [
    { label: "The styles", href: "#work" },
    { label: "Client sites", href: "#clients" },
    { label: "Prices", href: "#services" },
    { label: "How it works", href: "#process" },
    { label: "Questions", href: "#faq" },
  ],
  small: [{ label: "Send us changes", href: "/updates" }],
  social: [{ label: "Email us", href: `mailto:${SITE.email}` }],
  cta: { label: COPY.hero.cta, href: "/start" },
};

// The bar at the foot of the screen on phones. It grows up into the menu, and
// "Start a project" stays in it. When it shows is decided in StickyStartButton.
export function PhoneMenu() {
  const router = useRouter();

  useEffect(() => {
    const page = document.getElementById("site");
    if (!page) return;
    // a link to a section the page isn't showing would go nowhere
    const links = OPTIONS.links.filter((l) => document.getElementById(l.href.slice(1)));
    const menu = bottomMorph({
      ...OPTIONS,
      links,
      page,
      onNavigate: (href: string, event: MouseEvent) => {
        if (!href.startsWith("/")) return;
        event.preventDefault();
        router.push(href);
      },
    });
    return () => menu.destroy();
  }, [router]);

  return null;
}
