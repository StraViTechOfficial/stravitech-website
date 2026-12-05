"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { areas } from "@/scenes/how";
import { servicePath, services } from "../../../content/services";
import s from "./Areas.module.css";
import { Drawing } from "./Drawings";

/** When each of an area's three lines is ticked, as a share of its drawing. */
const ticks = [0.3, 0.6, 0.9];
const pinned = "(min-width: 980px) and (prefers-reduced-motion: no-preference)";

/**
 * The four areas. On wide screens each one holds still while the page scrolls on, and its drawing moves from
 * the problem to the working state as it is read. Narrow screens draw it as it passes. Without motion, finished.
 */
export function Areas() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const blocks = [...root.current!.querySelectorAll<HTMLElement>("[data-area]")];
    const parts = blocks.map((b) => ({ block: b, draw: b.querySelector<SVGSVGElement>("[data-draw]")!, signs: [...b.querySelectorAll<HTMLElement>("[data-sign]")] }));
    const wide = window.matchMedia(pinned);
    let raf = 0;
    const read = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const { block, draw, signs } of parts) {
        let p: number;
        if (wide.matches) {
          // from arriving (top at 40% of the screen) to the end of its hold, finishing a little early so it rests
          const r = block.getBoundingClientRect();
          p = (vh * 0.4 - r.top) / ((r.height - vh) * 0.85 + vh * 0.4);
        } else {
          const r = draw.getBoundingClientRect();
          p = (vh * 0.92 - r.top) / (vh * 0.62);
        }
        p = Math.min(1, Math.max(0, p));
        draw.style.setProperty("--p", p.toFixed(4));
        signs.forEach((li, i) => li.toggleAttribute("data-off", p < ticks[i]));
      }
    };
    const onScroll = () => {
      raf ||= requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    wide.addEventListener("change", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      wide.removeEventListener("change", onScroll);
    };
  }, []);

  return (
    <div ref={root}>
      {areas.map((a) => (
        <section key={a.id} id={a.id} className={s.area} aria-labelledby={`${a.id}-title`} data-area>
          <div className={s.hold}>
            <div className={`wrap ${s.pair}`}>
              <div className={s.text}>
                <p className={s.name}>
                  {a.name} <span>· {a.word}</span>
                </p>
                <h2 id={`${a.id}-title`}>{a.title}</h2>
                <ul className={s.signs}>
                  {a.signs.map((x) => (
                    <li key={x} data-sign>
                      <Check size={14} strokeWidth={2.6} aria-hidden="true" />
                      {x}
                    </li>
                  ))}
                </ul>
                <ul className={s.services} aria-label={`${a.name} services`}>
                  {services
                    .filter((x) => x.area === a.id)
                    .map((x) => (
                      <li key={x.slug}>
                        <Link href={servicePath(x.slug)}>{x.name}</Link>
                      </li>
                    ))}
                </ul>
              </div>
              <figure className={s.panel}>
                <Drawing area={a.id} />
              </figure>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
