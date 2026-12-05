"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/kit/Icon";
import { Stage } from "@/components/kit/Stage";
import { useScene } from "@/lib/scene";
import { Plan, planLabel, stages } from "@/scenes/plan";
import s from "./Process.module.css";

/** How we work, in brief: the five stages beside the one plan they write. */
export function Process() {
  const [active, setActive] = useState(0);
  const { ref, ...scene } = useScene(stages[active].steps, { onDone: () => setActive((active + 1) % stages.length) });

  // leaving the screen ends the story; it begins again from the first stage
  const [still, setStill] = useState(scene.still);
  if (still !== scene.still) {
    setStill(scene.still);
    if (scene.still) setActive(0);
  }

  const pick = (i: number) => {
    setActive(i);
    if (scene.paused) scene.toggle();
  };
  const has = (id: string) => {
    if (scene.still) return true;
    const stage = stages.findIndex((st) => st.steps.some((x) => x.id === id));
    return stage < active || (stage === active && scene.at(id));
  };

  const is = (id: string) => !scene.still && scene.is(id);

  return (
    <section className="sec" aria-labelledby="process-title">
      <div className="wrap">
        <h2 id="process-title">It starts with a free conversation.</h2>
        <p className={`lede ${s.lede}`}>Then a plan made for your business, and only then the build.</p>

        <div ref={ref} className={s.story}>
          <ol className={s.stages}>
            {stages.map((st, i) => (
              <li
                key={st.name}
                className={s.stage}
                data-open={i === active || undefined}
                data-state={scene.still || i < active ? "done" : i === active ? "now" : undefined}
                style={i === active ? ({ "--total": `${scene.total}ms`, "--play": scene.running ? "running" : "paused" } as React.CSSProperties) : undefined}
              >
                <h3>
                  <button type="button" onClick={() => pick(i)} aria-current={i === active ? "step" : undefined}>
                    <span>{i + 1}</span>
                    {st.name}
                  </button>
                  {st.tag && <em>{st.tag}</em>}
                </h3>
                <p className={s.line}>{st.line}</p>
                <i key={i === active ? scene.run : "off"} />
              </li>
            ))}
          </ol>
          <Stage w={760} h={500} narrow={440} label={planLabel}>
            <Plan has={has} is={is} now={active} />
          </Stage>
        </div>

        <div className={s.foot}>
          <Link className={`tlink ${s.more}`} href="/how-we-work/">
            See how we work
            <Icon name="arrow" size={16} />
          </Link>
          <button type="button" className={s.pause} onClick={scene.toggle} aria-label={scene.paused ? "Play story" : "Pause story"}>
            <Icon name={scene.paused ? "play" : "pause"} size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}
