"use client";

import { Inbox, MessageSquare, ThumbsUp } from "lucide-react";
import { useRef } from "react";
import { PauseButton } from "@/components/kit/Panel";
import { gsap, moving, useGSAP } from "@/lib/motion";
import { enquiriesByChannel, marketingAtWork as words } from "../../../../content/services/digital-marketing";
import { takeTurns } from "../growth/plan";
import { AFTER } from "./enquiries";
import { scenes } from "./work";
import s from "./work.module.css";

const { article, newsletter, ads, report } = words;
const MOST = Math.max(...AFTER);

const Card = ({ h3, text, wide, children }: { h3: string; text: string; wide?: boolean; children: React.ReactNode }) => (
  <li className={s.card} data-wide={wide || undefined} data-card="">
    <div className={s.art} aria-hidden="true">
      {children}
    </div>
    <h3>{h3}</h3>
    <p>{text}</p>
  </li>
);

/** A drawn article header: a plant's tanks and pipes, in line work */
const Plant = () => (
  <svg viewBox="0 0 160 64" className={s.plant}>
    <path d="M0 56H160" />
    <rect x="14" y="26" width="34" height="30" rx="2" />
    <rect x="62" y="18" width="34" height="38" rx="2" />
    <path d="M110 56V30a12 12 0 0 1 24 0V56" />
    <path d="M48 36H62M96 30H110M134 40H150V56" data-faint="" />
    <path d="M20 36h22M68 28h22M68 36h22" data-faint="" />
  </svg>
);

/** One quarter of marketing for one company, in four scenes. The markup is the finished state; the scenes play one at a time. */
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
    <section ref={root} className="sec" aria-labelledby="marketing-at-work">
      <div className="wrap">
        <div className={s.head}>
          <h2 id="marketing-at-work">
            {words.h2[0]} <span>{words.h2[1]}</span>
          </h2>
          <p className="lede">{words.lede}</p>
        </div>

        <ul className={s.cards}>
          {/* 1 article: the post gathers reactions and questions, and one question becomes an enquiry */}
          <Card {...article} wide>
            <div className={s.article}>
              <div className={s.post}>
                <div className={s.by}>
                  <b>{article.company}</b>
                  <span>
                    {article.followers} · {article.date}
                  </span>
                </div>
                <Plant />
                <p className={s.headline}>{article.title}</p>
                <span className={s.quiet}>{article.read}</span>
                <p className={s.reacts}>
                  <ThumbsUp strokeWidth={1.75} />
                  <b className="num" data-a="count" data-to={article.reactions[1]}>
                    {article.reactions[1]}
                  </b>
                  {article.reacted}
                </p>
              </div>
              <ul className={s.comments}>
                {article.comments.map(([who, said], i) => (
                  <li key={who} data-a="comment">
                    <MessageSquare strokeWidth={1.75} />
                    <div>
                      <b>{who}</b>
                      <p>{said}</p>
                      {i === 1 && (
                        <span className={s.enquiry} data-a="enquiry">
                          <Inbox strokeWidth={1.75} />
                          {article.enquiry}
                        </span>
                      )}
                    </div>
                    {i === 1 && <i className={s.wash} data-a="wash" />}
                  </li>
                ))}
              </ul>
            </div>
          </Card>

          {/* 2 newsletter: the issue goes out, and replies arrive */}
          <Card {...newsletter}>
            <div className={s.mail}>
              <div className={s.top}>
                <b>{newsletter.subject}</b>
              </div>
              <div className={s.send}>
                <span className={s.quiet}>To {newsletter.to}</span>
                <span className={`${s.button} ${s.swap}`} data-a="press">
                  <span data-a="was">{newsletter.send[0]}</span>
                  <span data-a="sent">{newsletter.send[1]}</span>
                </span>
              </div>
              <dl className={s.stats}>
                {newsletter.stats.map(([k, , to]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd className="num" data-a="stat" data-to={to}>
                      {to}
                    </dd>
                  </div>
                ))}
              </dl>
              <ul className={s.replies}>
                {newsletter.replies.map(([who, said]) => (
                  <li key={who} data-a="reply">
                    <b>{who}</b>
                    <span>{said}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>

          {/* 3 ads: after three weeks the daily budget moves to the ad that brought enquiries */}
          <Card {...ads}>
            <div className={s.ads}>
              <div className={s.top}>
                <b>{ads.budget}</b>
                <span>{ads.review}</span>
              </div>
              <div className={s.split}>
                <i className={s.first} style={{ "--share": ads.share[1] } as React.CSSProperties} data-a="share" data-from={ads.share[0]} />
              </div>
              {ads.ads.map(([name, got, was, now], i) => (
                <div key={name} className={s.ad} data-lead={i === 0 || undefined}>
                  <i className={s.mark} />
                  <div>
                    <b>{name}</b>
                    <span>{got}</span>
                  </div>
                  <span className={`${s.swap} num`}>
                    <span data-a="was">{was}</span>
                    <span data-a="now" className={i === 0 ? s.now : undefined}>
                      {now}
                    </span>
                  </span>
                </div>
              ))}
              <p className={s.moved} data-a="moved">
                {ads.moved}
              </p>
            </div>
          </Card>

          {/* 4 report: the quarter's enquiries by channel, with reach set aside for context */}
          <Card {...report} wide>
            <div className={s.report}>
              <div className={s.reach} data-a="reach">
                <p className={s.quiet}>{report.reachNote}</p>
                <dl>
                  {report.reach.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd className="num">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className={s.bars}>
                <div className={s.top}>
                  <b>{report.enquiries}</b>
                  <span>{report.title}</span>
                </div>
                <dl>
                  {enquiriesByChannel.channels.map((name, l) => (
                    <div key={name}>
                      <dt>{name}</dt>
                      <dd>
                        <i style={{ "--w": AFTER[l] / MOST } as React.CSSProperties} data-a="bar" data-new={l > 0 || undefined} />
                        <span className="num">{AFTER[l]}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className={s.sum}>
                  <span>
                    {report.total[0]} <b className="num">{report.total[1]}</b>
                  </span>
                  <span>
                    {report.quoted[0]} <b className="num">{report.quoted[1]}</b>
                  </span>
                </p>
                <p className={s.next} data-a="next">
                  {report.next}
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
