import * as React from "react";
import { cn } from "@/lib/utils";

// Glassy skill/tech chip
function Badge({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center gap-1.5 break-words rounded-full border border-white/12 bg-white/[0.06] px-3 py-1 text-left text-xs font-medium text-neutral-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/60 hover:text-white hover:shadow-[0_0_18px_-6px_rgba(34,229,132,0.9)]",
        className,
      )}
      {...props}
    />
  );
}

export { Badge };
