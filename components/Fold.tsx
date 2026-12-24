"use client";

import { useId, useState } from "react";

// A row that folds on phones and is always open from `md` up. The content is
// always in the page, so search engines and "find in page" still see it.
export function Fold({
  title,
  children,
  className = "",
}: {
  title: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className={className}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="fold-btn flex w-full items-center justify-between gap-6 py-5 text-left font-semibold md:hidden"
      >
        {title}
        <span
          aria-hidden="true"
          className={`text-xl font-normal text-accent transition-transform duration-300 ease-out-expo ${open ? "rotate-45" : ""}`}
        >
          +
        </span>
      </button>
      <div className="hidden font-semibold md:block">{title}</div>
      <div id={id} className="fold" data-open={open}>
        <div className="overflow-hidden">{children}</div>
      </div>
    </div>
  );
}
