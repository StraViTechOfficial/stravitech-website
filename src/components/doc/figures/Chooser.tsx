"use client";

import { useEffect, useRef, useState } from "react";
import s from "./figures.module.css";

/** Each line leans one way: towards a ready product (-1) or custom software (+1). */
const lines: [string, -1 | 1][] = [
  ["This work runs much the same way in most businesses.", -1],
  ["A ready product covers nearly everything we need, as it is.", -1],
  ["We need it working within days.", -1],
  ["How we do this work is part of why customers choose us.", 1],
  ["The team keeps spreadsheets beside the software we use now.", 1],
  ["Several tools hold parts of this work and should act as one.", 1],
  ["We want to own the software and the data.", 1],
];

export function Chooser() {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState<boolean[]>(lines.map(() => false));
  useEffect(() => void (ref.current!.dataset.js = ""), []);
  const ready = lines.filter((l, i) => on[i] && l[1] < 0).length;
  const custom = lines.filter((l, i) => on[i] && l[1] > 0).length;
  const picked = ready + custom;
  // position on the scale: -1 (ready) … +1 (custom)
  const pos = picked ? (custom - ready) / Math.max(3, picked) : 0;
  const verdict = !picked
    ? "Pick the lines that are true for this piece of work."
    : pos <= -0.34
      ? "A ready product is likely the better fit. Check it handles your exceptions before you commit."
      : pos >= 0.34
        ? "Custom software is worth a serious look, at least for the core of this work."
        : "Likely both: a ready product for the standard parts, connected to a custom system for what is yours.";
  return (
    <figure ref={ref} className={s.fig}>
      <div className={s.bar}>
        <figcaption>Which fits this piece of work?</figcaption>
      </div>
      <ul className={s.picks}>
        {lines.map(([t], i) => (
          <li key={t}>
            <button type="button" aria-pressed={on[i]} onClick={() => setOn((o) => o.map((v, j) => (j === i ? !v : v)))}>
              <span className={s.box} aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M3.5 8.5l3 3 6-7" />
                </svg>
              </span>
              {t}
            </button>
          </li>
        ))}
      </ul>
      <div className={s.scale} aria-hidden="true">
        <div className={s.track}>
          <span className={s.slider} style={{ transform: `translateX(${(pos * 50).toFixed(1)}%)` }}>
            <span className={s.marker} />
          </span>
        </div>
        <div className={s.ends}>
          <span>Off-the-shelf</span>
          <span>Both</span>
          <span>Custom</span>
        </div>
      </div>
      <p className={s.verdict} aria-live="polite">
        {verdict}
      </p>
    </figure>
  );
}
