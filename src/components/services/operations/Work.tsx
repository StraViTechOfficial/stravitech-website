"use client";

import { BellRing, Check, FileText, Phone, PhoneIncoming } from "lucide-react";
import { useRef } from "react";
import { PauseButton } from "@/components/kit/Panel";
import { gsap, moving, useGSAP } from "@/lib/motion";
import { operationsAtWork as words } from "../../../../content/services/operations-management-system";
import { takeTurns } from "../growth/plan";
import { dateOf, jobs, MARKED } from "./jobs";
import { scenes } from "./work";
import s from "./work.module.css";

const { alert, drawing, test, call } = words;

/* FS-2207's days, from its first day to two days past its promise */
const job = jobs[MARKED];
const FROM = job.s;
const DAYS = job.p + 3 - FROM;
/** where each stage starts and how long it runs, after the alert, counted from the strip's first day */
const bars = (() => {
  let t = 0;
  return job.work.map((len, i) => {
    const bar = { from: t, len };
    t += len + (job.after[i] ?? 0);
    return bar;
  });
})();
const WAIT = { from: bars[1].from + bars[1].len, len: job.after[1] };
const PROMISE = job.p + 1 - FROM;
/** the strip's ruler: each Monday */
const ticks = Array.from({ length: DAYS }, (_, i) => i).filter((i) => (FROM + i) % 6 === 0);

/* the gauge: 0 to 20 bar over 270 degrees */
const MAX = 20;
const angle = (v: number) => -135 + (v / MAX) * 270;
const READING = 13.8;
const polar = (v: number, r: number) => {
  const a = ((angle(v) - 90) * Math.PI) / 180;
  return [80 + Math.cos(a) * r, 80 + Math.sin(a) * r];
};

const Card = ({ h3, text, wide, children }: { h3: string; text: string; wide?: boolean; children: React.ReactNode }) => (
  <li className={s.card} data-wide={wide || undefined} data-card="">
    <div className={s.art} aria-hidden="true">
      {children}
    </div>
    <h3>{h3}</h3>
    <p>{text}</p>
  </li>
);

/** A drawing sheet on white paper: a floor with its sprinkler heads and the title block */
const Sheet = ({ rev, date, current }: { rev: string; date: string; current?: boolean }) => (
  <div className={s.sheet} data-current={current || undefined}>
    <svg viewBox="0 0 200 120" className={s.plan}>
      <rect x="6" y="6" width="188" height="108" />
      <path d="M70 6V60H6M70 60H124V114M124 36H194" />
      {Array.from({ length: 6 }, (_, c) =>
        Array.from({ length: 3 }, (_, r) => <circle key={`${c}${r}`} cx={20 + c * 32 + (current && r === 1 ? 6 : 0)} cy={24 + r * 34} r="2.6" />),
      )}
      <path d="M14 58H186" className={s.pipe} />
    </svg>
    <div className={s.block}>
      <span>
        <b className="num">{drawing.sheet}</b>
        {drawing.title}
      </span>
      <span className={s.rev}>
        <b>Rev {rev}</b>
        {date}
      </span>
    </div>
  </div>
);

