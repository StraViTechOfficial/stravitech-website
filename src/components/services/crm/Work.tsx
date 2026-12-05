"use client";

import { Bell, CalendarDays, Check, ChevronDown, FileText, Globe, Mail, MessageCircle, Phone, Ruler } from "lucide-react";
import { useRef } from "react";
import { PauseButton } from "@/components/kit/Panel";
import { gsap, moving, useGSAP } from "@/lib/motion";
import { crmAtWork as words } from "../../../../content/services/custom-crm-development";
import { takeTurns } from "../growth/plan";
import { scenes } from "./work";
import s from "./work.module.css";

const { record, reminder, forecast, handover } = words;
const channel = { whatsapp: MessageCircle, email: Mail, visit: Ruler, call: Phone, web: Globe } as const;

const Card = ({ h3, text, wide, children }: { h3: string; text: string; wide?: boolean; children: React.ReactNode }) => (
  <li className={s.card} data-wide={wide || undefined} data-card="">
    <div className={s.art} aria-hidden="true">
      {children}
    </div>
    <h3>{h3}</h3>
    <p>{text}</p>
  </li>
);

/** One enquiry, ENQ-1042, in four scenes. The markup is the finished state; the scenes play one at a time. */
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
    <section ref={root} className="sec" aria-labelledby="crm-at-work">
      <div className="wrap">
        <div className={s.head}>
          <h2 id="crm-at-work">
            {words.h2[0]} <span>{words.h2[1]}</span>
          </h2>
          <p className="lede">{words.lede}</p>
        </div>

        <ul className={s.cards}>
          <Card {...record} wide>
            <div className={s.record}>
              <div className={s.contact}>
                <div className={s.top}>
                  <b className="num">{record.id}</b>
                </div>
                <p className={s.customer}>{record.customer}</p>
                <dl>
                  {record.facts.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className={s.history}>
                <div className={s.top}>
                  <b>History</b>
                  <span>
                    <span className={s.swap}>
                      {record.entries.map((_, i) => (
                        <span key={i} className="num" data-a="count">
                          {i + 1}
                        </span>
                      ))}
                    </span>{" "}
                    {record.count}
                  </span>
                </div>
                <ol>
                  {record.entries.map(([kind, text, when]) => {
                    const Icon = channel[kind];
                    return (
                      <li key={text} data-a="entry">
                        <Icon strokeWidth={1.75} />
                        <span className={s.what}>{text}</span>
                        <span className={s.when}>{when}</span>
                        <i className={s.wash} data-a="wash" />
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </Card>

          <Card {...reminder}>
            <div className={s.today}>
              <div className={s.top}>
                <b>{reminder.day}</b>
                <Bell strokeWidth={1.75} />
              </div>
              <ul>
                {reminder.items.map(([id, task], i) => (
                  <li key={id}>
                    <span className={s.box} data-a={i ? undefined : "box"} data-on={i ? undefined : ""}>
                      {i === 0 && <Check strokeWidth={3} data-a="tick" />}
                    </span>
                    <span className={s.task} data-a={i ? undefined : "done"}>
                      <b className="num">{id}</b>
                      <span>{task}</span>
                      {i === 0 && <i className={s.strike} data-a="strike" />}
                    </span>
                    {i === 0 && (
                      <span className={s.next} data-a="next">
                        <CalendarDays strokeWidth={1.75} />
                        <span>
                          {reminder.next}: <b>{reminder.date}</b>
                        </span>
                        <i className={s.wash} data-a="wash" />
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </Card>

          <Card {...forecast}>
            <div className={s.forecast}>
              <div className={s.quote} data-a="send">
                <FileText strokeWidth={1.5} />
                <span className={s.quoteName}>
                  <b className="num">{forecast.quote[0]}</b>
                  <span className="num">{forecast.quote[2]}</span>
                </span>
                <span className={s.swap}>
                  <span className={s.pill} data-a="was">
                    Draft
                  </span>
                  <span className={`${s.pill} ${s.on}`} data-a="now">
                    <Check strokeWidth={2.5} />
                    {forecast.quote[1]}
                  </span>
                </span>
              </div>
              <div className={s.open}>
                <div className={s.top}>
                  <b>{forecast.title}</b>
                  <span className={`${s.swap} num`}>
                    <span data-a="old">{forecast.count[0]}</span>
                    <span data-a="new">{forecast.count[1]}</span>
                  </span>
                </div>
                <p className={`${s.value} ${s.swap} num`}>
                  <span data-a="old">{forecast.value[0]}</span>
                  <span data-a="new">{forecast.value[1]}</span>
                </p>
                <div className={s.bar}>
                  {forecast.others.map((v, i) => (
                    <i key={i} style={{ flexGrow: v }} />
                  ))}
                  <i className={s.seg} style={{ flexGrow: 18 }} data-a="seg" />
                </div>
                <p className={s.month}>{forecast.month}</p>
              </div>
            </div>
          </Card>

          <Card {...handover} wide>
            <div className={s.handover}>
              <div className={s.owner}>
                <span className={s.label}>{handover.owner[0]}</span>
                <div className={s.select} data-a="owner">
                  <b className={s.swap}>
                    <span data-a="from">{handover.owner[1]}</span>
                    <span data-a="to">{handover.owner[2]}</span>
                  </b>
                  <ChevronDown strokeWidth={1.75} />
                </div>
                <ul className={s.moves}>
                  {handover.moves.map(([k, v]) => (
                    <li key={k} data-a="move">
                      <span>{k}</span>
                      <b>{v}</b>
                      <Check strokeWidth={2.5} data-a="check" />
                    </li>
                  ))}
                </ul>
              </div>
              <div className={s.chat} data-a="msg">
                <p className={s.bubble}>{handover.message}</p>
                <p className={s.sent}>
                  <Check strokeWidth={2.5} />
                  {handover.sent}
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
