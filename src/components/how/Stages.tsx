"use client";

import { useEffect, useRef } from "react";
import { stages } from "@/scenes/how";
import s from "./Stages.module.css";

/**
 * The five stages as cards. Scrolling, each card stops just under the one before it, so its number and name stay
 * in view; at the end the five names stand as one list. Without motion they are a plain list of cards.
 */
export function Stages() {
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const places = [...list.current!.children] as HTMLElement[];
    let raf = 0;
    const read = () => {
      raf = 0;
      // a card is passed once the next one has reached its resting place over it
      places.forEach((p, i) => {
        const next = places[i + 1];
        const css = next && getComputedStyle(next);
        p.toggleAttribute("data-past", !!css && css.position === "sticky" && next.getBoundingClientRect().top <= parseFloat(css.top) + 1);
      });
    };
    const onScroll = () => {
      raf ||= requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="sec" aria-labelledby="stages-title">
      <div className="wrap">
        <h2 id="stages-title" className={s.title}>
          Five stages, and the first one is free.
        </h2>
        <ol ref={list} className={s.stack}>
          {stages.map((st, i) => (
            <li key={st.id} className={s.place} style={{ "--i": i } as React.CSSProperties}>
              <div className={s.card}>
                <div className={s.head}>
                  <span className={s.no} aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{st.name}</h3>
                  {st.free && <em className={s.free}>Free</em>}
                </div>
                <div className={s.body}>
                  <p>{st.line}</p>
                  <dl>
                    <div>
                      <dt>You</dt>
                      <dd>{st.you}</dd>
                    </div>
                    <div>
                      <dt>You receive</dt>
                      <dd>{st.get}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
