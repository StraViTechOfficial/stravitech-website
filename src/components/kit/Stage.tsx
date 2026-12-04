"use client";

import { useEffect, useRef } from "react";
import k from "./kit.module.css";

/**
 * A scene's fixed canvas (law 14). The scene is drawn at w × h pixels and scaled to the
 * width available, so every screen size shows the same picture.
 * `bleed` lets the canvas run past the right edge of its column and fade out (law 15).
 */
export function Stage({
  w,
  h,
  bleed = false,
  min = 0,
  focus = 0,
  label,
  sceneRef,
  children,
}: {
  w: number;
  h: number;
  bleed?: boolean;
  /** smallest scale allowed; below it the canvas is cropped instead of shrunk, so a phone shows a legible region (law 14) */
  min?: number;
  /** which part stays in view when cropped: 0 = left edge, 1 = right edge */
  focus?: number;
  /** what the scene shows, for screen readers */
  label: string;
  sceneRef?: React.RefObject<HTMLDivElement | null>;
  children: React.ReactNode;
}) {
  const own = useRef<HTMLDivElement | null>(null);
  const box = sceneRef ?? own;
  const canvas = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const c = canvas.current;
    const el = c?.parentElement;
    if (!el || !c) return;
    const fit = () => {
      const width = el.clientWidth;
      const fitK = Math.min(1, width / w);
      const k = Math.max(fitK, min);
      const cropped = k > fitK;
      c.style.setProperty("--k", String(k));
      c.style.setProperty("--x", cropped ? `${-(w * k - width) * focus}px` : "0px");
      el.style.height = cropped ? `${h * k}px` : "";
      el.toggleAttribute("data-cropped", cropped);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w, h, min, focus]);

  return (
    <div
      ref={box}
      className={`${k.stage} ${bleed ? k.bleed : ""}`}
      style={{ "--w": w, "--h": h } as React.CSSProperties}
      role="img"
      aria-label={label}
    >
      <div ref={canvas} className={k.canvas} data-canvas aria-hidden="true">
        {children}
      </div>
    </div>
  );
}
