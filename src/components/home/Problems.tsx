"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/kit/Icon";
import { Stage } from "@/components/kit/Stage";
import { useScene, type Play } from "@/lib/scene";
import { pairs, type Pair } from "@/scenes/problems";
import s from "./Problems.module.css";

const W = 680;
const H = 540;
const NARROW = 480; // phones: the same screens without their side panes

/**
 * Four slides, each a problem with its solution beside it. The next slide shows at the edge;
 * arrows, tabs, swiping or the clock move between them.
 */
export function Problems() {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement | null>(null);

  const go = (i: number) => {
    const el = track.current;
    const to = el?.children[i] as HTMLElement | undefined;
    if (el && to) el.scrollTo({ left: to.offsetLeft - (el.children[0] as HTMLElement).offsetLeft, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    setActive(i);
  };
  const { ref, ...scene } = useScene(pairs[active].steps, { onDone: () => go((active + 1) % pairs.length) });

  // a swipe picks the slide it comes to rest on
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let t = 0;
    const onScroll = () => {
      window.clearTimeout(t);
      t = window.setTimeout(() => {
        const kids = [...el.children] as HTMLElement[];
        const off = kids.map((k) => Math.abs(k.offsetLeft - kids[0].offsetLeft - el.scrollLeft));
        setActive(off.indexOf(Math.min(...off)));
      }, 140);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(t);
      el.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="sec" aria-labelledby="problems-title">
      <div className="wrap">
        <h2 className={s.title} id="problems-title">
          Problems you may be facing, and how they get solved.
        </h2>
        <p className={`lede ${s.lede}`}>Each one as it happens today, then as it works once the system is in place.</p>
      </div>

      <div ref={ref} className={s.story}>
        <div className={`wrap ${s.head}`}>
          <div className={s.tabs} role="tablist" aria-label="Problems">
            {pairs.map((p, i) => (
              <button
                key={p.tab}
                type="button"
                role="tab"
                aria-selected={i === active}
                className={s.tab}
                onClick={() => go(i)}
                data-still={scene.still || undefined}
                style={i === active ? ({ "--total": `${scene.total}ms`, "--play": scene.running ? "running" : "paused" } as React.CSSProperties) : undefined}
              >
                <i key={i === active ? scene.run : "off"} />
                <span>{i + 1}</span>
                {p.tab}
              </button>
            ))}
          </div>
          <button type="button" className={s.pause} onClick={scene.toggle} aria-label={scene.paused ? "Play story" : "Pause story"}>
            <Icon name={scene.paused ? "play" : "pause"} size={14} />
          </button>
          <button type="button" className={s.prev} onClick={() => go(active - 1)} disabled={active === 0} aria-label="Previous problem">
            <Icon name="left" size={22} />
          </button>
          <button type="button" className={s.next} onClick={() => go((active + 1) % pairs.length)} aria-label="Next problem">
            <Icon name="right" size={22} />
          </button>
        </div>

        <div ref={track} className={s.track}>
          {pairs.map((p, i) => (
            <Slide key={p.tab} pair={p} on={i === active} scene={scene} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Slide({ pair: p, on, scene }: { pair: Pair; on: boolean; scene: Play }) {
  // slides that are not playing rest on their finished state
  const sc: Play = on ? scene : { ...scene, still: true, at: () => true, is: () => false };
  const turn = sc.still || sc.at("hold") ? "both" : sc.at("hand") ? "solution" : "problem";
  const key = on ? scene.run : "off"; // a restart begins from a clean first frame
  return (
    <div className={s.pair} data-on={on || undefined} data-turn={turn} role="tabpanel" aria-label={p.tab}>
      <div className={s.text} data-side="problem">
        <p className={s.label}>
          <Icon name="cross" size={14} />
          The problem
        </p>
        <h3>{p.problem.title}</h3>
        <p className={s.line}>{p.problem.line}</p>
      </div>
      <div className={s.frame} data-side="problem">
        <p className={s.result}>{p.problem.result}</p>
        <Stage w={W} h={H} narrow={NARROW} label={p.label.problem}>
          <p.Problem key={key} scene={sc} />
        </Stage>
      </div>
      <div className={s.text} data-side="solution">
        <p className={s.label}>
          <Icon name="check" size={14} />
          The solution
        </p>
        <h3>{p.solution.title}</h3>
        <p className={s.line}>{p.solution.line}</p>
      </div>
      <div className={s.frame} data-side="solution">
        <p className={s.result}>{p.solution.result}</p>
        <Stage w={W} h={H} narrow={NARROW} label={p.label.solution}>
          <p.Solution key={key} scene={sc} />
        </Stage>
      </div>
    </div>
  );
}
