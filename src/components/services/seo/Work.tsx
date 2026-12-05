"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { useRef } from "react";
import { PauseButton } from "@/components/kit/Panel";
import { gsap, moving, useGSAP } from "@/lib/motion";
import { seoAtWork as words } from "../../../../content/services/seo";
import { takeTurns } from "../growth/plan";
import { scenes } from "./work";
import s from "./work.module.css";

const { research, page, ai, report } = words;

const Card = ({ h3, text, wide, children }: { h3: string; text: string; wide?: boolean; children: React.ReactNode }) => (
  <li className={s.card} data-wide={wide || undefined} data-card="">
    <div className={s.art} aria-hidden="true">
      {children}
    </div>
    <h3>{h3}</h3>
    <p>{text}</p>
  </li>
);

/** A value that arrives: a dash first, then the value, which is the finished state. */
const Arrives = ({ value, className = "" }: { value: string; className?: string }) => (
  <span className={`${s.swap} ${className}`}>
    <span className={s.blank} data-a="blank">
      —
    </span>
    <span data-a="value">{value}</span>
  </span>
);

/** The work behind one search, pharma cold chain transport, in four scenes. The markup is the finished state; the scenes play one at a time. */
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
    <section ref={root} className="sec" aria-labelledby="seo-at-work">
      <div className="wrap">
        <div className={s.head}>
          <h2 id="seo-at-work">
            {words.h2[0]} <span>{words.h2[1]}</span>
          </h2>
          <p className="lede">{words.lede}</p>
        </div>

        <ul className={s.cards}>
          {/* 1 research: each search, what the buyer wants and the page that answers it */}
          <Card {...research} wide>
            <div className={s.sheet}>
              <div className={s.top}>
                <b>{research.title}</b>
                <span className="num">{research.rows.length} of 24</span>
              </div>
              <table>
                <thead>
                  <tr>
                    {research.cols.map((col) => (
                      <th key={col}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {research.rows.map(([search, want, answer], i) => (
                    <tr key={search} data-marked={i === research.marked || undefined}>
                      <td>{search}</td>
                      <td>
                        <Arrives value={want} className={s.want} />
                      </td>
                      <td>
                        <Arrives value={answer} className={answer.startsWith("New") ? s.fresh : undefined} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* 2 one services list gives pharma its own page */}
          <Card {...page}>
            <div className={s.split}>
              <div className={s.list}>
                <p className={s.cap}>{page.before}</p>
                <ul>
                  {page.list.map((item, i) => (
                    <li key={item} data-picked={i === 0 || undefined} data-a={i === 0 ? "pick" : undefined}>
                      {item}
                      {i === 0 && <ArrowRight strokeWidth={2} data-a="arrow" />}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={s.page} data-a="page">
                <p className={s.cap}>/services/pharma-cold-chain</p>
                <b className={s.pageTitle}>{page.title}</b>
                <ol>
                  {page.headings.map((h) => (
                    <li key={h} data-a="heading">
                      <i>H2</i>
                      {h}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Card>

          {/* 3 an assistant's answer, quoting the page's facts */}
          <Card {...ai}>
            <div className={s.ai}>
              <dl className={s.facts} data-a="facts">
                {ai.facts.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <p className={s.ask} data-a="ask">
                {ai.question}
              </p>
              <div className={s.answer} data-a="answer">
                <p>
                  <Sparkles strokeWidth={1.75} />
                  {ai.answer}
                </p>
                <span className={s.source} data-a="source">
                  {ai.source}
                </span>
              </div>
            </div>
          </Card>

          {/* 4 the report: visits and enquiries for each search, and the next page to write */}
          <Card {...report} wide>
            <div className={s.sheet}>
              <div className={s.top}>
                <b>{report.title}</b>
              </div>
              <table className={s.report}>
                <thead>
                  <tr>
                    {report.cols.map((col) => (
                      <th key={col}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {report.rows.map(([search, pos, visits, enquiries], i) => (
                    <tr key={search} data-marked={i === 0 || undefined}>
                      <td>{search}</td>
                      <td className="num">{pos}</td>
                      <td className="num">
                        <Arrives value={visits} />
                      </td>
                      <td className="num">
                        <Arrives value={enquiries} className={s.fresh} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className={s.next} data-a="next">
                <b>{report.next[0]}</b>
                {report.next[1]}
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
