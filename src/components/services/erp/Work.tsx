"use client";

import { Check, CheckCheck, Truck } from "lucide-react";
import { Fragment, useRef } from "react";
import { PauseButton } from "@/components/kit/Panel";
import { gsap, moving, useGSAP } from "@/lib/motion";
import { erpAtWork as words } from "../../../../content/services/custom-erp-development";
import { takeTurns } from "../growth/plan";
import { scenes } from "./work";
import s from "./work.module.css";

const { date, stock, status, match } = words;
/** the first day the order may start: the day after the paper arrives */
const START = date.days.findIndex((d) => d.startsWith("Wed"));
const REELS = 7;
const IN_STOCK = 5;

const Card = ({ h3, text, wide, children }: { h3: string; text: string; wide?: boolean; children: React.ReactNode }) => (
  <li className={s.card} data-wide={wide || undefined} data-card="">
    <div className={s.art} aria-hidden="true">
      {children}
    </div>
    <h3>{h3}</h3>
    <p>{text}</p>
  </li>
);

const Reel = ({ dashed }: { dashed?: boolean }) => (
  <svg viewBox="0 0 32 32" className={s.reel} data-dashed={dashed || undefined}>
    <circle cx="16" cy="16" r="14" />
    <circle cx="16" cy="16" r="4.5" />
  </svg>
);

