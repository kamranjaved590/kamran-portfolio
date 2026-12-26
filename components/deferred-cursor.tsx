"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// The cursor ring is desktop-only decoration, so its code is not even
// downloaded on phones. It loads after the page is idle.
const CustomCursor = dynamic(
  () => import("@/components/custom-cursor").then((m) => m.CustomCursor),
  { ssr: false },
);

export function DeferredCursor() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(() => setReady(true), { timeout: 3000 })
      : window.setTimeout(() => setReady(true), 1500);
    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle as number);
      else window.clearTimeout(idle as number);
    };
  }, []);

  return ready ? <CustomCursor /> : null;
}
