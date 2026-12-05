"use client";

import Link from "next/link";
import { useRef } from "react";
import { useReading } from "@/lib/story";
import type { Service } from "../../../../content/services";
import { processMap as map } from "../../../../content/services/business-process-improvement";
import s from "./map.module.css";

/* The map of the dispatch process on a 480 × 604 plane: a lane for each team, a box for each step */
const W = 480;
const LANE = 100;
const TOP = 44;
const STEP = 79;
const BOX = { x: 86, w: 76, h: 34, y: 14 };
const laneY = (i: number) => TOP + i * LANE;
const boxX = (i: number) => BOX.x + i * STEP;
const last = map.steps.length - 1;

const Tick = ({ x, y }: { x: number; y: number }) => <path className={s.tick} d={`M${x} ${y}l3 3 6-6.5`} />;

/** The six parts of process improvement, added one by one to one process map as they are read. */
export function ProcessMap({ h2, items, topic }: Service["included"] & { topic: string }) {
  const root = useRef<HTMLDivElement>(null);
  const open = useReading(root);
  // without scripts every layer shows (map.module.css); with them, layers not yet read wait in the background
  const layer = (i: number) => ({ "data-at": i === open ? "now" : i > open ? "next" : undefined });

  return (
    <section className="sec" aria-labelledby="included-title">
      <div className="wrap">
        <h2 id="included-title" className={s.title}>
          {h2}
        </h2>
        <div ref={root} className={s.layout}>
          <div className={s.frame} aria-hidden="true">
            <svg className={s.map} viewBox={`0 0 ${W} 604`} width={W} height={604}>
              <text className={s.name} x="0" y="18">
                {map.title}
              </text>
              <text className={s.small} x={W} y="18" textAnchor="end">
                {map.version}
              </text>

              {/* lanes */}
              {map.lanes.map(([lane], i) => (
                <g key={lane}>
                  <path className={s.rule} d={`M0 ${laneY(i)}H${W}`} />
                  <text className={s.lane} x="0" y={laneY(i) + 36}>
                    {lane}
                  </text>
                </g>
              ))}
              <path className={s.rule} d={`M0 ${laneY(5)}H${W}`} />

              {/* 1 process map: the steps and the way the work moves */}
              <g {...layer(0)} className={s.layer}>
                {map.steps.map(([step], i) => {
                  const x = boxX(i);
                  const y = laneY(i) + BOX.y;
                  return (
                    <g key={step}>
                      <rect className={s.box} x={x} y={y} width={BOX.w} height={BOX.h} rx="4" />
                      <text className={s.step} x={x + BOX.w / 2} y={y + 21.5} textAnchor="middle">
                        {step}
                      </text>
                      {i < last && <path className={s.arrow} d={`M${x + BOX.w / 2} ${y + BOX.h}V${laneY(i + 1) + BOX.y + BOX.h / 2}H${boxX(i + 1) - 1}m-6-4.5 6 4.5-6 4.5`} />}
                    </g>
                  );
                })}
              </g>

              {/* 2 standard operating procedures, one for each step */}
              <g {...layer(1)} className={s.layer}>
                {map.steps.map(([step, sop], i) => {
                  const [code, count] = sop.split(" · ");
                  const end = i === last;
                  const x = end ? boxX(i) : boxX(i) + BOX.w + 10;
                  const y = laneY(i) + (end ? BOX.y + BOX.h + 20 : BOX.y + 12);
                  return (
                    <g key={step}>
                      <path className={s.doc} d={`M${x} ${y - 9}h7l3 3v9h-10z`} />
                      <text className={s.small} x={x + 16} y={y}>
                        <tspan className={s.strong}>{code}</tspan>
                        <tspan x={x + 16} dy="14">
                          {count}
                        </tspan>
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* 3 quality checks, at the steps where errors start */}
              <g {...layer(2)} className={s.layer}>
                {map.checks.map(([at, what]) => {
                  const x = boxX(at) + BOX.w + 10;
                  const y = laneY(at) + BOX.y + BOX.h + 26;
                  return (
                    <g key={what}>
                      <path className={s.diamond} d={`M${x + 6} ${y - 11}l6 6-6 6-6-6z`} />
                      <text className={s.small} x={x + 18} y={y}>
                        {what}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* 4 handover rules, where work crosses from one team to the next */}
              <g {...layer(3)} className={s.layer}>
                {map.steps.slice(0, last).map(([step], i) => {
                  const x = boxX(i) + BOX.w / 2;
                  const y = laneY(i + 1);
                  return (
                    <g key={step}>
                      <rect className={s.gate} x={x - 32} y={y - 9} width="64" height="18" rx="9" />
                      <text className={s.tiny} x={x} y={y + 3.5} textAnchor="middle">
                        {map.handover}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* 5 operating measures */}
              <g {...layer(4)} className={s.layer}>
                {map.measures.map(([value, what], i) => (
                  <text key={what} x={i * 164} y="578">
                    <tspan className={s.figure}>{value}</tspan>
                    <tspan className={s.small} x={i * 164} dy="18">
                      {what}
                    </tspan>
                  </text>
                ))}
              </g>

              {/* 6 team training, lane by lane */}
              <g {...layer(5)} className={s.layer}>
                {map.lanes.map(([lane, trained], i) => (
                  <g key={lane}>
                    <Tick x={0} y={laneY(i) + 55} />
                    <text className={s.small} x="14" y={laneY(i) + 59}>
                      {trained.replace(" trained", "")}
                    </text>
                    <text className={s.small} x="14" y={laneY(i) + 73}>
                      trained
                    </text>
                  </g>
                ))}
              </g>
            </svg>
          </div>
          <dl className={s.list}>
            {items.map(([name, line], i) => (
              <div key={name} data-read data-on={i === open || undefined}>
                <dt>{name}</dt>
                <dd>{line}</dd>
              </div>
            ))}
          </dl>
          <Link className="tlink" href="/contact/">
            Talk to us about {topic.replace(/\bour\b/, "your")}
          </Link>
        </div>
      </div>
    </section>
  );
}
