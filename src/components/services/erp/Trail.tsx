"use client";

import Link from "next/link";
import { useRef } from "react";
import { useReading } from "@/lib/story";
import type { Service } from "../../../../content/services";
import { orderTrail as trail } from "../../../../content/services/custom-erp-development";
import s from "./trail.module.css";

/*
 * SO-1093's trail on a 520 × 640 plane, drawn as a branch graph: the order's record runs down the first lane,
 * and each module branches off it where it does its part and joins back when that part is done.
 */
const LANES = [14, 36, 58];
const TOP = 58;
const ROW = 38;
const y = (row: number) => TOP + row * ROW + ROW / 2;
const REPORT = TOP + trail.rows.length * ROW + 14;
/** each row's lane */
const LANE = [0, 0, 1, 2, 2, 1, 2, 2, 2, 0, 1, 1];
/** a curve from one lane and row to another */
const bend = (a: number, r1: number, b: number, r2: number) => `M${LANES[a]} ${y(r1)}C${LANES[a]} ${(y(r1) + y(r2)) / 2} ${LANES[b]} ${(y(r1) + y(r2)) / 2} ${LANES[b]} ${y(r2)}`;
const down = (lane: number, r1: number, r2: number) => `M${LANES[lane]} ${y(r1)}V${y(r2)}`;
/** each line of the graph and the module it belongs to */
const lines: [string, number][] = [
  [`M${LANES[0]} ${y(0)}V${REPORT}`, 0],
  [bend(0, 1, 1, 2), 1],
  [down(1, 2, 5), 1],
  [bend(1, 2, 2, 3), 2],
  [down(2, 3, 4), 2],
  [bend(2, 4, 1, 5), 2],
  [bend(1, 5, 2, 6), 3],
  [down(2, 6, 8), 3],
  [bend(2, 8, 0, 9), 3],
  [bend(2, 8, 1, 10), 4],
  [down(1, 10, 11), 4],
  [`M${LANES[1]} ${y(11)}C${LANES[1]} ${y(11) + 22} ${LANES[0]} ${y(11) + 16} ${LANES[0]} ${REPORT}`, 4],
];

/** The six parts of an ERP, each drawing in its share of one order's trail as it is read. */
export function Trail({ h2, items, topic }: Service["included"] & { topic: string }) {
  const root = useRef<HTMLDivElement>(null);
  const open = useReading(root);
  // without scripts every part shows (trail.module.css); with them, parts not read yet wait and the part being read is the change
  const state = (m: number) => (m === open ? "now" : m > open ? "next" : "done");

  return (
    <section className="sec" aria-labelledby="included-title">
      <div className="wrap">
        <h2 id="included-title" className={s.title}>
          {h2}
        </h2>
        <div ref={root} className={s.layout}>
          <div className={s.frame} aria-hidden="true">
            <div className={s.stage}>
              <div className={s.head}>
                <b className="num">{trail.order}</b>
                <span>{trail.name}</span>
              </div>
              <svg className={s.graph} viewBox={`0 0 72 ${REPORT}`} width="72" height={REPORT}>
                {lines.map(([d, m]) => (
                  <path key={d} d={d} pathLength={1} data-s={state(m)} />
                ))}
                {trail.rows.map(([m], i) => (
                  <circle key={i} cx={LANES[LANE[i]]} cy={y(i)} r="4.5" data-s={state(m)} />
                ))}
              </svg>
              <ol className={s.rows}>
                {trail.rows.map(([m, date, what, detail]) => (
                  <li key={what} data-s={state(m)}>
                    <span className={`num ${s.date}`}>{date}</span>
                    <span className={s.what}>
                      <b>{what}</b>
                      <span>{detail}</span>
                    </span>
                    <span className={s.module}>{trail.modules[m]}</span>
                  </li>
                ))}
              </ol>
              <div className={s.report} style={{ top: REPORT }} data-s={state(5)}>
                <p>
                  <b>{trail.report.title}</b>
                  <span>{trail.modules[5]}</span>
                </p>
                <dl>
                  {trail.report.figures.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd className="num">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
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
