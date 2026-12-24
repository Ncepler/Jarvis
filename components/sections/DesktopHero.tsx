"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const FracturedHero = dynamic(() => import("./FracturedHero").then((m) => m.FracturedHero), { ssr: false });

// Loads the 3D grid (and Three.js with it) on wide screens only. Phones have
// their own hero and never download it.
export function DesktopHero() {
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const mq = matchMedia("(min-width: 768px)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // same height and colour as the grid, so nothing jumps when it arrives
  return <div className="h-svh min-h-[560px] bg-[#1a1a1a]">{wide && <FracturedHero />}</div>;
}
