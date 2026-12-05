"use client";

import { Bell, Check, FileText, History, Search, User, Wallet, X } from "lucide-react";
import { useRef } from "react";
import { PauseButton } from "@/components/kit/Panel";
import { gsap, moving, useGSAP } from "@/lib/motion";
import { approvalAtWork as words } from "../../../../content/services/approval-workflow-system";
import { takeTurns } from "../growth/plan";
import { scenes } from "./work";
import s from "./work.module.css";

const { track, facts, cover, history } = words;
const attachedIcons = [FileText, Wallet, History];

const Card = ({ h3, text, wide, children }: { h3: string; text: string; wide?: boolean; children: React.ReactNode }) => (
  <li className={s.card} data-wide={wide || undefined} data-card="">
    <div className={s.art} aria-hidden="true">
      {children}
    </div>
    <h3>{h3}</h3>
    <p>{text}</p>
  </li>
);

/** One purchase request in four scenes. The markup is the finished state; the scenes play one at a time. */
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
    <section ref={root} className="sec" aria-labelledby="approval-at-work">
      <div className="wrap">
        <div className={s.head}>
          <h2 id="approval-at-work">
            {words.h2[0]} <span>{words.h2[1]}</span>
          </h2>
          <p className="lede">{words.lede}</p>
        </div>

        <ul className={s.cards}>
          <Card {...track} wide>
            <div className={s.track}>
              <div className={s.request}>
                <b>{track.id}</b>
                <span>{track.what}</span>
              </div>
              <ol>
                {track.steps.map(([who, state, time], i) => (
                  <li key={who} data-a="step">
                    <i className={s.dot}>
                      <i data-a="tick">
                        <Check strokeWidth={2.5} />
                      </i>
                    </i>
                    {i > 0 && (
                      <i className={s.bar}>
                        <i data-a="fill" />
                      </i>
                    )}
                    <b>{who}</b>
                    <span className={s.swap}>
                      <span data-a="since">With them since {track.steps[i - 1]?.[2] ?? time}</span>
                      <span data-a="state">
                        {state}, {time}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </Card>

          <Card {...facts}>
            <div className={s.facts}>
              {facts.attached.map(([name, line], i) => {
                const Icon = attachedIcons[i];
                return (
                  <div key={name} data-a="fact">
                    <Icon strokeWidth={1.5} />
                    <span>
                      <b>{name}</b>
                      {line}
                    </span>
                  </div>
                );
              })}
              <div className={s.buttons}>
                <span className={s.swap}>
                  <span data-a="choose">
                    <i>
                      <X strokeWidth={2} />
                      {facts.decline}
                    </i>
                    <i data-a="approve">
                      <Check strokeWidth={2} />
                      {facts.approve}
                    </i>
                  </span>
                  <span data-a="done" className={s.done}>
                    <Check strokeWidth={2.5} />
                    {facts.done}
                  </span>
                </span>
              </div>
            </div>
          </Card>

          <Card {...cover}>
            <div className={s.cover}>
              <div className={s.person}>
                <i className={s.face}>
                  <User strokeWidth={1.5} />
                </i>
                <span>
                  <b>{cover.away}</b>
                  {cover.leave}
                </span>
              </div>
              <p className={s.wait} data-a="wait">
                <Bell strokeWidth={1.75} />
                {cover.wait}
              </p>
              <div className={s.person} data-a="standin">
                <i className={s.face} data-on="">
                  <User strokeWidth={1.5} />
                </i>
                <span>
                  <b>{cover.standIn}</b>
                  {cover.covering}
                </span>
              </div>
              <i className={s.slip} data-a="slip">
                {track.id}
              </i>
            </div>
          </Card>

          <Card {...history} wide>
            <div className={s.history}>
              <div className={s.search}>
                <Search strokeWidth={1.75} />
                <span className={s.typed}>
                  <span data-a="typed">{history.search}</span>
                  <i data-a="caret" />
                </span>
              </div>
              {history.rows.map(([id, what, who, when, why], i) => (
                <div key={id} className={s.entry} data-a="entry" data-open={i === 0 || undefined}>
                  <b className="num">{id}</b>
                  <span>{what}</span>
                  <span>{when}</span>
                  {i === 0 && (
                    <p data-a="reason">
                      {who} · {why}
                    </p>
                  )}
                </div>
              ))}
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
