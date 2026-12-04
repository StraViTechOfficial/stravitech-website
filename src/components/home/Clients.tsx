"use client";

import { useEffect, useRef, useState } from "react";
import { clients } from "@/lib/clients";
import s from "./Clients.module.css";

/**
 * "Trusted by": an endless row of client logos. It drifts at a steady pace, follows a drag or a
 * sideways scroll in either direction, keeps the speed it is thrown at and glides back to its pace.
 * Pressing and holding, or keyboard focus, stops it (arrow keys move it). Reduced motion and no
 * JavaScript show every logo in a still, wrapping row.
 */
const PACE = -32; // px per second, leftwards
const GLIDE = 3; // how quickly a throw settles back to the pace (per second)
const MAX = 3000;

type Tone = "mono" | "colour";

export function Clients() {
  const row = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [tone, setTone] = useState<Tone>("mono");

  useEffect(() => {
    const el = row.current!;
    const tr = track.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const events = new AbortController();
    const on = { signal: events.signal };
    let x = 0;
    let v = PACE;
    let raf = 0;
    let last = 0;
    let seen = false;
    let focused = false;
    let pointer: number | null = null;
    let dragging = false;
    let startX = 0;
    let grabbedAt = 0;
    let trail: { t: number; x: number }[] = [];

    const frame = (t: number) => {
      const dt = Math.min(0.05, last ? (t - last) / 1000 : 0);
      last = t;
      if (pointer === null) {
        v += ((focused ? 0 : PACE) - v) * (1 - Math.exp(-GLIDE * dt));
        x += v * dt;
      }
      const set = tr.scrollWidth / 2;
      x = -((((-x % set) + set) % set));
      tr.style.transform = `translate3d(${x}px, 0, 0)`;
      raf = requestAnimationFrame(frame);
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      last = 0;
      if (seen && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      sync();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", sync, on);

    el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || pointer !== null) return;
      pointer = e.pointerId;
      startX = e.clientX;
      grabbedAt = x;
      dragging = false;
      trail = [{ t: e.timeStamp, x: e.clientX }];
      v = 0;
    }, on);
    el.addEventListener("pointermove", (e) => {
      if (e.pointerId !== pointer) return;
      if (!dragging && Math.abs(e.clientX - startX) > 4) {
        dragging = true;
        el.setPointerCapture(e.pointerId);
        el.dataset.drag = "";
      }
      if (!dragging) return;
      x = grabbedAt + e.clientX - startX;
      trail = [...trail.filter((p) => e.timeStamp - p.t < 100), { t: e.timeStamp, x: e.clientX }];
    }, on);
    const release = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return;
      pointer = null;
      delete el.dataset.drag;
      const recent = trail.filter((p) => e.timeStamp - p.t < 100);
      const ms = recent.length > 1 ? e.timeStamp - recent[0].t : 0;
      if (dragging && ms > 0) v = Math.max(-MAX, Math.min(MAX, ((e.clientX - recent[0].x) / ms) * 1000));
    };
    window.addEventListener("pointerup", release, on);
    window.addEventListener("pointercancel", release, on);

    // sideways scroll on a trackpad
    el.addEventListener("wheel", (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      x -= e.deltaX;
    }, { ...on, passive: false });

    el.addEventListener("focus", () => (focused = el.matches(":focus-visible")), on);
    el.addEventListener("blur", () => (focused = false), on);
    el.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") v = 600;
      if (e.key === "ArrowRight") v = -600;
    }, on);

    return () => {
      events.abort();
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className={s.sec} aria-labelledby="clients-title">
      <div className="wrap">
        <h2 className={s.title} id="clients-title">
          Trusted by
        </h2>
        <div ref={row} className={s.row} tabIndex={0} role="group" aria-label="Client logos. Use the arrow keys to move the row.">
          <div ref={track} className={s.track}>
            {[false, true].map((copy) => (
              <ul key={String(copy)} className={s.set} aria-hidden={copy || undefined}>
                {clients.map((c) => (
                  <li key={c.id} className={s.item}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- small, pre-sized files */}
                    <img
                      src={`/img/clients/${tone}/${c.id}.webp`}
                      alt={copy || "text" in c ? "" : c.name}
                      width={c.w}
                      height={c.ih}
                      style={{ "--h": c.h } as React.CSSProperties}
                      draggable={false}
                    />
                    {"text" in c && <span>{c.name}</span>}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>

      {/* REVIEW ONLY: remove with the unused logo set once the founder picks */}
      <div className={s.review} role="group" aria-label="Review: logo colours">
        {(["mono", "colour"] as const).map((t) => (
          <button key={t} type="button" aria-pressed={tone === t} onClick={() => setTone(t)}>
            {t === "mono" ? "One colour" : "Colour"}
          </button>
        ))}
      </div>
    </section>
  );
}
