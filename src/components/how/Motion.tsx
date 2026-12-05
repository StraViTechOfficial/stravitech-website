"use client";

import { useEffect, useRef } from "react";

/** The page arrives finished. Its drawings play once each, and are loaded after the page itself. */
export function Motion({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stop = new AbortController();
    import("./motion/page").then((m) => !stop.signal.aborted && m.move(ref.current!, stop.signal));
    return () => stop.abort();
  }, []);
  return <div ref={ref}>{children}</div>;
}
