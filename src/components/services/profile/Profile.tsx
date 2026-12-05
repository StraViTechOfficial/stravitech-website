"use client";

import { BadgeCheck, Globe, Navigation, Phone } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useReading } from "@/lib/story";
import type { Service } from "../../../../content/services";
import { profileCard as card } from "../../../../content/services/google-business-profile";
import { Photo } from "./Photo";
import { Stars } from "./Work";
import s from "./profile-card.module.css";

const ICONS = [Phone, Navigation, Globe];

/** One part of the profile: what it shows, and the name of the part it belongs to */
const Part = ({ part, state, tag, children }: { part: number; state: (m: number) => string; tag: string; children: React.ReactNode }) => (
  <div className={s.part} data-s={state(part)}>
    <span className={s.tag}>{tag}</span>
    {children}
  </div>
);

/** The six parts of profile management, assembled into one profile as they are read. */
export function Profile({ h2, items, topic }: Service["included"] & { topic: string }) {
  const root = useRef<HTMLDivElement>(null);
  const open = useReading(root);
  // without scripts every part is in place (profile-card.module.css); with them, parts not read yet wait and the part being read is the change
  const state = (m: number) => (m === open ? "now" : m > open ? "next" : "done");
  const tag = (m: number) => items[m][0];
  const frame = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  // on phones the profile is taller than its frame: move it so the part being read is in view
  useEffect(() => {
    const st = stage.current!;
    if (!window.matchMedia("(max-width: 899px)").matches) return void st.style.removeProperty("--lift");
    const k = st.getBoundingClientRect().width / st.offsetWidth;
    const part = st.children[open] as HTMLElement;
    const room = frame.current!.clientHeight - 16;
    const lift = Math.max(0, Math.min(part.offsetTop * k - 8, st.offsetHeight * k - room));
    st.style.setProperty("--lift", `${-lift}px`);
  }, [open]);

  return (
    <section className="sec" aria-labelledby="included-title">
      <div className="wrap">
        <h2 id="included-title" className={s.title}>
          {h2}
        </h2>
        <div ref={root} className={s.layout}>
          <div ref={frame} className={s.frame} aria-hidden="true">
            <div ref={stage} className={s.stage}>
              <Part part={0} state={state} tag={tag(0)}>
                <p className={s.name}>
                  {card.name}
                  <span className={s.verified}>
                    <BadgeCheck strokeWidth={1.75} />
                    {card.verified}
                  </span>
                </p>
                <p className={s.rating}>
                  <b className="num">{card.rating[0]}</b>
                  <Stars n={5} className={s.stars} />
                  <span>{card.rating[1]}</span>
                </p>
                <p className={s.quiet}>{card.categories}</p>
                <p className={s.quiet}>
                  <em className={s.open}>{card.open[0]}</em> · {card.open[1]}
                </p>
                <div className={s.buttons}>
                  {card.buttons.map((b, i) => {
                    const I = ICONS[i];
                    return (
                      <span key={b}>
                        <I strokeWidth={1.75} />
                        {b}
                      </span>
                    );
                  })}
                </div>
                <p className={s.row}>
                  <span>{card.address[0]}</span>
                  {card.address[1]}
                </p>
              </Part>

              <Part part={1} state={state} tag={tag(1)}>
                <ul className={s.chips}>
                  {card.services.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </Part>

              <Part part={2} state={state} tag={tag(2)}>
                <div className={s.photos}>
                  {[4, 0, 1, 3, 2].map((k) => (
                    <Photo key={k} kind={k} />
                  ))}
                </div>
                <p className={s.quiet}>{card.photos[1]}</p>
              </Part>

              <Part part={3} state={state} tag={tag(3)}>
                <div className={s.post}>
                  <Photo kind={0} />
                  <div>
                    <span className={`num ${s.quiet}`}>{card.post[0]}</span>
                    <p>{card.post[1]}</p>
                    <span className={s.link}>{card.post[2]}</span>
                  </div>
                </div>
              </Part>

              <Part part={4} state={state} tag={tag(4)}>
                <div className={s.review}>
                  <p className={s.who}>
                    <b>{card.review.who}</b>
                    <Stars n={card.review.stars} className={s.stars} />
                  </p>
                  <p>{card.review.body}</p>
                  <p className={s.reply}>
                    <span>{card.review.from}</span>
                    {card.review.reply}
                  </p>
                  <p className={s.quiet}>{card.replied}</p>
                </div>
              </Part>

              <Part part={5} state={state} tag={tag(5)}>
                <p className={s.reportTitle}>{card.report.title}</p>
                <dl className={s.report}>
                  {card.report.figures.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd className="num">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className={s.row}>
                  <span>{card.report.shown[0]}</span>
                  <b className="num">{card.report.shown[1]}</b>
                </p>
              </Part>
            </div>
          </div>
          <dl className={s.list}>
            {items.map(([name, line], i) => (
              <div key={name} data-read data-on={i === open || undefined}>
                <dt>{name}</dt>
                <dd>{line}</dd>
              </div>
            ))}
          </dl>
          <Link className="tlink" href="/contact/">
            Talk to us about {topic.replace(/\bour\b/, "your")}
          </Link>
        </div>
      </div>
    </section>
  );
}
