"use client";

/* React / Next.js wrapper for any Kopp effect.

     <KoppEffect effect={photoRow} options={{ items }} />                 a section
     <KoppEffect effect={curtainLift} options={{ logo: "TR" }} className="h-svh">
       {the real hero, with its data-kp-* attributes}
     </KoppEffect>                                                         a preloader

   Import "kopp.css" once in the root layout. Keep `items` in a constant or
   useMemo: a new array on every render restarts the effect. */
import { useEffect, useRef, type ReactNode } from "react";

type Handle = { destroy: () => void; remove?: () => void };
type Effect<O> = (root: HTMLElement, options: O) => Handle;

export default function KoppEffect<O extends object>({ effect, options, className, children }: { effect: Effect<O>; options: O; className?: string; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const handle = effect(ref.current, options);
    return () => (handle.remove ?? handle.destroy)();
  }, [effect, options]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
