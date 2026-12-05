"use client";

import { Check, Image as Photo } from "lucide-react";
import { useRef } from "react";
import { PauseButton } from "@/components/kit/Panel";
import { gsap, moving, useGSAP } from "@/lib/motion";
import { websiteAtWork as words } from "../../../../content/services/website-design-development";
import { takeTurns } from "../growth/plan";
import { scenes } from "./work";
import s from "./work.module.css";

const { first, link, update, quote } = words;

const Card = ({ h3, text, wide, children }: { h3: string; text: string; wide?: boolean; children: React.ReactNode }) => (
  <li className={s.card} data-wide={wide || undefined} data-card="">
    <div className={s.art} aria-hidden="true">
      {children}
    </div>
    <h3>{h3}</h3>
    <p>{text}</p>
  </li>
);

/** each character on its own, so a scene can type it */
const Typed = ({ text, name = "ch" }: { text: string; name?: string }) =>
  [...text].map((ch, i) => (
    <span key={i} data-a={name}>
      {ch}
    </span>
  ));

/** The laboratory's site at work for one buyer, in four scenes. The markup is the finished state; the scenes play one at a time. */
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
    <section ref={root} className="sec" aria-labelledby="website-at-work">
      <div className="wrap">
        <div className={s.head}>
          <h2 id="website-at-work">
            {words.h2[0]} <span>{words.h2[1]}</span>
          </h2>
          <p className="lede">{words.lede}</p>
        </div>

        <ul className={s.cards}>
          {/* 1 the first screen: a slogan gives way to the tests, the accreditation and who they are for */}
          <Card {...first} wide>
            <div className={s.site}>
              <div className={s.nav}>
                <b>
                  <i className={s.mark} />
                  {first.brand}
                </b>
                <span className={s.links}>
                  {first.nav.map((n) => (
                    <span key={n}>{n}</span>
                  ))}
                </span>
                <span className={s.navBtn}>{first.cta}</span>
              </div>
              <div className={s.swap}>
                <div className={s.old} data-a="old">
                  <div className={s.photo}>
                    <Photo strokeWidth={1.5} />
                  </div>
                  <b>{first.old[0]}</b>
                  <span>{first.old[1]}</span>
                </div>
                <div className={s.hero}>
                  <p className={s.headline}>
                    <Typed text={first.headline} />
                  </p>
                  <p className={s.sub} data-a="sub">
                    {first.sub}
                  </p>
                  <div className={s.groups}>
                    {first.groups.map(([name, n]) => (
                      <div key={name} data-a="group">
                        <b>{name}</b>
                        <span>{n}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* 2 sales: a reply with the test's own page in it */}
          <Card {...link}>
            <div className={s.mail}>
              <dl className={s.fields}>
                {[link.to, link.subject].map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <p className={s.body}>{link.body}</p>
              <p className={s.url}>
                <Typed text={link.url} name="u" />
              </p>
              <div className={s.preview} data-a="preview">
                <div className={s.thumb}>
                  <i />
                  <i />
                  <i />
                </div>
                <div>
                  <b>{link.title}</b>
                  <span>{link.description}</span>
                </div>
              </div>
              <div className={s.mailFoot}>
                <span className={`${s.button} ${s.swap}`} data-a="press">
                  <span data-a="was">{link.send}</span>
                  <span className={s.done} data-a="now">
                    <Check strokeWidth={2.25} />
                    {link.sent}
                  </span>
                </span>
              </div>
            </div>
          </Card>

          {/* 3 the team: a new test, published to its group */}
          <Card {...update}>
            <div className={s.edit}>
              <div className={s.top}>
                <b>{update.title}</b>
                <span className={`${s.button} ${s.swap}`} data-a="publish">
                  <span data-a="was">{update.publish[0]}</span>
                  <span className={s.done} data-a="now">
                    <Check strokeWidth={2.25} />
                    {update.publish[1]}
                  </span>
                </span>
              </div>
              <dl className={s.fields}>
                {update.fields.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd className={s.swap}>
                      <span className={s.blank} data-a="blank">
                        —
                      </span>
                      <span data-a="value">{v}</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <div className={s.live}>
                <div className={s.liveTop}>
                  <span>{update.list}</span>
                  <span className={`${s.swap} num`}>
                    <span data-a="was">{update.count[0]}</span>
                    <b data-a="now">{update.count[1]}</b>
                  </span>
                </div>
                <ul>
                  <li className={s.added} data-a="added">
                    <span>{update.added[0]}</span>
                    <span className="num">{update.added[1]}</span>
                    <em>{update.fresh}</em>
                  </li>
                  {update.rows.map(([n, std]) => (
                    <li key={n} data-a="row">
                      <span>{n}</span>
                      <span className="num">{std}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>

          {/* 4 the end of the page: three answers, and sales has the enquiry */}
          <Card {...quote} wide>
            <div className={s.quote}>
              <div className={s.form}>
                <p className={s.cap}>{quote.page}</p>
                <b className={s.formTitle}>{quote.title}</b>
                {quote.fields.map(([k, v], i) => (
                  <div key={k} className={s.input}>
                    <span>{k}</span>
                    <b>{i ? <Typed text={v} name={`f${i}`} /> : v}</b>
                  </div>
                ))}
                <div className={s.swap}>
                  <span className={s.submit} data-a="submit">
                    {quote.send}
                  </span>
                  <span className={s.thanks}>
                    <Check strokeWidth={2.25} />
                    {quote.thanks}
                  </span>
                </div>
              </div>
              <div className={s.inbox}>
                <p className={s.cap}>{quote.inbox}</p>
                <ul>
                  {quote.rows.map(([test, detail, from, time], i) => (
                    <li key={time} data-a={i ? "older" : "arrive"} data-new={i ? undefined : ""}>
                      <div>
                        <b>{test}</b>
                        <span className="num">{time}</span>
                      </div>
                      <div>
                        <span>{detail}</span>
                        <span>{from}</span>
                      </div>
                      {!i && <i className={s.wash} data-a="wash" />}
                    </li>
                  ))}
                </ul>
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
