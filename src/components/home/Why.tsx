"use client";

import { useEffect, useRef } from "react";
import { reasons } from "@/scenes/why";
import s from "./Why.module.css";

/** Puts a drawing back to its first line: waiting, or playing from there. */
const start = (cell: HTMLElement, state: "wait" | "play") => {
  delete cell.dataset.state;
  void cell.offsetWidth;
  cell.dataset.state = state;
};

/** Four reasons, all readable at once. Each drawing plays once as it comes into view, and again when the reader points at it. */
export function Why() {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (seen) =>
        seen.forEach(({ target, isIntersecting, intersectionRatio }) => {
          const cell = target.closest("li")!;
          if (!isIntersecting) {
            cell.style.removeProperty("--wait");
            start(cell, "wait");
          } else if (intersectionRatio >= 0.7) cell.dataset.state = "play";
          else cell.dataset.state ??= "wait";
        }),
      { threshold: [0, 0.7] },
    );
    for (const drawing of list.current!.querySelectorAll("svg")) io.observe(drawing);
    return () => io.disconnect();
  }, []);

  const replay = (cell: HTMLElement) => {
    if (cell.dataset.state !== "play" || cell.getAnimations({ subtree: true }).some((a) => a.playState !== "finished")) return;
    cell.style.setProperty("--wait", "1ms");
    start(cell, "play");
  };

  return (
    <section className="sec" aria-labelledby="why-title">
      <div className="wrap">
        <div className={s.head}>
          <h2 id="why-title">Why businesses trust StraViTech.</h2>
          <p className="lede">A partner that understands the business, plans with you and stays accountable until the results show.</p>
        </div>
        <ul ref={list} className={s.reasons}>
          {reasons.map(({ name, line, label, Drawing }) => (
            <li key={name} onPointerEnter={(e) => replay(e.currentTarget)}>
              <h3>{name}</h3>
              <p>{line}</p>
              <svg viewBox="-2 0 446 230" role="img" aria-label={label}>
                <Drawing />
              </svg>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
