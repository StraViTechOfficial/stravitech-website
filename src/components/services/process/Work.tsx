"use client";

import { Check, ClipboardCheck, FileText, User } from "lucide-react";
import { useRef } from "react";
import { PauseButton } from "@/components/kit/Panel";
import { gsap, moving, useGSAP } from "@/lib/motion";
import { processAtWork as words } from "../../../../content/services/business-process-improvement";
import { takeTurns } from "../growth/plan";
import { scenes } from "./work";
import s from "./work.module.css";

const { pick, pack, handover, week } = words;
const [shortRow, shortFirst] = pick.short;
const most = 30;

const Card = ({ h3, text, wide, children }: { h3: string; text: string; wide?: boolean; children: React.ReactNode }) => (
  <li className={s.card} data-wide={wide || undefined} data-card="">
    <div className={s.art} aria-hidden="true">
      {children}
    </div>
    <h3>{h3}</h3>
    <p>{text}</p>
  </li>
);

/** One order, SO-4127, in four scenes. The markup is the finished state; the scenes play one at a time. */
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
    <section ref={root} className="sec" aria-labelledby="process-at-work">
      <div className="wrap">
        <div className={s.head}>
          <h2 id="process-at-work">
            {words.h2[0]} <span>{words.h2[1]}</span>
          </h2>
          <p className="lede">{words.lede}</p>
        </div>

        <ul className={s.cards}>
          <Card {...pick} wide>
            <div className={s.pick}>
              <div className={s.sheetTop}>
                <b>{pick.title}</b>
                <span className="num">{pick.id}</span>
              </div>
              <div className={s.table}>
                {pick.head.map((h) => (
                  <span key={h} className={s.th}>
                    {h}
                  </span>
                ))}
                <span className={s.th} />
                {pick.rows.map(([item, ordered, picked], i) => (
                  <div key={item} className={s.row} data-a="row">
                    <span>{item}</span>
                    <span className="num">{ordered}</span>
                    {i === shortRow ? (
                      <span className={`${s.swap} num`}>
                        <span data-a="first" className={s.short}>
                          {shortFirst}
                          <em>{pick.found}</em>
                        </span>
                        <span data-a="right">{picked}</span>
                      </span>
                    ) : (
                      <span className="num">{picked}</span>
                    )}
                    <span>
                      <i className={s.box}>
                        <i data-a="tick">
                          <Check strokeWidth={2.5} />
                        </i>
                      </i>
                    </span>
                  </div>
                ))}
              </div>
              <p className={s.checked} data-a="checked">
                <ClipboardCheck strokeWidth={1.75} />
                {pick.done}
              </p>
            </div>
          </Card>

          <Card {...pack}>
            <div className={s.pack}>
              <p className={s.sop}>
                <FileText strokeWidth={1.5} />
                {pack.sop}
              </p>
              {pack.people.map(([role, since, id, time], i) => (
                <div key={role} className={s.packer} data-a="packer">
                  <i className={s.face}>
                    <User strokeWidth={1.5} />
                  </i>
                  <span className={s.who}>
                    <b>{role}</b>
                    <span>
                      {since} · <span className="num">{id}</span>
                    </span>
                  </span>
                  <span className={s.time}>
                    <span className="num" data-a="time">
                      {time}
                    </span>
                  </span>
                  <span className={s.steps}>
                    {Array.from({ length: 6 }, (_, k) => (
                      <i key={k} data-a={`seg${i}`} />
                    ))}
                  </span>
                </div>
              ))}
              <p className={s.packed} data-a="packed">
                <Check strokeWidth={2.5} />
                {pack.done}, {pack.people[0][2]} and {pack.people[1][2]}
              </p>
            </div>
          </Card>

          <Card {...handover}>
            <div className={s.slip}>
              <div className={s.sheetTop}>
                <b>{handover.title}</b>
                <span className="num">{handover.id}</span>
              </div>
              <ul>
                {handover.fields.map(([k, v]) => (
                  <li key={k} data-a="field">
                    <i className={s.box}>
                      <i data-a="ok">
                        <Check strokeWidth={2.5} />
                      </i>
                    </i>
                    <span>{k}</span>
                    <b>{v}</b>
                  </li>
                ))}
              </ul>
              <span className={s.swap}>
                <span data-a="button" className={s.button}>
                  {handover.button}
                </span>
                <span data-a="sent" className={s.sent}>
                  <Check strokeWidth={2.5} />
                  {handover.done}
                </span>
              </span>
            </div>
          </Card>

          <Card {...week} wide>
            <div className={s.week}>
              <div className={s.chart}>
                <div className={s.sheetTop}>
                  <b>{week.title}</b>
                  <span>{week.unit}</span>
                </div>
                <div className={s.plot}>
                  <span className={s.target} style={{ bottom: `${(24 / most) * 100}%` }}>
                    <em>{week.target}</em>
                  </span>
                  {week.weeks.map(([name, hours], i) => (
                    <span key={name} className={s.col} data-last={i === week.weeks.length - 1 || undefined}>
                      <b className="num">{hours} h</b>
                      <i data-a="bar" style={{ height: `${(hours / most) * 100}%` }} />
                      <span>{name}</span>
                    </span>
                  ))}
                </div>
              </div>
              <dl className={s.measures}>
                {week.measures.map(([k, v]) => (
                  <div key={k} data-a="measure">
                    <dt>{k}</dt>
                    <dd className="num">{v}</dd>
                  </div>
                ))}
              </dl>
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
