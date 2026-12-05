"use client";

import { Bell } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { useReading } from "@/lib/story";
import type { Service } from "../../../../content/services";
import { accountsTree as tree } from "../../../../content/services/financial-system";
import s from "./accounts.module.css";

/*
 * The chart of accounts on a 520 × 640 plane, drawn as a tree from the left: the root, its four groups, and twelve accounts.
 * Each account belongs to one part of the system, and fills in as that part is read.
 */
const TOP = 64;
const ROW = 38;
const GAP = 16;
const X = { root: 10, group: 104, leaf: 196 };
/** each account's centre line, with a gap between groups */
const ys = tree.leaves.map(([g], i) => TOP + i * ROW + g * GAP + ROW / 2);
const groupY = tree.groups.map((_, g) => {
  const mine = ys.filter((_, i) => tree.leaves[i][0] === g);
  return (mine[0] + mine[mine.length - 1]) / 2;
});
const rootY = (groupY[0] + groupY[groupY.length - 1]) / 2;
const MARGIN = ys[ys.length - 1] + ROW / 2 + 18;
const curve = (x1: number, y1: number, x2: number, y2: number) => `M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`;
const ALERTS = 5;
const MARGINS = 3;

/** The six parts of a financial system, each filling in its accounts on the chart as it is read. */
export function Accounts({ h2, items, topic }: Service["included"] & { topic: string }) {
  const root = useRef<HTMLDivElement>(null);
  const open = useReading(root);
  // without scripts the whole chart shows (accounts.module.css); with them, accounts not read yet wait and the part being read is the change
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
                <b>{tree.root[0]}</b>
                <span>{tree.root[1]}</span>
              </div>
              <svg className={s.graph} viewBox={`0 0 ${X.leaf + 6} ${MARGIN}`} width={X.leaf + 6} height={MARGIN}>
                {groupY.map((gy, g) => (
                  <path key={g} d={curve(X.root, rootY, X.group, gy)} pathLength={1} />
                ))}
                {tree.leaves.map(([g, part, , , expected], i) => (
                  <path key={i} d={curve(X.group, groupY[g], X.leaf, ys[i])} data-s={state(part)} data-expected={expected || undefined} pathLength={1} />
                ))}
                <circle cx={X.root} cy={rootY} r="5" className={s.root} />
                {groupY.map((gy, g) => (
                  <circle key={g} cx={X.group} cy={gy} r="4" className={s.group} />
                ))}
                {tree.leaves.map(([, part, , , expected], i) => (
                  <circle key={i} cx={X.leaf} cy={ys[i]} r="4" data-s={state(part)} data-expected={expected || undefined} />
                ))}
              </svg>
              {tree.groups.map((name, g) => (
                <span key={name} className={s.groupName} style={{ top: groupY[g], left: X.group }}>
                  {name}
                </span>
              ))}
              <ol className={s.rows}>
                {tree.leaves.map(([, part, name, figure, expected, alert], i) => (
                  <li key={name} style={{ top: ys[i] - ROW / 2 }} data-s={state(part)} data-expected={expected || undefined}>
                    <span className={s.name}>
                      <b>{name}</b>
                      {alert && (
                        <span className={s.alert} data-s={state(ALERTS)}>
                          <Bell strokeWidth={2} />
                          {alert}
                        </span>
                      )}
                    </span>
                    <span className={`num ${s.figure}`}>{figure}</span>
                  </li>
                ))}
              </ol>
              <div className={s.margin} style={{ top: MARGIN }} data-s={state(MARGINS)}>
                <span>{tree.margin[0]}</span>
                <b className="num">{tree.margin[1]}</b>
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
