import type { CSSProperties, ReactNode } from "react";

/**
 * Scroll reveal without any JavaScript.
 * Browsers with scroll-driven animations fade/slide the block in as it
 * enters the screen; older browsers simply show it (no hidden content).
 * This replaced framer-motion, which was the biggest mobile JS cost.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const style = delay ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined;
  return (
    <div className={className ? `reveal ${className}` : "reveal"} style={style}>
      {children}
    </div>
  );
}
