"use client";

import { CheckCheck, FileText, Mail, PauseCircle } from "lucide-react";
import { useRef } from "react";
import { PauseButton } from "@/components/kit/Panel";
import { gsap, moving, useGSAP } from "@/lib/motion";
import { automationAtWork as words } from "../../../../content/services/business-process-automation";
import { takeTurns } from "../growth/plan";
import { scenes } from "./work";
import s from "./work.module.css";

const { read, send, held, report } = words;

const Card = ({ h3, text, wide, children }: { h3: string; text: string; wide?: boolean; children: React.ReactNode }) => (
  <li className={s.card} data-wide={wide || undefined} data-card="">
    <div className={s.art} aria-hidden="true">
      {children}
    </div>
    <h3>{h3}</h3>
    <p>{text}</p>
  </li>
);

/** One policy, POL-24871, in four scenes. The markup is the finished state; the scenes play one at a time. */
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
    <section ref={root} className="sec" aria-labelledby="automation-at-work">
      <div className="wrap">
        <div className={s.head}>
          <h2 id="automation-at-work">
            {words.h2[0]} <span>{words.h2[1]}</span>
          </h2>
          <p className="lede">{words.lede}</p>
        </div>

        <ul className={s.cards}>
          {/* 1 each detail of the insurer's PDF is picked out and placed in the record; one click confirms it */}
          <Card {...read} wide>
            <div className={s.read}>
              <div className={s.paper}>
                <div className={s.paperTop}>
                  <b>{read.doc}</b>
                  <span>{read.insurer}</span>
                </div>
                <dl>
                  {read.lines.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd className="num">{v}</dd>
                      <i className={s.mark} data-a="mark" />
                    </div>
                  ))}
                </dl>
              </div>
              <div className={s.form}>
                <div className={s.top}>
                  <b>{read.record}</b>
                  <span className={s.swap}>
                    <span data-a="unsaved">POL-…</span>
                    <span className="num" data-a="pol">
                      POL-24871
                    </span>
                  </span>
                </div>
                <dl className={s.rows}>
                  {read.fields.map((k, i) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd className={`${s.swap} num`}>
                        <span className={s.blank} data-a="blank">
                          —
                        </span>
                        <span data-a="value">{read.values[i]}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className={s.confirm}>
                  <span className={s.button} data-a="confirm">
                    {read.confirm}
                  </span>
                  <span className={s.saved} data-a="saved">
                    <CheckCheck strokeWidth={2} />
                    {read.saved}
                  </span>
                </div>
              </div>
            </div>
          </Card>

          {/* 2 the confirmed policy goes to the client with its cover note, and is read */}
          <Card {...send}>
            <div className={s.send}>
              <p className={s.status}>
                <span>{send.status[0]}</span>
                <b className="num">{send.status[1]}</b>
              </p>
              <div className={s.thread}>
                <span className={s.to}>{send.to}</span>
                <div className={s.bubble} data-a="bubble">
                  <p>{send.message}</p>
                  <div className={s.files}>
                    {send.files.map((file) => (
                      <span key={file} className={s.file} data-a="file">
                        <FileText strokeWidth={1.75} />
                        {file}
                      </span>
                    ))}
                  </div>
                </div>
                <p className={`${s.swap} ${s.delivery}`}>
                  <span data-a="sent">{send.sent}</span>
                  <span className={s.readAt} data-a="readAt">
                    <CheckCheck strokeWidth={2} />
                    {send.read}
                  </span>
                </p>
              </div>
            </div>
          </Card>

          {/* 3 a premium above the quote is held with its reason; the account manager approves it */}
          <Card {...held}>
            <div className={s.held}>
              <div className={s.top}>
                <b>{held.title}</b>
                <span>{held.count}</span>
              </div>
              <div className={s.item} data-a="item">
                <div className={s.itemTop}>
                  <PauseCircle strokeWidth={1.75} className={s.amber} />
                  <b className="num">{held.policy[0]}</b>
                  <span>{held.policy[1]}</span>
                </div>
                <dl className={s.compare}>
                  {held.rows.map(([k, v], i) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd className="num" data-over={i === 1 || undefined}>
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className={s.reason} data-a="reason">
                  {held.reason}
                </p>
                <p className={s.note} data-a="note">
                  {held.note}
                </p>
                <span className={`${s.button} ${s.swap}`} data-a="decide">
                  <span data-a="decideWas">{held.decide}</span>
                  <span className={s.cyan} data-a="decided">
                    {held.done}
                  </span>
                </span>
              </div>
            </div>
          </Card>

          {/* 4 the clock reaches 8:00 on Monday; the report arrives and its figures fill in */}
          <Card {...report} wide>
            <div className={s.report}>
              <div className={s.clock}>
                <svg viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="54" className={s.face} />
                  {Array.from({ length: 60 }, (_, i) => (
                    <line key={i} x1="60" y1={i % 5 ? 10 : 8} x2="60" y2={i % 5 ? 13 : 16} transform={`rotate(${i * 6} 60 60)`} data-hour={i % 5 ? undefined : ""} />
                  ))}
                  <line x1="60" y1="60" x2="60" y2="32" className={s.hour} transform="rotate(240 60 60)" />
                  <line x1="60" y1="64" x2="60" y2="18" className={s.minute} transform="rotate(0 60 60)" data-a="minute" />
                  <circle cx="60" cy="60" r="3" className={s.pin} />
                </svg>
                <span className={s.time}>
                  <span className={s.swap}>
                    <span className="num" data-a="early">
                      {report.clock[0]}
                    </span>
                    <b className="num" data-a="eight">
                      {report.clock[1]}
                    </b>
                  </span>
                  {report.day}
                </span>
              </div>
              <div className={s.inbox}>
                <div className={s.mail} data-a="mail">
                  <Mail strokeWidth={1.75} />
                  <span>
                    <b>{report.from}</b>
                    {report.subject}
                  </span>
                  <span className="num">{report.clock[1]}</span>
                </div>
                <div className={s.sheet} data-a="sheet">
                  <b>{report.title}</b>
                  <dl>
                    {report.figures.map(([k, v]) => (
                      <div key={k} data-a="figure">
                        <dt>{k}</dt>
                        <dd className="num">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p>{report.held}</p>
                </div>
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
