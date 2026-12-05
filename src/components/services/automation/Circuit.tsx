"use client";

import { useRef } from "react";
import { gsap, moving, useGSAP } from "@/lib/motion";
import { monthOfSteps as words } from "../../../../content/services/business-process-automation";
import { type Colours, draw, type Frame } from "./field";
import s from "./automation.module.css";

/** The opening: a month of hand steps between the tools. Scrolling connects them into traces, replaces the typing with reading, holds the unusual cases for a person and adds the Monday report. */
export function Circuit({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const intro = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = canvas.current!;
      const c = el.getContext("2d")!;
      const css = getComputedStyle(el);
      const colour: Colours = { ink: css.getPropertyValue("--ink-2"), text: css.getPropertyValue("--ink"), change: css.getPropertyValue("--cyan"), wait: css.getPropertyValue("--wait"), line: css.getPropertyValue("--line-2"), edge: css.getPropertyValue("--line-3"), fill: css.getPropertyValue("--s2"), bg: css.getPropertyValue("--bg"), font: css.fontFamily };
      const now = { at: 4, settled: 1 };
      let frame: Frame;
      const paint = () => draw(c, frame, colour, now.at, now.settled);
      const measure = () => {
        const still = !window.matchMedia(moving).matches;
        const w = el.clientWidth;
        const h = el.clientHeight;
        const sharp = Math.min(2, window.devicePixelRatio);
        el.width = w * sharp;
        el.height = h * sharp;
        c.setTransform(sharp, 0, 0, sharp, 0, 0);
        const wide = w >= 900;
        const text = intro.current!.getBoundingClientRect();
        const edge = text.left + parseFloat(getComputedStyle(intro.current!).paddingLeft);
        const inner = w - 2 * edge;
        const words = wide ? Math.min(400, inner * 0.34) : 0;
        const box = still ? { x: edge, y: 40, w: inner, h: h - 56 } : wide ? { x: edge + words + 24, y: 104, w: inner - words - 24, h: h - 176 } : { x: edge, y: 350, w: inner, h: Math.max(240, h - 478) };
        frame = { w, h, wide, edge, under: Math.min(intro.current!.offsetHeight, h - 190), box };
        paint();
      };

      const mm = gsap.matchMedia();
      mm.add(moving, () => {
        now.at = 0;
        now.settled = 0;
        gsap.to(now, { settled: 1, duration: 2.4, ease: "power3.out", onUpdate: paint });
        const steps = gsap.utils.toArray<HTMLElement>("[data-step]");
        const tl = gsap.timeline({ defaults: { ease: "power1.inOut" }, scrollTrigger: { trigger: root.current, start: "top top+=68", end: "bottom bottom", scrub: 0.6 } });
        // each shot: when the camera leaves, how long it travels
        [[0.15, 1], [1.75, 1], [3.35, 1.1], [4.95, 1.2]].forEach(([start, long], i) => {
          tl.to(now, { at: i + 1, duration: long, ease: i === 3 ? "none" : "power1.inOut", onUpdate: paint }, start);
          // the last figure waits until the report has joined
          if (i) tl.to(steps[i - 1], { autoAlpha: 0, y: -28, duration: 0.3 }, i === 3 ? start + 0.6 : start);
          tl.fromTo(steps[i], { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.35 }, i === 3 ? start + 0.85 : start + long - 0.35);
        });
        tl.to({}, { duration: 0.5 });
        tl.fromTo("[data-note]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0.85);
      });

      const size = new ResizeObserver(measure);
      size.observe(el);
      size.observe(intro.current!);
      measure();
      document.fonts.ready.then(measure);
      return () => size.disconnect();
    },
    { scope: root },
  );

  return (
    <section ref={root} className={s.opening}>
      <div ref={intro} className={`wrap ${s.intro}`}>
        {children}
      </div>
      <div className={s.stage}>
        <canvas ref={canvas} className={s.field} aria-hidden="true" />
        <div className={`wrap ${s.words}`}>
          <h2 className="sr">{words.title}</h2>
          <ol className={s.steps}>
            {words.steps.map(([figure, name, line]) => (
              <li key={name} data-step>
                <h3>
                  <b className="num">{figure}</b> {name}
                </h3>
                <p>{line}</p>
              </li>
            ))}
          </ol>
          <p className={`quiet ${s.note}`} data-note>
            {words.note}
          </p>
        </div>
      </div>
    </section>
  );
}
