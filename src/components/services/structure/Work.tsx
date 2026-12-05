"use client";

import { CalendarDays, Check, User } from "lucide-react";
import { useRef } from "react";
import { PauseButton } from "@/components/kit/Panel";
import { gsap, moving, useGSAP } from "@/lib/motion";
import { structureAtWork as words } from "../../../../content/services/organisational-structure-consulting";
import { takeTurns } from "../growth/plan";
import { scenes } from "./work";
import s from "./work.module.css";

const { decide, name, role, review } = words;

const Card = ({ h3, text, wide, children }: { h3: string; text: string; wide?: boolean; children: React.ReactNode }) => (
  <li className={s.card} data-wide={wide || undefined} data-card="">
    <div className={s.art} aria-hidden="true">
      {children}
    </div>
    <h3>{h3}</h3>
    <p>{text}</p>
  </li>
);

/** Four scenes from daily work. The markup is the finished state; the scenes play one at a time. */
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
    <section ref={root} className="sec" aria-labelledby="structure-at-work">
      <div className="wrap">
        <div className={s.head}>
          <h2 id="structure-at-work">
            {words.h2[0]} <span>{words.h2[1]}</span>
          </h2>
          <p className="lede">{words.lede}</p>
        </div>

        <ul className={s.cards}>
          <Card {...decide} wide>
            <div className={s.levels}>
              {decide.levels.map(([who, limit], i) => (
                <div key={who} data-a={i === decide.decider ? "decider" : "level"}>
                  <b>{who}</b>
                  <span>{limit}</span>
                </div>
              ))}
              <div className={s.request} data-a="request">
                <b>{decide.request}</b>
                <span className={s.swap}>
                  <span data-a="detail">{decide.detail}</span>
                  <span data-a="done">
                    <Check size={14} strokeWidth={2.5} />
                    {decide.done}
                  </span>
                </span>
              </div>
            </div>
          </Card>

          <Card {...name}>
            <div className={s.raci}>
              <table>
                <thead>
                  <tr>
                    <th />
                    {name.roles.map((r) => (
                      <th key={r}>{r}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {name.rows.map(([task, ...marks], row) => (
                    <tr key={task}>
                      <th>{task}</th>
                      {marks.map((m, col) => (
                        <td key={col}>
                          {row === 0 && col === 0 ? (
                            <span className={s.swap}>
                              <i data-a="clash">A</i>
                              <i>{m}</i>
                            </span>
                          ) : (
                            <i data-a={row === 0 && m === "A" ? "owner" : undefined} data-mark={m === "A" ? "a" : undefined}>
                              {m}
                            </i>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>{name.legend}</p>
            </div>
          </Card>

          <Card {...role}>
            <div className={s.role}>
              <div className={s.who}>
                <i className={s.slot}>
                  <i data-a="person">
                    <User strokeWidth={1.75} />
                  </i>
                </i>
                <div>
                  <b>{role.title}</b>
                  <span>{role.reports}</span>
                </div>
              </div>
              {role.lines.map(([label, value]) => (
                <div key={label} className={s.line}>
                  <span>{label}</span>
                  <span className={s.write}>
                    <i data-a="bar" />
                    <b data-a="value">{value}</b>
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card {...review} wide>
            <div className={s.review}>
              <div className={s.meeting}>
                <CalendarDays strokeWidth={1.5} />
                <b>{review.title}</b>
                <span>{review.when}</span>
              </div>
              {review.rows.map(([who, measure, result, target, state]) => (
                <div key={who} className={s.row} data-a="row">
                  <i className={s.face}>
                    <User strokeWidth={1.5} />
                  </i>
                  <span>
                    <b>{who}</b>
                    {measure}
                  </span>
                  <span className={s.result} data-a="result">
                    <b className="num">{result}</b> {target}
                  </span>
                  <i className={s.state} data-state={state} data-a="state" />
                </div>
              ))}
              <p className={s.action} data-a="action">
                {review.action}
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
