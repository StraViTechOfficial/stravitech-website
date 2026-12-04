"use client";

import { useLayoutEffect, useRef, useState } from "react";
import k from "./kit.module.css";

/**
 * The drawn pointer that works a scene (law 19). It travels to the element marked
 * `data-cur="<to>"` inside the same canvas. `press` shows the click.
 */
export function Cursor({ to, press = false, hidden = false }: { to: string | null; press?: boolean; hidden?: boolean }) {
  const el = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  useLayoutEffect(() => {
    const canvas = el.current?.closest<HTMLElement>("[data-canvas]");
    if (!canvas || !to) return;
    const target = canvas.querySelector<HTMLElement>(`[data-cur="${to}"]`);
    if (!target) return;
    const c = canvas.getBoundingClientRect();
    const t = target.getBoundingClientRect();
    const scale = c.width / canvas.offsetWidth || 1;
    setPos({ x: (t.left - c.left + t.width * 0.5) / scale, y: (t.top - c.top + t.height * 0.55) / scale });
  }, [to]);

  return (
    <div
      ref={el}
      className={k.cursor}
      data-press={press || undefined}
      style={{ transform: pos ? `translate(${pos.x}px, ${pos.y}px)` : undefined, opacity: hidden || !pos ? 0 : 1 }}
    >
      <svg width="18" height="20" viewBox="0 0 18 20" aria-hidden="true">
        <path d="M1.5 1.5v14.2l3.9-3.5 2.6 6 2.5-1.1-2.6-5.9h5.4L1.5 1.5z" fill="#edf0f4" stroke="#0a0f1c" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
