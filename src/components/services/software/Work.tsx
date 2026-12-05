"use client";

import { Check, ChevronDown, FileSpreadsheet, FileText } from "lucide-react";
import { Fragment, useRef } from "react";
import { PauseButton } from "@/components/kit/Panel";
import { gsap, moving, useGSAP } from "@/lib/motion";
import { softwareAtWork as words } from "../../../../content/services/custom-software-development";
import { takeTurns } from "../growth/plan";
import { scenes } from "./work";
import s from "./work.module.css";

const { sheet, once, rules, report } = words;

const Card = ({ h3, text, wide, children }: { h3: string; text: string; wide?: boolean; children: React.ReactNode }) => (
  <li className={s.card} data-wide={wide || undefined} data-card="">
    <div className={s.art} aria-hidden="true">
      {children}
    </div>
    <h3>{h3}</h3>
    <p>{text}</p>
  </li>
);

/** The steps of the job with the ones the rules add, in order */
const steps = rules.steps.flatMap((step, i) => [{ step, rule: "" }, ...rules.added.filter(([after]) => after === i).map(([, added, rule]) => ({ step: added, rule }))]);

/** One job, JOB-2418, in four scenes. The markup is the finished state; the scenes play one at a time. */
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
    <section ref={root} className="sec" aria-labelledby="software-at-work">
      <div className="wrap">
        <div className={s.head}>
          <h2 id="software-at-work">
            {words.h2[0]} <span>{words.h2[1]}</span>
          </h2>
          <p className="lede">{words.lede}</p>
        </div>

        <ul className={s.cards}>
          <Card {...sheet} wide>
            <div className={s.survey}>
              <div className={s.sheet} data-a="sheet">
                <p className={s.file}>
                  <FileSpreadsheet strokeWidth={1.5} />
                  {sheet.file}
                </p>
                <div className={s.grid}>
                  <span className={s.corner} />
                  <span className={s.col}>A</span>
                  <span className={s.col}>B</span>
                  {sheet.rows.map(([k, v], i) => (
                    <div key={k} className={s.line} data-a="line">
                      <span>{i + 1}</span>
                      <span>{k}</span>
                      <span>{v}</span>
                      <i className={s.sel} data-a="sel" />
                    </div>
                  ))}
                  {[5, 6].map((n) => (
                    <div key={n} className={s.line}>
                      <span>{n}</span>
                      <span />
                      <span />
                    </div>
                  ))}
                </div>
              </div>
              <div className={s.record}>
                <div className={s.sheetTop}>
                  <b className="num">{sheet.record}</b>
                  <span>{sheet.customer}</span>
                </div>
                <p className={s.part}>{sheet.section}</p>
                <dl>
                  {sheet.rows.map(([k, v]) => (
                    <div key={k} data-a="field">
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                      <i className={s.wash} data-a="wash" />
                    </div>
                  ))}
                </dl>
                <p className={s.moved} data-a="moved">
                  <Check strokeWidth={2.5} />
                  {sheet.done}
                </p>
              </div>
            </div>
          </Card>

          <Card {...once}>
            <div className={s.once}>
              <div className={s.input}>
                <span>{once.field}</span>
                <b className="num">
                  {[...once.value].map((ch, i) => (
                    <span key={i} data-a="ch">
                      {ch}
                    </span>
                  ))}
                  <i className={s.caret} data-a="caret" />
                </b>
              </div>
              <ul className={s.docs}>
                <i className={s.rail} data-a="rail" />
                {once.docs.map(([name, no, a, b]) => (
                  <li key={name} data-a="doc">
                    <FileText strokeWidth={1.5} />
                    <span className={s.docName}>
                      <b>{name}</b>
                      <span className="num">{no}</span>
                    </span>
                    <span className={s.swap}>
                      <span className={s.blank} data-a="blank">
                        —
                      </span>
                      <span className={s.docValue} data-a="value">
                        <b>{a}</b>
                        <span>{b}</span>
                      </span>
                    </span>
                    <i className={s.wash} data-a="flash" />
                  </li>
                ))}
              </ul>
            </div>
          </Card>

          <Card {...rules}>
            <div className={s.rules}>
              <div className={s.selects}>
                {rules.fields.map(([k, v]) => (
                  <div key={k} className={s.select} data-a="select">
                    <span>{k}</span>
                    <b className={s.swap}>
                      <span className={s.blank} data-a="choose">
                        Choose
                      </span>
                      <span data-a="chosen">{v}</span>
                    </b>
                    <ChevronDown strokeWidth={1.75} />
                  </div>
                ))}
              </div>
              <ol className={s.list}>
                {steps.map(({ step, rule }) => (
                  <li key={step} data-a={rule ? "added" : "step"}>
                    <span className={s.dot} />
                    <span>{step}</span>
                    {rule && <em className={s.rule}>Rule: {rule}</em>}
                  </li>
                ))}
              </ol>
            </div>
          </Card>

          <Card {...report} wide>
            <div className={s.report}>
              <div className={s.month}>
                <div className={s.job} data-a="job">
                  <span className={s.who}>
                    <b className="num">{report.job[0]}</b>
                    <span>{report.job[1]}</span>
                  </span>
                  <span className={s.swap}>
                    <span className={s.pill} data-a="was">
                      {report.status[0]}
                    </span>
                    <span className={`${s.pill} ${s.on}`} data-a="now">
                      <Check strokeWidth={2.5} />
                      {report.status[1]}
                    </span>
                  </span>
                </div>
                <div className={s.stages}>
                  {report.stages.map(([name, was, now]) => (
                    <Fragment key={name}>
                      <span>{name}</span>
                      {was === now ? (
                        <b className="num">{now}</b>
                      ) : (
                        <b className={`${s.swap} num`}>
                          <span data-a="old">{was}</span>
                          <span data-a="new">{now}</span>
                        </b>
                      )}
                    </Fragment>
                  ))}
                  <span className={s.total}>Total</span>
                  <b className={`${s.total} num`}>{report.total}</b>
                </div>
              </div>
              <div className={s.figures}>
                <div className={s.sheetTop}>
                  <b>{report.title}</b>
                </div>
                <dl>
                  {report.figures.map(([k, was, now]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd className={`${s.swap} num`}>
                        <span data-a="old">{was}</span>
                        <span data-a="new">{now}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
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
