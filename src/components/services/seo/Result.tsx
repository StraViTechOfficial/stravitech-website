"use client";

import { Search, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { useReading } from "@/lib/story";
import type { Service } from "../../../../content/services";
import { searchResult as result } from "../../../../content/services/seo";
import s from "./result.module.css";

/** the parts, in the order they are read: research, page improvements, new pages, technical work, AI search, reporting */
const RESEARCH = 0;
const PAGES = 1;
const NEW = 2;
const TECHNICAL = 3;
const AI = 4;
const REPORT = 5;

type State = "done" | "now" | "next";

/** one part of the result, its label in the margin and a leader line to it */
const Row = ({ part, state, children, className = "" }: { part?: number; state?: (m: number) => State; children: React.ReactNode; className?: string }) => (
  <div className={`${s.row} ${className}`} data-s={part === undefined ? undefined : state!(part)}>
    <span className={s.label}>{part === undefined ? null : result.labels[part]}</span>
    <div className={s.part}>{children}</div>
  </div>
);

/** The six parts of SEO work, each drawn and labelled on one search result as it is read. */
export function Result({ h2, items, topic }: Service["included"] & { topic: string }) {
  const root = useRef<HTMLDivElement>(null);
  const open = useReading(root);
  // without scripts every part shows (result.module.css); with them, parts not read yet wait and the part being read is the change
  const state = (m: number): State => (m === open ? "now" : m > open ? "next" : "done");
  return (
    <section className="sec" aria-labelledby="included-title">
      <div className="wrap">
        <h2 id="included-title" className={s.title}>
          {h2}
        </h2>
        <div ref={root} className={s.layout}>
          <div className={s.frame} aria-hidden="true">
            <div className={s.stage}>
              <Row part={RESEARCH} state={state}>
                <div className={s.search}>
                  <Search strokeWidth={1.75} />
                  <span>{result.query}</span>
                </div>
              </Row>

              <Row part={AI} state={state}>
                <div className={s.ai}>
                  <p className={s.aiHead}>
                    <Sparkles strokeWidth={1.75} />
                    {result.ai.label}
                  </p>
                  <p>{result.ai.text}</p>
                  <span className={s.chip}>{result.ai.source}</span>
                </div>
              </Row>

              <Row part={TECHNICAL} state={state}>
                <div className={s.site}>
                  <i className={s.icon} />
                  <span>
                    <b>{result.site}</b>
                    <span className={s.path}>{result.path.join(" › ")}</span>
                  </span>
                  <span className={s.tags}>
                    {result.speed.map((t) => (
                      <i key={t}>{t}</i>
                    ))}
                  </span>
                </div>
              </Row>

              <Row part={PAGES} state={state}>
                <p className={s.resultTitle}>{result.title}</p>
                <p className={s.description}>{result.description}</p>
              </Row>

              <Row part={NEW} state={state}>
                <div className={s.links}>
                  {result.links.map((l) => (
                    <span key={l}>{l}</span>
                  ))}
                </div>
              </Row>

              {[0, 1].map((k) => (
                <Row key={k} className={s.other}>
                  <i />
                  <i />
                  <i />
                </Row>
              ))}

              <Row part={REPORT} state={state}>
                <p className={s.period}>{result.period}</p>
                <dl className={s.report}>
                  {result.report.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd className="num">{v}</dd>
                    </div>
                  ))}
                </dl>
              </Row>
            </div>
          </div>
          <dl className={s.list}>
            {items.map(([name, text], i) => (
              <div key={name} data-read data-on={i === open || undefined}>
                <dt>{name}</dt>
                <dd>{text}</dd>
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
