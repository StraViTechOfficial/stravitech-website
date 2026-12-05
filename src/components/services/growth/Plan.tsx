"use client";

import { Building2, Check, Flag, MapPin, Package, Ship, User } from "lucide-react";
import { useRef } from "react";
import { PauseButton } from "@/components/kit/Panel";
import { gsap, moving, useGSAP } from "@/lib/motion";
import { planInUse as words } from "../../../../content/services/growth-strategy-consulting";
import { scenes, takeTurns } from "./plan";
import s from "./plan.module.css";

const { choose, own, work, review } = words;
const icons = [MapPin, Package, Building2, Ship];

const Card = ({ h3, text, wide, children }: { h3: string; text: string; wide?: boolean; children: React.ReactNode }) => (
  <li className={s.card} data-wide={wide || undefined} data-card="">
    <div className={s.art} aria-hidden="true">
      {children}
    </div>
    <h3>{h3}</h3>
    <p>{text}</p>
  </li>
);

/** One goal in four small scenes. The markup is the finished state; the scenes play one at a time. */
export function Plan() {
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
    <section ref={root} className="sec" aria-labelledby="plan-in-use">
      <div className="wrap">
        <div className={s.head}>
          <h2 id="plan-in-use">
            {words.h2[0]} <span>{words.h2[1]}</span>
          </h2>
          <p className="lede">{words.lede}</p>
        </div>

        <ul className={s.cards}>
          <Card {...choose} wide>
            <div className={s.options}>
              {choose.options.map((name, i) => {
                const Icon = icons[i];
                return (
                  <div key={name} data-a={i === choose.chosen ? "chosen" : "other"}>
                    <Icon strokeWidth={1.5} />
                    <span>{name}</span>
                  </div>
                );
              })}
              <div className={s.frame} data-a="frame">
                <i data-a="lock">
                  <Check size={14} strokeWidth={2.5} />
                </i>
              </div>
            </div>
          </Card>

          <Card {...own}>
            <div className={s.own}>
              <div className={s.goal}>
                <i className={s.slot} />
                <b>{own.goal}</b>
                <span className={s.swap}>
                  <span data-a="open">{own.open}</span>
                  <span data-a="owner">{own.owner}</span>
                </span>
              </div>
              <div className={s.team}>
                {own.team.map((name) => (
                  <span key={name}>
                    <i className={s.slot}>{name !== "Sales" && <User strokeWidth={1.5} />}</i>
                    {name}
                  </span>
                ))}
              </div>
              <i className={s.person} data-a="person">
                <User strokeWidth={1.5} />
              </i>
            </div>
          </Card>

          <Card {...work}>
            <div className={s.list}>
              <b>{work.list}</b>
              {work.tasks.map((task) => (
                <div key={task}>
                  <i>
                    <i data-a="tick">
                      <Check size={14} strokeWidth={2.5} />
                    </i>
                  </i>
                  <span data-a="task">{task}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card {...review} wide>
            <div className={s.review}>
              <p className={s.swap}>
                {review.says.map((say) => (
                  <span key={say} data-a="say">
                    {say}
                  </span>
                ))}
              </p>
              <div className={s.weeks}>
                {Array.from({ length: review.weeks }, (_, i) => (
                  <div key={i}>
                    <i>
                      <i data-a="week" data-goal={i + 1 === review.weeks || undefined}>
                        {i + 1 === review.weeks ? <Flag strokeWidth={2} /> : <Check strokeWidth={2} />}
                      </i>
                      {i + 1 === review.late && <i className={s.late} data-a="late" />}
                    </i>
                    <span>
                      <span>Week </span>
                      {i + 1}
                    </span>
                  </div>
                ))}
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
