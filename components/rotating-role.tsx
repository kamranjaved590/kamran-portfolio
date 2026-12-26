"use client";

import { useEffect, useState } from "react";
import { roles } from "@/lib/data";

/**
 * Rotating role line for the hero. Cycles honest titles with a
 * slide/blur entrance. Screen readers get one stable line, and
 * prefers-reduced-motion keeps the first role static.
 */
export function RotatingRole() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % roles.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="inline-flex max-w-full items-baseline gap-2.5">
      <span aria-hidden className="h-2 w-2 shrink-0 translate-y-[-2px] rounded-full bg-[#ff2d55] shadow-[0_0_12px_rgba(255,45,85,0.9)]" />
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden className="relative inline-block min-w-0 overflow-hidden pb-1 align-bottom">
        <span
          key={roles[index]}
          className="animate-role-in block truncate bg-gradient-to-r from-[#22e584] via-emerald-300 to-[#ff2d55] bg-clip-text font-display font-bold uppercase tracking-wide text-transparent"
        >
          {roles[index]}
        </span>
      </span>
    </span>
  );
}