/** One order, SO-1093, in four scenes across the departments. The markup is the finished state; the scenes play one at a time. */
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
    <section ref={root} className="sec" aria-labelledby="erp-at-work">
      <div className="wrap">
        <div className={s.head}>
          <h2 id="erp-at-work">
            {words.h2[0]} <span>{words.h2[1]}</span>
          </h2>
          <p className="lede">{words.lede}</p>
        </div>

        <ul className={s.cards}>
          {/* 1 sales: the date comes from the paper and the machine's week */}
          <Card {...date} wide>
            <div className={s.quote}>
              <div className={s.form}>
                <div className={s.top}>
                  <b className="num">{date.title}</b>
                  <span>{date.customer}</span>
                </div>
                <dl className={s.rows}>
                  {date.fields.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd className="num">{v}</dd>
                    </div>
                  ))}
                  <div className={s.delivery}>
                    <dt>{date.delivery[0]}</dt>
                    <dd className={s.swap}>
                      <span className={s.blank} data-a="empty">
                        Choose a date
                      </span>
                      <b>
                        {[...date.delivery[1]].map((ch, i) => (
                          <span key={i} data-a="ch">
                            {ch}
                          </span>
                        ))}
                      </b>
                    </dd>
                    <i className={s.wash} data-a="wash" />
                  </div>
                </dl>
              </div>
              <div className={s.plan}>
                <p className={s.paper}>
                  <span>
                    <b>{date.stock[0]}</b> {date.stock[1]}
                  </span>
                  <em>{date.stock[2]}</em>
                </p>
                <p className={s.cap}>{date.machine}</p>
                <div className={s.week} style={{ "--days": date.days.length } as React.CSSProperties}>
                  {date.days.map((d, i) => (
                    <div key={d} className={s.day}>
                      <div className={s.track}>
                        <i style={{ height: `${date.booked[i] * 100}%` }} />
                      </div>
                      <span>{d}</span>
                    </div>
                  ))}
                  <i className={s.paperIn} style={{ "--at": START } as React.CSSProperties} data-a="paper">
                    <span>{date.paperIn}</span>
                  </i>
                  <div className={s.slot} style={{ "--at": START, "--free": 1 - date.booked[START] } as React.CSSProperties} data-a="slot">
                    <span className="num">{date.order}</span>
                    <i className={s.waiting} data-a="waiting" />
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* 2 stores and purchase: reserving the paper shows the shortage and raises the purchase order */}
          <Card {...stock}>
            <div className={s.stock}>
              <div className={s.top}>
                <b>{stock.item}</b>
                <span>{stock.unit}</span>
              </div>
              <p className={s.need}>
                <span>{stock.reserve}</span>
                <span className="num">{stock.need}</span>
              </p>
              <div className={s.reels}>
                {Array.from({ length: REELS }, (_, i) =>
                  i < IN_STOCK ? (
                    <span key={i} data-a="have">
                      <Reel />
                    </span>
                  ) : (
                    <span key={i} className={s.swap} data-a="gap">
                      <span className={s.short} data-a="short">
                        <Reel dashed />
                      </span>
                      <span className={s.ordered} data-a="ordered">
                        <Reel dashed />
                      </span>
                    </span>
                  ),
                )}
              </div>
              <p className={`${s.swap} ${s.note}`}>
                <span className={s.amber} data-a="shortNote">
                  {stock.short}
                </span>
                <span className={s.cyan} data-a="onOrder">
                  {stock.onOrder}
                </span>
              </p>
              <div className={s.po} data-a="po">
                <div>
                  <b className="num">{stock.po[0]}</b>
                  <span>{stock.po[1]}</span>
                </div>
                <div>
                  <span>{stock.raised}</span>
                  <span>{stock.po[2]}</span>
                </div>
              </div>
              <p className={s.after} data-a="after">
                <span>{stock.after[0]}</span>
                <b className="num">{stock.after[1]}</b>
              </p>
            </div>
          </Card>

          {/* 3 production, sales and accounts: one stage, seen by all three */}
          <Card {...status}>
            <div className={s.views}>
              {status.views.map(([role, line], v) => (
                <div key={role} className={s.view} data-a="view">
                  <div className={s.viewTop}>
                    <b>{role}</b>
                    <span className="num">{status.order}</span>
                  </div>
                  <div className={s.bar}>
                    {status.stages.slice(0, -1).map((stage, i) => (
                      <i key={stage} data-done={i < status.from || undefined}>
                        {i === status.from && <b data-a="fill" />}
                      </i>
                    ))}
                  </div>
                  <div className={s.viewFoot}>
                    <span className={s.swap}>
                      <span data-a="was">{status.stages[status.from]}</span>
                      <span className={s.now} data-a="now">
                        {status.stages[status.from + 1]}
                      </span>
                    </span>
                    {v ? (
                      <span className={s.line}>{line}</span>
                    ) : (
                      <span className={`${s.button} ${s.swap}`} data-a="press">
                        <span data-a="was">{status.button[0]}</span>
                        <span data-a="now">{status.button[1]}</span>
                      </span>
                    )}
                  </div>
                  <i className={s.wash} data-a="flash" />
                </div>
              ))}
            </div>
          </Card>

          {/* 4 dispatch and accounts: the invoice comes from the dispatch, matched line by line */}
          <Card {...match} wide>
            <div className={s.match}>
              {match.docs.map(([name, no], d) => (
                <Fragment key={name}>
                  {d > 0 && (
                    <div className={s.ticks}>
                      {match.rows.map(([k], r) => (
                        <Check key={k} strokeWidth={2.5} style={{ "--col": d * 2, "--row": r + 2 } as React.CSSProperties} data-a={`tick${d}`} />
                      ))}
                    </div>
                  )}
                  <div className={s.doc} style={{ "--col": d * 2 + 1 } as React.CSSProperties} data-invoice={d === 2 || undefined}>
                    <div className={s.docTop}>
                      <b>{name}</b>
                      <span className="num">{no}</span>
                    </div>
                    <dl>
                      {match.rows.map(([k, v]) => (
                        <div key={k}>
                          <dt>{k}</dt>
                          {d === 2 ? (
                            <dd className={`${s.swap} num`}>
                              <span className={s.blank} data-a="blank">
                                —
                              </span>
                              <span data-a="value">{v}</span>
                            </dd>
                          ) : (
                            <dd className="num">{v}</dd>
                          )}
                        </div>
                      ))}
                    </dl>
                    {d === 1 && (
                      <span className={`${s.button} ${s.swap}`} data-a="confirm">
                        <span data-a="confirmWas">{match.confirm}</span>
                        <span className={s.sent} data-a="sent">
                          <Truck strokeWidth={1.75} />
                          {match.dispatched}
                        </span>
                      </span>
                    )}
                  </div>
                </Fragment>
              ))}
              <p className={s.posted} data-a="posted">
                <CheckCheck strokeWidth={2} />
                {match.posted}
              </p>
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
