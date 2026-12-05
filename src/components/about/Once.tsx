"use client";

import { useEffect, useRef } from "react";

/** Drawings that share a queue play one after another, so only one moves on the screen at a time. */
let busyUntil = 0;
/** Drawings that arrive in the same moment are put in the queue in page order, top first. */
let arriving: { el: Element; ms: number; delay: number; go: (wait: number) => void }[] = [];
function enqueue(item: (typeof arriving)[number]) {
  arriving.push(item);
  if (arriving.length > 1) return;
  setTimeout(() => {
    const batch = arriving.sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    arriving = [];
    for (const it of batch) {
      const at = Math.max(performance.now() + it.delay, busyUntil);
      if (it.ms) busyUntil = at + it.ms;
      it.go(at - performance.now());
    }
  });
}

/**
 * A drawing that plays once each time it comes into view, then rests.
 * It marks itself `data-state="wait"` on mount and `"play"` when enough of it shows; it goes back to
 * waiting only when it has left the screen, so it plays again on return. Give `ms` (its running time)
 * to put it in the shared queue. Without JavaScript or with reduced motion it never gets a state, and the
 * CSS shows the finished drawing.
 */
export function Once({ className, view = 0.6, delay = 0, ms = 0, children }: { className?: string; view?: number; delay?: number; ms?: number; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.state = "wait";
    let timer = 0;
    let queued = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) {
          clearTimeout(timer);
          queued = false;
          el.dataset.state = "wait";
        } else if (e.intersectionRatio >= view && el.dataset.state === "wait" && !queued) {
          queued = true;
          enqueue({ el, ms, delay, go: (wait) => queued && (timer = window.setTimeout(() => (el.dataset.state = "play"), wait)) });
        }
      },
      { threshold: [0, view] },
    );
    io.observe(el);
    return () => {
      clearTimeout(timer);
      io.disconnect();
      delete el.dataset.state;
    };
  }, [view, delay, ms]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