/** One job, FS-2207, in four scenes. The markup is the finished state; the scenes play one at a time. */
export function Work() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const mm = gsap.matchMedia();
      mm.add(moving, () => {
        const stop = new AbortController();
        const cards = gsap.utils.toArray<HTMLElement>("[data-card]", el);
        takeTurns(cards, cards.map((card, i) => scenes[i](card)), el.querySelector<HTMLElement>("[data-pause]")!, stop.signal);
        return () => stop.abort();
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="sec" aria-labelledby="operations-at-work">
      <div className="wrap">
        <div className={s.head}>
          <h2 id="operations-at-work">
            {words.h2[0]} <span>{words.h2[1]}</span>
          </h2>
          <p className="lede">{words.lede}</p>
        </div>

        <ul className={s.cards}>
          {/* 1 the pipes come late; the alert comes the same day, and the date is kept */}
          <Card {...alert} wide>
            <div className={s.alert}>
              <div className={s.top}>
                <span>
                  <b className="num">{alert.job}</b> {alert.name}
                </span>
                <span>{alert.promise}</span>
              </div>
              <div className={s.strip} style={{ "--days": DAYS } as React.CSSProperties}>
                <div className={s.ruler}>
                  {ticks.map((i) => (
                    <span key={i} className="num" style={{ "--at": i } as React.CSSProperties}>
                      {dateOf(FROM + i).label.slice(4)}
                    </span>
                  ))}
                </div>
                {alert.stages.map((stage, i) => (
                  <div key={stage} className={s.lane}>
                    <span className={s.stage}>{stage}</span>
                    <div className={s.track}>
                      {i === 1 && (
                        <i className={s.wait} style={{ "--from": WAIT.from, "--len": WAIT.len } as React.CSSProperties} data-a="wait">
                          <span>{alert.wait}</span>
                        </i>
                      )}
                      <i className={s.bar} style={{ "--from": bars[i].from, "--len": bars[i].len } as React.CSSProperties} data-last={i === 3 || undefined} data-a={i > 1 ? "moves" : undefined} />
                    </div>
                  </div>
                ))}
                <i className={s.flag} style={{ "--at": PROMISE } as React.CSSProperties} />
              </div>
              <div className={s.notice}>
                <BellRing strokeWidth={1.75} />
                <span className={s.swap}>
                  <span className={s.amber} data-a="over">
                    <b>{alert.alertDay}</b> {alert.alertLine} · {alert.owner}
                  </span>
                  <span className={s.cyan} data-a="kept">
                    <b>{alert.kept}</b> · {alert.promise}
                  </span>
                </span>
                <span className={s.button} data-a="action">
                  {alert.action}
                </span>
              </div>
            </div>
          </Card>

          {/* 2 revision C replaces revision B on the job, and the crew opens C */}
          <Card {...drawing}>
            <div className={s.drawings}>
              <div className={s.stack}>
                <div className={s.old} data-a="old">
                  <Sheet rev={drawing.revisions[0][0]} date={drawing.revisions[0][1]} />
                  <span className={`${s.stamp} ${s.swap}`}>
                    <span data-a="wasCurrent">{drawing.current}</span>
                    <span data-a="superseded">{drawing.superseded}</span>
                  </span>
                </div>
                <div className={s.new} data-a="new">
                  <Sheet rev={drawing.revisions[1][0]} date={drawing.revisions[1][1]} current />
                  <span className={`${s.stamp} ${s.now}`}>{drawing.current}</span>
                </div>
              </div>
              <p className={s.crew}>
                <FileText strokeWidth={1.75} />
                <span>{drawing.site}</span>
                <span className={s.swap}>
                  <span data-a="opensOld">Opens Rev {drawing.revisions[0][0]}</span>
                  <b className={s.cyan} data-a="opensNew">
                    {drawing.opens}
                  </b>
                </span>
                <i className={s.wash} data-a="crewWash" />
              </p>
            </div>
          </Card>

          {/* 3 the pressure test holds; each check is logged, and the floor is marked tested */}
          <Card {...test}>
            <div className={s.test}>
              <div className={s.gauge}>
                <svg viewBox="0 0 160 160">
                  <path d={`M${polar(0, 66).join(" ")}A66 66 0 1 1 ${polar(MAX, 66).join(" ")}`} className={s.dial} />
                  <path d={`M${polar(0, 66).join(" ")}A66 66 0 1 1 ${polar(MAX, 66).join(" ")}`} className={s.held} pathLength={1} data-a="held" />
                  {Array.from({ length: MAX + 1 }, (_, v) => {
                    const [x1, y1] = polar(v, v % 5 ? 56 : 52);
                    const [x2, y2] = polar(v, 60);
                    return <line key={v} x1={x1} y1={y1} x2={x2} y2={y2} />;
                  })}
                  {[0, 5, 10, 15, 20].map((v) => {
                    const [x, y] = polar(v, 41);
                    return (
                      <text key={v} x={x} y={y + 3.5}>
                        {v}
                      </text>
                    );
                  })}
                  <g transform={`rotate(${angle(READING)} 80 80)`} data-a="needle">
                    <path d="M78.6 80L80 26L81.4 80Z" className={s.needle} />
                  </g>
                  <circle cx="80" cy="80" r="5" className={s.hub} />
                  <text x="80" y="118" className={s.reading}>
                    {test.reading}
                  </text>
                  <text x="80" y="132" className={s.unit}>
                    {test.unit}
                  </text>
                </svg>
              </div>
              <div className={s.log}>
                <b className={s.logTitle}>{test.title}</b>
                <ul>
                  {test.checks.map(([k, v]) => (
                    <li key={k}>
                      <span className={s.box}>
                        <Check strokeWidth={3} data-a="tick" />
                      </span>
                      <span>{k}</span>
                      <span className="num">{v}</span>
                    </li>
                  ))}
                </ul>
                <span className={`${s.button} ${s.swap}`} data-a="mark">
                  <span data-a="markWas">{test.button[0]}</span>
                  <span className={s.cyan} data-a="marked">
                    {test.button[1]}
                  </span>
                </span>
              </div>
            </div>
          </Card>

          {/* 4 the customer phones; the job is on the screen before the call is picked up */}
          <Card {...call} wide>
            <div className={s.call}>
              <div className={s.phone}>
                <span className={s.avatar}>
                  <Phone strokeWidth={1.75} data-a="ring" />
                </span>
                <b>{call.caller}</b>
                <span>{call.role}</span>
                <span className={`${s.swap} ${s.status}`}>
                  <span data-a="ringing">
                    <PhoneIncoming strokeWidth={1.75} />
                    {call.ringing}
                  </span>
                  <span className={s.talking} data-a="talking">
                    {call.talking}
                  </span>
                </span>
              </div>
              <div className={s.record}>
                <div className={s.top}>
                  <b className="num">{call.job}</b>
                  <span className={s.chip} data-a="chip">
                    {call.onDate}
                  </span>
                </div>
                <dl className={s.rows}>
                  {call.rows.map(([k, v]) => (
                    <div key={k} data-a="row">
                      <dt>{k}</dt>
                      <dd className="num">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className={s.answered} data-a="answered">
                  <Check strokeWidth={2.5} />
                  {call.answered}
                </p>
              </div>
            </div>
          </Card>
        </ul>
        <div className={s.foot}>
          <PauseButton />
        </div>
      </div>
    </section>
  );
}
