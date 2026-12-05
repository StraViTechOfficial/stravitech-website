"use client";

import Link from "next/link";
import { useRef } from "react";
import { useReading } from "@/lib/story";
import type { Service } from "../../../../content/services";
import { handbook } from "../../../../content/services/organisational-structure-consulting";
import s from "./handbook.module.css";

const box = (x: number, y: number, w: number, h: number, full?: boolean) => <rect key={`${x} ${y}`} x={x} y={y} width={w} height={h} rx="2" data-full={full || undefined} />;

/* What is drawn on each page, on a 240 × 250 plane */
const drawings = [
  // organisation chart
  <>
    {box(90, 8, 60, 26, true)}
    <path d="M120 34v18M30 52h180M30 52v14M90 52v14M150 52v14M210 52v14" />
    {[30, 90, 150, 210].map((x) => (
      <g key={x}>
        {box(x - 24, 66, 48, 24)}
        <path d={`M${x} 90v16M${x - 14} 106h28M${x - 14} 106v10M${x + 14} 106v10`} />
        {box(x - 24, 116, 20, 16)}
        {box(x + 4, 116, 20, 16)}
        {x !== 150 && (
          <>
            <path d={`M${x} 106v34`} />
            {box(x - 10, 140, 20, 16)}
          </>
        )}
      </g>
    ))}
    <path d="M30 186h180M30 206h132M30 226h156" opacity=".5" />
  </>,
  // role descriptions
  <>
    <circle cx="26" cy="26" r="16" data-full />
    <path d="M54 18h110M54 34h70" />
    {[64, 124, 184].map((y, i) => (
      <g key={y}>
        <path d={`M10 ${y}h50`} strokeWidth="5" opacity=".6" />
        <path d={`M10 ${y + 18}h${[210, 180, 196][i]}M10 ${y + 34}h${[150, 120, 90][i]}`} />
      </g>
    ))}
  </>,
  // authority matrix: one level decides each type of decision
  <>
    <path d="M10 8h220M10 36h220" />
    {[0, 1, 2, 3, 4, 5].map((r) => (
      <g key={r}>
        <path d={`M10 ${58 + r * 32}h${[64, 52, 70, 46, 60, 56][r]}`} />
        {[0, 1, 2].map((c) => (
          <g key={c}>{box(110 + c * 42, 47 + r * 32, 30, 22, [1, 0, 2, 1, 0, 2][r] === c)}</g>
        ))}
        <path d={`M10 ${74 + r * 32}h220`} opacity=".4" />
      </g>
    ))}
    {[0, 1, 2].map((c) => (
      <path key={c} d={`M${112 + c * 42} 22h26`} strokeWidth="4" />
    ))}
  </>,
  // accountability matrix: one A in every row
  <>
    {[0, 1, 2, 3].map((c) => (
      <path key={c} d={`M${104 + c * 34} 22h22`} strokeWidth="4" />
    ))}
    <path d="M10 36h220" />
    {["CAIR", "ACIR", "RCAI", "ICRA", "CRAI", "AICR"].map((row, r) => (
      <g key={row}>
        <path d={`M10 ${56 + r * 32}h${[62, 74, 54, 66, 48, 70][r]}`} />
        {[...row].map((m, c) => (
          <text key={c} x={115 + c * 34} y={61 + r * 32} data-full={m === "A" || undefined}>
            {m}
          </text>
        ))}
        <path d={`M10 ${72 + r * 32}h220`} opacity=".4" />
      </g>
    ))}
  </>,
  // leadership meetings: every Monday, with its agenda
  <>
    {Array.from({ length: 35 }, (_, i) => box(10 + (i % 7) * 32, 10 + Math.floor(i / 7) * 30, 26, 24, i % 7 === 0))}
    <path d="M10 182h220" opacity=".4" />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <circle cx="16" cy={200 + i * 20} r="3" data-full />
        <path d={`M28 ${200 + i * 20}h${[140, 112, 160][i]}`} />
      </g>
    ))}
  </>,
  // leadership development plan: where each head is, and the next step
  <>
    {[0, 1, 2, 3].map((r) => (
      <g key={r}>
        <circle cx="22" cy={30 + r * 58} r="12" />
        {[0, 1, 2, 3, 4].map((step) => box(50 + step * 36, 20 + r * 58, 30, 20, step < [3, 2, 4, 1][r]))}
        <path d={`M${50 + [3, 2, 4, 1][r] * 36} ${46 + r * 58}h30`} strokeWidth="3" />
      </g>
    ))}
  </>,
];

/** The six documents as one handbook. Its pages turn to the one being read. */
export function Handbook({ h2, items, topic }: Service["included"] & { topic: string }) {
  const root = useRef<HTMLDivElement>(null);
  const open = useReading(root);
  return (
    <section className="sec" aria-labelledby="included-title">
      <div className="wrap">
        <h2 id="included-title" className={s.title}>
          {h2}
        </h2>
        <div ref={root} className={s.handbook}>
          <div className={s.book} aria-hidden="true">
            <div className={s.spread}>
              <div className={s.cover}>
                <b>{handbook.title}</b>
                <span>{handbook.company}</span>
              </div>
              <div className={s.board} />
              {items.map(([name], i) => (
                <div key={name} className={s.page} data-flipped={i < open || undefined} data-on={i === open || undefined} style={{ "--i": i } as React.CSSProperties}>
                  <div className={s.front}>
                    <i className={s.tab} />
                    <b>{name}</b>
                    <svg viewBox="0 0 240 250">{drawings[i]}</svg>
                  </div>
                  <div className={s.back}>
                    <i className={s.tab} />
                  </div>
                </div>
              ))}
              <div className={s.rings}>
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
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
