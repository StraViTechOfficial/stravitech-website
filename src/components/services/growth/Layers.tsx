"use client";

import Link from "next/link";
import { useRef } from "react";
import { useReading } from "@/lib/story";
import type { Service } from "../../../../content/services";
import s from "./growth.module.css";

/* What is drawn on each sheet, on a 200 × 200 plane */
const sheets = [
  // growth direction
  <>
    <path d="M28 172 148 52M112 52h36v36" />
    <circle cx="28" cy="172" r="7" />
  </>,
  // ideal customer profile
  Array.from({ length: 25 }, (_, i) => <circle key={i} cx={36 + (i % 5) * 32} cy={36 + Math.floor(i / 5) * 32} r="9" data-full={[7, 12, 13].includes(i) || undefined} />),
  // goal cascade
  <>
    <path d="M24 28h152v26H24z" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${24 + i * 40} 66h32v26h-32z`} />)}
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${24 + i * 13.1} 104h8v26h-8z`} />)}
    {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${25 + i * 6} 142v30`} />)}
  </>,
  // team targets
  [[58, 58], [142, 58], [58, 142], [142, 142]].map(([x, y]) => (
    <g key={`${x}${y}`}>
      <circle cx={x} cy={y} r="30" />
      <circle cx={x} cy={y} r="17" />
      <circle cx={x} cy={y} r="5" data-full />
    </g>
  )),
  // scorecards
  [40, 70, 100, 130, 160].map((y, i) => (
    <g key={y}>
      <path d={`M24 ${y}h152`} opacity=".5" />
      <path d={`M24 ${y}h${[118, 92, 134, 76, 110][i]}`} strokeWidth="7" />
      <path d={`M140 ${y - 9}v18`} />
    </g>
  )),
  // review rhythm
  Array.from({ length: 30 }, (_, i) => <rect key={i} x={24 + (i % 6) * 26} y={30 + Math.floor(i / 6) * 29} width="20" height="20" data-full={i % 6 === 5 || undefined} />),
];

/** The six parts of the plan as a pile of sheets. The pile opens at the one being read. */
export function Layers({ h2, items, topic }: Service["included"] & { topic: string }) {
  const root = useRef<HTMLDivElement>(null);
  const open = useReading(root);
  return (
    <section className="sec" aria-labelledby="included-title">
      <div className="wrap">
        <h2 id="included-title" className={s.title}>
          {h2}
        </h2>
        <div ref={root} className={s.layers}>
          <svg viewBox="10 64 380 576" aria-hidden="true">
            {sheets
              .map((marks, i) => (
                <g key={i} className={s.sheet} data-on={i === open || undefined} data-over={i < open || undefined} style={{ transform: `translateY(${100 + i * 50 + (i > open ? 80 : i < open ? -20 : 0)}px)` }}>
                  <g transform="matrix(.866 .5 -.866 .5 200 0)">
                    <rect width="200" height="200" rx="6" />
                    <g className={s.marks}>{marks}</g>
                  </g>
                </g>
              ))
              .reverse()}
          </svg>
          <dl>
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
