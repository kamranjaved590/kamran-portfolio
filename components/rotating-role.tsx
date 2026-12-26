import type { CSSProperties } from "react";
import { roles } from "@/lib/data";

/**
 * Rotating hero role line, animated with CSS only (no JavaScript).
 * All roles are stacked in one grid cell and take turns fading in.
 * Screen readers get one stable line; reduced-motion shows the first role.
 */
export function RotatingRole() {
  return (
    <span className="inline-flex max-w-full items-baseline gap-2.5">
      <span aria-hidden className="h-2 w-2 shrink-0 translate-y-[-2px] rounded-full bg-[#ff2d55] shadow-[0_0_12px_rgba(255,45,85,0.9)]" />
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden className="relative inline-grid min-w-0 overflow-hidden pb-1 align-bottom">
        {roles.map((role, i) => (
          <span
            key={role}
            className="role-cycle col-start-1 row-start-1 block truncate bg-gradient-to-r from-[#22e584] via-emerald-300 to-[#ff2d55] bg-clip-text font-display font-bold uppercase tracking-wide text-transparent"
            style={{ "--role-delay": `${i * 2.6}s` } as CSSProperties}
          >
            {role}
          </span>
        ))}
      </span>
    </span>
  );
}
