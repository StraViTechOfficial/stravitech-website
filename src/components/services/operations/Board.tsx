"use client";

import { BellRing, FileCheck2, HardHat } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { useReading } from "@/lib/story";
import type { Service } from "../../../../content/services";
import { jobBoard as words } from "../../../../content/services/operations-management-system";
import { dateOf, end, jobs, MARKED, stageOn, TODAY } from "./jobs";
import s from "./board.module.css";

/*
 * The job board on Sat 17 Oct, drawn at 692 × 480 and scaled to its column. Every job comes from jobs.ts, in the stage it is in that day.
 * Each column belongs to one part and fills as that part is read; the promise alerts are the last part and mark the board's dates.
 */
const SHOW = 4;
const ALERTS = 5;
const FLOORS = [9, 4, 7, 3, 4, 2, 14, 3];
const kind = (j: number) => (j === MARKED ? "Hospital block" : words.kinds[(j * 5) % words.kinds.length]);
const floors = (j: number) => (j === MARKED ? 6 : FLOORS[(j * 5) % FLOORS.length]);
const short = (day: number) => dateOf(day).label.slice(4);
/** due within two working days */
const soon = (day: number) => day - TODAY <= 2;

type Card = { j: number; stage: number };
const open = jobs.map((_, j) => ({ j, stage: stageOn(jobs[j], TODAY) }));
const column = (keep: (c: Card) => boolean, order: (a: Card, b: Card) => number) => open.filter(keep).sort(order);
const byPromise = (a: Card, b: Card) => jobs[a.j].p - jobs[b.j].p || a.j - b.j;
const planned = column((c) => [0, 1, 4, 5].includes(c.stage), byPromise);
const onSite = column((c) => c.stage === 2, byPromise);
const testing = column((c) => c.stage === 3 || c.stage === 6, byPromise);
const done = column((c) => c.stage === 7, (a, b) => end(jobs[b.j], jobs[b.j].after) - end(jobs[a.j], jobs[a.j].after));
const openJobs = planned.length + onSite.length + testing.length;

/** floors tested so far, for a job in testing: its testing days spread over its floors */
const tested = (j: number) => {
  const job = jobs[j];
  const first = end(job, job.after) - job.work[3] + 1;
  return Math.round((floors(j) * (TODAY - first + 1)) / job.work[3]);
};

const Job = ({ c, alert, children }: { c: Card; alert: string; children?: React.ReactNode }) => {
  const job = jobs[c.j];
  const waiting = c.stage === 4 || c.stage === 5;
  return (
    <li className={s.card} data-marked={c.j === MARKED || undefined}>
      <div className={s.cardTop}>
        <b className="num">{job.no}</b>
        {c.stage === 7 ? (
          <span className={`num ${s.due}`}>{short(end(job, job.after))}</span>
        ) : (
          <span className={`num ${s.due}`} data-alert={soon(job.p) ? alert : undefined}>
            {soon(job.p) && <BellRing strokeWidth={2} />}
            {short(job.p)}
          </span>
        )}
      </div>
      <span className={s.kind}>
        {kind(c.j)}, {floors(c.j)} floors
      </span>
      {waiting && (
        <span className={s.waiting}>
          {words.waiting[c.stage - 4]}
        </span>
      )}
      {children}
    </li>
  );
};
const More = ({ n }: { n: number }) => (n > SHOW ? <li className={s.more}>{`+${n - SHOW} ${words.more}`}</li> : null);

/** The six parts of an operations system, each filling its part of one job board as it is read. */
export function Board({ h2, items, topic }: Service["included"] & { topic: string }) {
  const root = useRef<HTMLDivElement>(null);
  const read = useReading(root);
  // without scripts every part shows (board.module.css); with them, parts not read yet wait and the part being read is the change
  const state = (part: number) => (part === read ? "now" : part > read ? "next" : "done");

  const columns: [number, React.ReactNode][] = [
    [
      words.requests.length,
      words.requests.map(([no, what, who, due]) => (
        <li key={no} className={s.card}>
          <div className={s.cardTop}>
            <b className="num">{no}</b>
            <span className={`num ${s.due}`}>{due}</span>
          </div>
          <span className={s.what}>{what}</span>
          <span className={s.kind}>{who}</span>
        </li>
      )),
    ],
    [
      planned.length,
      <>
        {planned.slice(0, SHOW).map((c) => (
          <Job key={c.j} c={c} alert={state(ALERTS)}>
            <span className={s.owner}>{`Project engineer ${(c.j % 3) + 1}`}</span>
          </Job>
        ))}
        <More n={planned.length} />
      </>,
    ],
    [
      onSite.length,
      <>
        {onSite.slice(0, SHOW).map((c) => (
          <Job key={c.j} c={c} alert={state(ALERTS)}>
            <span className={s.owner}>
              <HardHat strokeWidth={1.75} />
              {`Crew ${(c.j % 5) + 1}`}
            </span>
          </Job>
        ))}
        <More n={onSite.length} />
      </>,
    ],
    [
      testing.length,
      testing.map((c) => (
        <Job key={c.j} c={c} alert={state(ALERTS)}>
          <span className={s.checks}>
            <span className="num">{`${tested(c.j)}/${floors(c.j)} ${words.checks}`}</span>
            <i style={{ "--done": tested(c.j) / floors(c.j) } as React.CSSProperties} />
          </span>
        </Job>
      )),
    ],
    [
      done.length,
      <>
        {done.slice(0, SHOW).map((c) => (
          <Job key={c.j} c={c} alert={state(ALERTS)}>
            <span className={s.owner}>
              <FileCheck2 strokeWidth={1.75} />
              {words.documents}
            </span>
          </Job>
        ))}
        <More n={done.length} />
      </>,
    ],
  ];

  return (
    <section className="sec" aria-labelledby="included-title">
      <div className="wrap">
        <h2 id="included-title" className={s.title}>
          {h2}
        </h2>
        <div ref={root} className={s.layout}>
          <div className={s.frame} aria-hidden="true">
            <div className={s.stage} style={{ "--at": Math.min(read, 4) } as React.CSSProperties}>
              <div className={s.head}>
                <b>{words.title}</b>
                <span className="num">
                  {openJobs} {words.open}
                </span>
                <span className="num">{words.date}</span>
              </div>
              <div className={s.board}>
                {columns.map(([count, cards], i) => (
                  <div key={words.columns[i]} className={s.column} data-s={state(i)}>
                    <p className={s.colHead}>
                      <b>{words.columns[i]}</b>
                      <span className="num">{count}</span>
                    </p>
                    <ul>{cards}</ul>
                    <span className={s.part}>{items[i][0]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <dl className={s.list}>
            {items.map(([name, line], i) => (
              <div key={name} data-read data-on={i === read || undefined}>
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
