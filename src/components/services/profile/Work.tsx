"use client";

import { BadgeCheck, CalendarPlus, Star } from "lucide-react";
import { useRef } from "react";
import { PauseButton } from "@/components/kit/Panel";
import { gsap, moving, useGSAP } from "@/lib/motion";
import { profileAtWork as words } from "../../../../content/services/google-business-profile";
import { takeTurns } from "../growth/plan";
import { Photo } from "./Photo";
import { scenes } from "./work";
import s from "./work.module.css";

const { hours, services, review, post } = words;

const Card = ({ h3, text, wide, children }: { h3: string; text: string; wide?: boolean; children: React.ReactNode }) => (
  <li className={s.card} data-wide={wide || undefined} data-card="">
    <div className={s.art} aria-hidden="true">
      {children}
    </div>
    <h3>{h3}</h3>
    <p>{text}</p>
  </li>
);

export const Stars = ({ n, className }: { n: number; className?: string }) => (
  <span className={className ?? s.stars}>
    {Array.from({ length: 5 }, (_, i) => (
      <Star key={i} strokeWidth={1.5} data-on={i < n || undefined} />
    ))}
  </span>
);

/** One week of one showroom's profile, in four scenes. The markup is the finished state; the scenes play one at a time. */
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
    <section ref={root} className="sec" aria-labelledby="profile-at-work">
      <div className="wrap">
        <div className={s.head}>
          <h2 id="profile-at-work">
            {words.h2[0]} <span>{words.h2[1]}</span>
          </h2>
          <p className="lede">{words.lede}</p>
        </div>

        <ul className={s.cards}>
          {/* 1 hours: Christmas hours go in, and the profile shows them on the day */}
          <Card {...hours} wide>
            <div className={s.hours}>
              <div className={s.panel}>
                <div className={s.top}>
                  <b>{hours.title}</b>
                </div>
                <dl className={s.rows}>
                  {hours.week.map(([d, t]) => (
                    <div key={d}>
                      <dt>{d}</dt>
                      <dd className="num">{t}</dd>
                    </div>
                  ))}
                </dl>
                <p className={s.sub}>{hours.special}</p>
                <dl className={s.rows}>
                  {hours.days.map(([d, name, t]) => (
                    <div key={d} className={s.special} data-a="day">
                      <dt>
                        <span className="num">{d}</span>
                        <em>{name}</em>
                      </dt>
                      <dd className="num">{t}</dd>
                      <i className={s.wash} data-a="dayWash" />
                    </div>
                  ))}
                </dl>
                <span className={s.add} data-a="add">
                  <CalendarPlus strokeWidth={1.75} />
                  {hours.add}
                </span>
              </div>
              <div className={s.preview}>
                <p className={s.cap}>{hours.preview}</p>
                <div className={s.glance}>
                  <b>{words.name}</b>
                  <span className={s.swap}>
                    <span data-a="old">
                      <em className={s.open}>{hours.status[0]}</em> · {hours.old}
                    </span>
                    <span data-a="new">
                      <em className={s.open}>{hours.status[0]}</em> · <b className={s.now}>{hours.status[1]}</b>
                    </span>
                  </span>
                  <span className={s.holiday} data-a="holiday">
                    {hours.note}: {hours.days[0][0]}, {hours.days[0][2]}
                  </span>
                </div>
              </div>
            </div>
          </Card>

          {/* 2 services: six services join the one category */}
          <Card {...services}>
            <div className={s.services}>
              <dl className={s.rows}>
                <div>
                  <dt>{services.category[0]}</dt>
                  <dd>{services.category[1]}</dd>
                </div>
              </dl>
              <div className={s.top}>
                <b>{services.title}</b>
                <span className={`${s.swap} num`}>
                  {Array.from({ length: services.items.length + 1 }, (_, n) => (
                    <span key={n} data-a="count">
                      {n} listed
                    </span>
                  ))}
                </span>
              </div>
              <ul className={s.chips}>
                {services.items.map((item) => (
                  <li key={item} data-a="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Card>

          {/* 3 review: a reply is drafted, approved and sent */}
          <Card {...review}>
            <div className={s.review}>
              <div className={s.said}>
                <div className={s.who}>
                  <b>{review.who}</b>
                  <span>
                    <Stars n={review.stars} /> {review.when}
                  </span>
                </div>
                <p>{review.body}</p>
              </div>
              <div className={s.reply}>
                <span className={s.cap}>{review.from}</span>
                <p>
                  {[...review.reply].map((ch, i) => (
                    <span key={i} data-a="ch">
                      {ch}
                    </span>
                  ))}
                </p>
                <span className={`${s.button} ${s.swap}`} data-a="press">
                  <span data-a="was">{review.approve[0]}</span>
                  <span className={s.sent} data-a="sent">
                    <BadgeCheck strokeWidth={1.75} />
                    {review.approve[1]}
                  </span>
                </span>
              </div>
            </div>
          </Card>

          {/* 4 post: Thursday's post goes up and leads the profile's updates */}
          <Card {...post} wide>
            <div className={s.post}>
              <div className={s.draft}>
                <Photo kind={0} />
                <p>{post.posts[0][1]}</p>
                <span className={s.button}>{post.posts[0][2]}</span>
                <span className={`${s.swap} ${s.status}`}>
                  <span data-a="scheduled">{post.draft}</span>
                  <span className={s.now} data-a="posted">
                    {post.live} · {post.posts[0][0]}
                  </span>
                </span>
              </div>
              <div className={s.updates}>
                <p className={s.cap}>{post.title}</p>
                <div className={s.strip}>
                  <div className={s.track} data-a="track">
                    {post.posts.map(([date, text, button], i) => (
                      <div key={date} className={s.update} data-a={i ? "older" : "newest"}>
                        <Photo kind={i} />
                        <span className="num">{date}</span>
                        <p>{text}</p>
                        <span className={s.link}>{button}</span>
                        {i === 0 && <i className={s.wash} data-a="postWash" />}
                      </div>
                    ))}
                  </div>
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
