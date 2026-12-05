"use client";

import { useEffect, useRef } from "react";
import { site } from "@/lib/site";
import s from "./Name.module.css";

const parts = [
  { stem: "Stra", rest: "tegy", line: "Where your business is going, and the order of work that gets it there." },
  { stem: "Vi", rest: "sion", line: "A clear picture of the business you are building, shared by the people building it." },
  { stem: "Tech", rest: "nology", line: "The systems that keep the plan running: software, automation and your presence in the market." },
];

/**
 * The name, then what it is made of. The wordmark stands whole, then its three parts move apart and each
 * finishes its word, letter by letter. The meanings below never move. Without JavaScript or with reduced
 * motion the three words stand finished.
 */
export function Name() {
  const row = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = row.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stems = [...el.querySelectorAll<HTMLElement>("[data-stem]")];
    let played = false;
    let timer = 0;

    /* where each stem has to sit so the three read as one word, centred on the first line */
    const gather = () => {
      el.dataset.state = "wait";
      stems.forEach((st) => (st.style.transform = ""));
      const box = el.getBoundingClientRect();
      const rects = stems.map((st) => st.getBoundingClientRect());
      const width = rects.reduce((w, r) => w + r.width, 0);
      let x = box.left + (box.width - width) / 2;
      rects.forEach((r, i) => {
        stems[i].style.transform = `translate(${x - r.left}px, ${rects[0].top - r.top}px)`;
        x += r.width;
      });
    };
    const open = () => {
      played = true;
      el.dataset.state = "play";
      stems.forEach((st) => (st.style.transform = ""));
    };

    gather();
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting && played) {
          played = false;
          gather();
        } else if (e.intersectionRatio >= 0.9 && !played) {
          clearTimeout(timer);
          timer = window.setTimeout(open, 700);
        } else if (!e.isIntersecting) clearTimeout(timer);
      },
      { threshold: [0, 0.9] },
    );
    io.observe(el);
    const resized = () => !played && gather();
    window.addEventListener("resize", resized);
    return () => {
      clearTimeout(timer);
      io.disconnect();
      window.removeEventListener("resize", resized);
      stems.forEach((st) => (st.style.transform = ""));
      delete el.dataset.state;
    };
  }, []);

  return (
    <section className="sec" aria-labelledby="name-title">
      <div className="wrap">
        <div className={s.head}>
          <h2 id="name-title">Strategy, vision and technology, in one name.</h2>
          <p className="lede">
            The name says how we work. The tagline says it in full: <span className={s.tagline}>{site.tagline.replace(/\.$/, "")}.</span>
          </p>
        </div>
        <div ref={row} className={s.row}>
          <p className="sr">StraViTech: Strategy, Vision, Technology.</p>
          {parts.map((p) => (
            <div key={p.stem} className={s.part}>
              <p className={s.word} aria-hidden="true">
                <span data-stem="" className={s.stem}>
                  {p.stem}
                </span>
                <span className={s.rest}>
                  {[...p.rest].map((c, i) => (
                    <span key={i} style={{ "--i": i } as React.CSSProperties}>
                      {c}
                    </span>
                  ))}
                </span>
              </p>
              <h3 className="sr">{p.stem + p.rest}</h3>
              <p className={s.line}>{p.line}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
