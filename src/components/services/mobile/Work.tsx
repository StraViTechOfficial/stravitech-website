"use client";

import { AirVent, Camera, Check, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { PauseButton } from "@/components/kit/Panel";
import { gsap, moving, useGSAP } from "@/lib/motion";
import { appAtWork as words } from "../../../../content/services/mobile-app-development";
import { takeTurns } from "../growth/plan";
import { scenes } from "./work";
import s from "./work.module.css";

const { raise, assign, track, report } = words;
const unit = raise.units[raise.pick];

const Card = ({ h3, text, wide, children }: { h3: string; text: string; wide?: boolean; children: React.ReactNode }) => (
  <li className={s.card} data-wide={wide || undefined} data-card="">
    <div className={s.art} aria-hidden="true">
      {children}
    </div>
    <h3>{h3}</h3>
    <p>{text}</p>
  </li>
);

/** A split air conditioner's indoor unit, as a photo taken on site: before, with water dripping; after, with cool air */
const Unit = ({ after }: { after?: boolean }) => (
  <svg viewBox="0 0 120 72" className={s.unit}>
    <rect x="14" y="14" width="92" height="28" rx="5" />
    <path d="M22 34h76M22 38h76" />
    <circle cx="96" cy="21" r="1.6" className={after ? s.ok : s.off} />
    {after ? (
      <path className={s.air} d="M34 48c2 6-2 9 0 15M60 48c2 6-2 9 0 15M86 48c2 6-2 9 0 15" />
    ) : (
      <path className={s.drip} d="M40 46v5M40 56v3M72 46v7M72 58v2" />
    )}
  </svg>
);

/** One service request, SR-3184, in four scenes. The markup is the finished state; the scenes play one at a time. */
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
    <section ref={root} className="sec" aria-labelledby="app-at-work">
      <div className="wrap">
        <div className={s.head}>
          <h2 id="app-at-work">
            {words.h2[0]} <span>{words.h2[1]}</span>
          </h2>
          <p className="lede">{words.lede}</p>
        </div>

        <ul className={s.cards}>
          <Card {...raise} wide>
            <div className={s.raise}>
              <div className={s.units}>
                <p className={s.top}>
                  <b>{raise.title}</b>
                  <span>{raise.units.length}</span>
                </p>
                <ul>
                  {raise.units.map(([room, kind, last], i) => (
                    <li key={room} data-a={i === raise.pick ? "pick" : undefined}>
                      <AirVent strokeWidth={1.5} />
                      <span className={s.room}>
                        <b>{room}</b>
                        <span>{kind}</span>
                      </span>
                      <span className={s.last}>{last}</span>
                      <ChevronRight strokeWidth={1.5} />
                      {i === raise.pick && <i className={s.mark} data-a="mark" />}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={s.form} data-a="form">
                <div className={s.field}>
                  <span>Unit</span>
                  <b>
                    <span data-a="unit">
                      {unit[0]} · {unit[1]}
                    </span>
                  </b>
                </div>
                <div className={s.field}>
                  <span>{raise.problem[0]}</span>
                  <b>
                    {[...raise.problem[1]].map((ch, i) => (
                      <span key={i} data-a="ch">
                        {ch}
                      </span>
                    ))}
                    <i className={s.caret} data-a="caret" />
                  </b>
                </div>
                <div className={s.attach}>
                  <span className={s.thumb} data-a="photo">
                    <Unit />
                  </span>
                  <span className={s.photoName}>
                    <Camera strokeWidth={1.5} />
                    {raise.photo}
                  </span>
                </div>
                <div className={s.swap}>
                  <span className={s.button} data-a="send">
                    {raise.send}
                  </span>
                  <span className={s.sent} data-a="sent">
                    <Check strokeWidth={2.5} />
                    <b className="num">{raise.sent[0]}</b>
                    <span>{raise.sent[1]}</span>
                  </span>
                </div>
              </div>
            </div>
          </Card>

          <Card {...assign}>
            <div className={s.day}>
              <p className={s.top}>
                <b>{assign.title}</b>
                <span>{assign.visits.length} visits</span>
              </p>
              <ol>
                {assign.visits.map(([time, place, job, state], i) => (
                  <li key={time} data-a={i === assign.added ? "added" : i > assign.added ? "after" : undefined}>
                    <span className={`${s.time} num`}>{time}</span>
                    <span className={s.room}>
                      <b>{place}</b>
                      <span>{job}</span>
                      {i === assign.added && (
                        <em className={s.history} data-a="history">
                          {assign.history}
                        </em>
                      )}
                    </span>
                    {state && <span className={state === "New" ? s.new : s.done}>{state === "Done" ? <Check strokeWidth={2.5} /> : state}</span>}
                  </li>
                ))}
              </ol>
              <p className={s.from} data-a="from">
                {assign.from}
              </p>
            </div>
          </Card>

          <Card {...track}>
            <div className={s.track}>
              <p className={s.top}>
                <b className="num">{track.id}</b>
                <span>{track.unit}</span>
              </p>
              <p className={`${s.swap} ${s.now}`}>
                {track.now.map((line) => (
                  <span key={line} data-a="now">
                    {line}
                  </span>
                ))}
              </p>
              <ol className={s.steps}>
                {track.steps.map(([step, time]) => (
                  <li key={step} data-a="step">
                    <i className={s.ring}>
                      <Check strokeWidth={2.75} data-a="tick" />
                    </i>
                    <span>{step}</span>
                    <span className="num" data-a="time">
                      {time}
                    </span>
                  </li>
                ))}
                <i className={s.rail} />
                <i className={`${s.rail} ${s.fill}`} data-a="fill" />
              </ol>
            </div>
          </Card>

          <Card {...report} wide>
            <div className={s.report}>
              <div>
                <p className={s.top}>
                  <b>{report.title}</b>
                  <span className="num">{report.id}</span>
                </p>
                <ul className={s.checks}>
                  {report.checks.map(([check, value]) => (
                    <li key={check} data-a="check">
                      <i className={s.box}>
                        <Check strokeWidth={2.75} data-a="tickbox" />
                      </i>
                      <span>{check}</span>
                      {value && <b className="num">{value}</b>}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={s.proof}>
                <div className={s.photos}>
                  {report.photos.map((name, i) => (
                    <figure key={name} data-a="shot">
                      <Unit after={i === 1} />
                      <figcaption>{name}</figcaption>
                    </figure>
                  ))}
                </div>
                <div className={s.sign}>
                  <svg viewBox="0 0 160 34">
                    <path data-a="ink" pathLength={1} d="M6 24c8-14 14-18 16-12s-6 14-2 13 10-16 14-15-2 12 2 12 8-9 11-9 1 8 5 8 7-6 10-6 3 5 7 5c6 0 10-4 16-5s14 2 22 0 18-4 26-4" />
                  </svg>
                  <span>{report.sign}</span>
                </div>
                <p className={s.filed} data-a="filed">
                  <Check strokeWidth={2.5} />
                  <b>{report.filed[0]}</b>
                  <span>{report.filed[1]}</span>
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
