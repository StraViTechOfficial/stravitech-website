"use client";

import Link from "next/link";
import { useRef } from "react";
import { useReading } from "@/lib/story";
import type { Service } from "../../../../content/services";
import { contentCalendar as cal } from "../../../../content/services/digital-marketing";
import { septemberWeeks } from "./enquiries";
import s from "./calendar.module.css";

/** the parts, in the order of the six items: plan, content, social, paid, listings, reporting */
const PLAN = 0;
const PAID = 3;
const REPORT = 5;
/** September runs from Tuesday of the first week to Wednesday of the last */
const ADS_FROM = [1, 0, 0, 0, 0];
const ADS_TO = [5, 5, 5, 5, 3];

/** The six parts of digital marketing, each adding its layer to September's content calendar as it is read. */
export function Calendar({ h2, items, topic }: Service["included"] & { topic: string }) {
  const root = useRef<HTMLDivElement>(null);
  const open = useReading(root);
  // without scripts every layer shows (calendar.module.css); with them, layers not read yet wait and the one being read is the change
  const state = (m: number) => (m === open ? "now" : m > open ? "next" : "done");
  const total = septemberWeeks.reduce((a, b) => a + b, 0);

  return (
    <section className="sec" aria-labelledby="included-title">
      <div className="wrap">
        <h2 id="included-title" className={s.title}>
          {h2}
        </h2>
        <div ref={root} className={s.layout}>
          <div className={s.frame} aria-hidden="true">
            <div className={s.stage}>
              <div className={s.head} data-s={state(PLAN)}>
                <b>{cal.month}</b>
                <span>{cal.goal}</span>
              </div>
              <div className={s.row} data-s={state(PLAN)}>
                {cal.days.map((d) => (
                  <span key={d} className={s.day}>
                    {d}
                  </span>
                ))}
                <span className={s.day} data-s={state(REPORT)}>
                  {cal.enquiries}
                </span>
              </div>
              {cal.weeks.map((week, w) => (
                <div key={w} className={s.week}>
                  {week.map((date, d) => {
                    const entry = cal.entries.find(([, ew, ed]) => ew === w && ed === d);
                    const outside = (w === 0 && d === 0) || (w === 4 && d > 2);
                    return (
                      <div key={d} className={s.cell} data-out={outside || undefined}>
                        <span className={`num ${s.date}`}>{date}</span>
                        {entry && (
                          <span className={s.entry} data-s={state(entry[0])}>
                            <em>{entry[3]}</em>
                            <span>{entry[4]}</span>
                          </span>
                        )}
                      </div>
                    );
                  })}
                  <span className={`num ${s.count}`} data-s={state(REPORT)}>
                    {septemberWeeks[w]}
                  </span>
                  <span className={s.ad} style={{ "--from": ADS_FROM[w], "--to": ADS_TO[w] } as React.CSSProperties} data-s={state(PAID)}>
                    {w === 0 && (
                      <>
                        <b>{cal.ads[0]}</b> <span>{cal.ads[1]}</span>
                      </>
                    )}
                  </span>
                </div>
              ))}
              <div className={s.total} data-s={state(REPORT)}>
                <span>{cal.total}</span>
                <b className="num">{total}</b>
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
