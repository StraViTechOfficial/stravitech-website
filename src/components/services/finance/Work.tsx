"use client";

import { Bell, ChevronDown, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { PauseButton } from "@/components/kit/Panel";
import { gsap, moving, useGSAP } from "@/lib/motion";
import { financeAtWork as words } from "../../../../content/services/financial-system";
import { takeTurns } from "../growth/plan";
import { scenes } from "./work";
import s from "./work.module.css";

const { margin, budget, drill, morning } = words;
/** the canteen the section follows */
const OURS = margin.rows.length - 1;
/** the largest share of the five lines bought, so the bars share one scale */
const MOST = Math.max(...drill.rows.map(([, v]) => Number(v)));

const Card = ({ h3, text, wide, children }: { h3: string; text: string; wide?: boolean; children: React.ReactNode }) => (
  <li className={s.card} data-wide={wide || undefined} data-card="">
    <div className={s.art} aria-hidden="true">
      {children}
    </div>
    <h3>{h3}</h3>
    <p>{text}</p>
  </li>
);

/** November for one canteen, in four scenes: its margin, its budget, its bills and the morning figures. The markup is the finished state; the scenes play one at a time. */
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
    <section ref={root} className="sec" aria-labelledby="finance-at-work">
      <div className="wrap">
        <div className={s.head}>
          <h2 id="finance-at-work">
            {words.h2[0]} <span>{words.h2[1]}</span>
          </h2>
          <p className="lede">{words.lede}</p>
        </div>

        <ul className={s.cards}>
          {/* 1 each canteen's revenue splits into food, staff, other and what is left */}
          <Card {...margin} wide>
            <div className={s.margins}>
              <div className={s.top}>
                <b>{margin.title}</b>
                <span className={s.key}>
                  {margin.legend.map((k, i) => (
                    <span key={k} data-part={i}>
                      <i />
                      {k}
                    </span>
                  ))}
                </span>
              </div>
              <div className={s.mhead}>
                {margin.head.map((h) => (
                  <span key={h}>{h}</span>
                ))}
              </div>
              {margin.rows.map(([name, revenue, parts], r) => (
                <div key={name} className={s.mrow} data-ours={r === OURS || undefined}>
                  <span className={s.name}>{name}</span>
                  <span className="num">{revenue}</span>
                  <span className={s.stack}>
                    {parts.map((p, i) => (
                      <i key={i} data-part={i} style={{ width: `${p}%` }} data-a={`part${i}`} />
                    ))}
                  </span>
                  <b className="num" data-a="pct">
                    {parts[3]}%
                  </b>
                </div>
              ))}
              <div className={s.mfoot}>
                <span>{margin.more}</span>
                <span className={s.amber} data-a="note">
                  {margin.note}
                </span>
              </div>
            </div>
          </Card>

          {/* 2 the food bill reaches 90% of its budget and the manager is told */}
          <Card {...budget}>
            <div className={s.budget}>
              <p className={s.cap}>{budget.title}</p>
              <div className={s.meter}>
                <i className={s.fill} style={{ width: `${budget.share * 100}%` }} data-a="fill" />
                <i className={s.limit} style={{ left: `${budget.share * 100}%` }} />
              </div>
              <div className={s.figures}>
                <span>
                  {budget.spent[0]}
                  <b className="num">{budget.spent[1]}</b>
                </span>
                <span>
                  {budget.limit[0]}
                  <b className="num">{budget.limit[1]}</b>
                </span>
              </div>
              <div className={s.alert} data-a="alert">
                <Bell strokeWidth={1.75} />
                <div>
                  <b>{budget.alert[0]}</b>
                  <span>{budget.alert[1]}</span>
                </div>
              </div>
            </div>
          </Card>

          {/* 3 the month's food total opens into what was bought, and dairy into its bills */}
          <Card {...drill}>
            <div className={s.drill}>
              <div className={s.total}>
                <span>{drill.total[0]}</span>
                <b className="num">{drill.total[1]}</b>
              </div>
              <div data-a="rows">
                {drill.rows.map(([name, value], r) => (
                  <div key={name} className={s.drow} data-open={r === drill.open || undefined}>
                    {r === drill.open ? <ChevronDown strokeWidth={2} /> : <ChevronRight strokeWidth={2} />}
                    <span>{name}</span>
                    <i style={{ width: `${(Number(value) / MOST) * 100}%` }} />
                    <span className="num">₹{value} lakh</span>
                    {r === drill.open && (
                      <div className={s.bills} data-a="bills">
                        {drill.bills.map(([no, date, amount]) => (
                          <p key={no}>
                            <span className="num">{no}</span>
                            <span className="num">{date}</span>
                            <span className="num">{amount}</span>
                          </p>
                        ))}
                        <p className={s.more}>{drill.more}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* 4 the morning message: three figures, the last one under the floor */}
          <Card {...morning} wide>
            <div className={s.morning} data-a="message">
              <div className={s.top}>
                <b>{morning.head[0]}</b>
                <span className="num">{morning.head[1]}</span>
              </div>
              <div className={s.three}>
                {morning.figures.map(([name, value, line], i) => (
                  <div key={name} data-low={i === 2 || undefined} data-a="figure">
                    <span>{name}</span>
                    <b className="num">{value}</b>
                    <small>{line}</small>
                  </div>
                ))}
              </div>
              <span className={s.button} data-a="open">
                {morning.open}
              </span>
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
