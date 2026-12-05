"use client";

import { Check, Send } from "lucide-react";
import { Fragment, useRef } from "react";
import { PauseButton } from "@/components/kit/Panel";
import { gsap, moving, useGSAP } from "@/lib/motion";
import { billingAtWork as words } from "../../../../content/services/billing-invoicing-software";
import { takeTurns } from "../growth/plan";
import { scenes } from "./work";
import s from "./work.module.css";

const { delivery, rate, remind, settle } = words;
/** the row of the bill being sent */
const SENT = delivery.rows.findIndex(([lr]) => lr === delivery.slip[1]);

const Card = ({ h3, text, wide, children }: { h3: string; text: string; wide?: boolean; children: React.ReactNode }) => (
  <li className={s.card} data-wide={wide || undefined} data-card="">
    <div className={s.art} aria-hidden="true">
      {children}
    </div>
    <h3>{h3}</h3>
    <p>{text}</p>
  </li>
);

/** One trip, LR-5031, in four scenes from delivery to payment. The markup is the finished state; the scenes play one at a time. */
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
    <section ref={root} className="sec" aria-labelledby="billing-at-work">
      <div className="wrap">
        <div className={s.head}>
          <h2 id="billing-at-work">
            {words.h2[0]} <span>{words.h2[1]}</span>
          </h2>
          <p className="lede">{words.lede}</p>
        </div>

        <ul className={s.cards}>
          {/* 1 the signed delivery receipt comes back, and the bill goes out with it */}
          <Card {...delivery} wide>
            <div className={s.deliver}>
              <div className={s.slip} data-a="slip">
                <div className={s.slipTop}>
                  <b>{delivery.slip[0]}</b>
                  <span className="num">{delivery.slip[1]}</span>
                </div>
                <dl>
                  {delivery.fields.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd className="num">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className={s.sign}>
                  <svg viewBox="0 0 90 26">
                    <path d="M3 18c6-10 10-14 12-8s-3 11 2 9 8-14 12-12-2 12 3 11 7-9 10-8 0 7 4 6 9-5 13-6 8 1 12 0" />
                  </svg>
                </p>
                <span className={s.stamp} data-a="stamp">
                  {delivery.stamp[0]}
                  <small>{delivery.stamp[1]}</small>
                </span>
              </div>
              <div className={s.list}>
                <p className={s.cap}>{delivery.list}</p>
                {delivery.rows.map(([lr, who, state], r) => (
                  <div key={lr} className={s.billRow} data-on={r === SENT || undefined}>
                    <span className="num">{lr}</span>
                    <span>{who}</span>
                    {r === SENT ? (
                      <span className={s.swap}>
                        <span className={s.amber} data-a="waiting">
                          {delivery.waiting}
                        </span>
                        <span className={s.sent} data-a="sent">
                          <Send strokeWidth={1.75} />
                          {state}
                        </span>
                      </span>
                    ) : (
                      <span className={r > SENT ? s.quiet : undefined}>{state}</span>
                    )}
                    {r === SENT && <i className={s.wash} data-a="wash" />}
                  </div>
                ))}
                <p className={s.attach} data-a="attach">
                  <b className="num">{delivery.invoice}</b> + {delivery.slip[0].toLowerCase()} {delivery.slip[1]}
                </p>
              </div>
            </div>
          </Card>

          {/* 2 the rate card gives the freight, and the contract's rules add the charges */}
          <Card {...rate}>
            <div className={s.rate}>
              <p className={s.cap}>{rate.title}</p>
              <table className={s.card2}>
                <thead>
                  <tr>
                    <th />
                    {rate.trucks.map((t, c) => (
                      <th key={t} scope="col" data-a={c === rate.pick[1] ? "colKey" : undefined}>
                        {t}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rate.slabs.map(([slab, ...prices], r) => (
                    <tr key={slab}>
                      <th scope="row" data-a={r === rate.pick[0] ? "rowKey" : undefined}>
                        {slab}
                      </th>
                      {prices.map((p, c) =>
                        r === rate.pick[0] && c === rate.pick[1] ? (
                          <td key={c} className="num">
                            <span className={s.swap}>
                              <span data-a="plain">{p}</span>
                              <span className={s.pick} data-a="pick">
                                {p}
                              </span>
                            </span>
                          </td>
                        ) : (
                          <td key={c} className="num">
                            {p}
                          </td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
              <dl className={s.lines}>
                {rate.lines.map(([k, v]) => (
                  <div key={k} data-a="line">
                    <dt>{k}</dt>
                    <dd className="num">{v}</dd>
                  </div>
                ))}
                <div className={s.total} data-a="total">
                  <dt>{rate.total[0]}</dt>
                  <dd className="num">{rate.total[1]}</dd>
                </div>
              </dl>
            </div>
          </Card>

          {/* 3 a reminder three days before the due date, and the payment before it */}
          <Card {...remind}>
            <div className={s.remind}>
              <div className={s.strip}>
                {remind.days.map(([day, what], d) => (
                  <Fragment key={day}>
                    {d === 1 && (
                      <div className={s.gap} data-a="cell">
                        <span>{remind.gap}</span>
                      </div>
                    )}
                    <div className={s.day} data-k={["sent", "remind", "", "paid", "due"][d] || undefined} data-a="cell">
                      <span className="num">{day}</span>
                      {d === 3 ? (
                        <b className={s.swap}>
                          <span data-a="unpaid" />
                          <span data-a="paid">
                            <Check strokeWidth={2.5} />
                            {what}
                          </span>
                        </b>
                      ) : (
                        <b>
                          {d === 1 && <Send strokeWidth={1.75} />}
                          {what}
                        </b>
                      )}
                    </div>
                  </Fragment>
                ))}
              </div>
              <div className={s.message} data-a="message">
                <Send strokeWidth={1.75} />
                <div>
                  <b className="num">{remind.message[0]}</b>
                  <span>{remind.message[1]}</span>
                </div>
              </div>
            </div>
          </Card>

          {/* 4 one receipt settles three bills in full and a fourth in part */}
          <Card {...settle} wide>
            <div className={s.settle}>
              <div className={s.bank} data-a="bank">
                <span>{settle.bank[0]}</span>
                <span className="num">{settle.bank[1]}</span>
                <b className="num">{settle.bank[2]}</b>
              </div>
              <table className={s.ledger}>
                <thead>
                  <tr>
                    {settle.head.map((h) => (
                      <th key={h} scope="col">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {settle.rows.map(([inv, due, amount, open], r) => (
                    <tr key={inv} data-s={r < settle.settled ? "done" : r === settle.settled ? "part" : undefined}>
                      <td className="num">{inv}</td>
                      <td className="num">{due}</td>
                      <td className="num">{amount}</td>
                      <td className="num">
                        {r <= settle.settled ? (
                          <span className={s.swap}>
                            <span data-a="was">{amount}</span>
                            <span className={r < settle.settled ? s.cyan : s.amber} data-a="now">
                              {r < settle.settled ? <Check strokeWidth={2.5} /> : `${settle.part}, ${open}`}
                            </span>
                          </span>
                        ) : (
                          open
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <th scope="row" colSpan={3}>
                      {settle.balance[0]}
                    </th>
                    <td className="num">
                      <span className={s.swap}>
                        <span data-a="was">{settle.balance[1]}</span>
                        <b data-a="now">{settle.balance[2]}</b>
                      </span>
                    </td>
                  </tr>
                </tfoot>
              </table>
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
