"use client";

import { ArrowRight, Check, Lock } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { useReading } from "@/lib/story";
import type { Service } from "../../../../content/services";
import { jobScreen as screen } from "../../../../content/services/custom-software-development";
import s from "./screen.module.css";

const { notes, app } = screen;
const VALUE = app.fields.findIndex(([k]) => k === "Value");

/** One screen of the job system, from the work study to the working application, changing as each of the six parts is read. */
export function Screen({ h2, items, topic }: Service["included"] & { topic: string }) {
  const root = useRef<HTMLDivElement>(null);
  const open = useReading(root);

  return (
    <section className="sec" aria-labelledby="included-title">
      <div className="wrap">
        <h2 id="included-title" className={s.title}>
          {h2}
        </h2>
        <div ref={root} className={s.layout}>
          <div className={s.frame} aria-hidden="true">
            {/* without scripts this is the finished screen; with them it follows the part being read (screen.module.css) */}
            <div className={s.stage} data-at={open}>
              <div className={s.screen}>
                {/* 1 the work study: the jobs as the teams do them, with the places they wait */}
                <div className={s.notes}>
                  <p className={s.head}>
                    <b>{notes.title}</b>
                    <span>{notes.caption}</span>
                  </p>
                  <ol className={s.flow}>
                    {notes.steps.map((step, i) => {
                      const wait = notes.waits.find(([at]) => at === i);
                      return (
                        <li key={step}>
                          <span className={s.note}>{step}</span>
                          {i < notes.steps.length - 1 && <ArrowRight className={s.arrow} strokeWidth={1.5} />}
                          {wait && <span className={s.wait}>{wait[1]}</span>}
                        </li>
                      );
                    })}
                  </ol>
                </div>

                {/* 2 the screen design: the same layout as the application, as a draft */}
                <div className={s.draft}>
                  <div className={s.top}>
                    <i className={s.bar} style={{ width: 150 }} />
                    <i className={s.box} style={{ width: 84, height: 24 }} />
                  </div>
                  <div className={s.tabs}>
                    {screen.roles.map((r) => (
                      <i key={r} className={s.bar} style={{ width: r.length * 6 + 10 }} />
                    ))}
                  </div>
                  <div className={s.fields}>
                    {app.fields.map(([k]) => (
                      <div key={k}>
                        <i className={s.bar} style={{ width: 50 }} />
                        <i className={s.box} style={{ height: 22 }} />
                      </div>
                    ))}
                  </div>
                  <div className={s.steps}>
                    {app.steps.map((step) => (
                      <span key={step}>
                        <i className={s.ring} />
                        <i className={s.bar} style={{ width: 44 }} />
                      </span>
                    ))}
                  </div>
                  <p className={s.pen}>{screen.draft}</p>
                </div>

                {/* 3 the web application */}
                <div className={s.app}>
                  <div className={s.top}>
                    <p>
                      <b className="num">{app.id}</b>
                      <span>{app.name}</span>
                    </p>
                    <span className={s.stageName}>{app.stage}</span>
                  </div>
                  {/* 5 roles and access */}
                  <div className={`${s.tabs} ${s.roles}`}>
                    {screen.roles.map((r, i) => (
                      <span key={r} data-on={i === screen.role || undefined}>
                        {r}
                      </span>
                    ))}
                  </div>
                  <dl className={s.fields}>
                    {app.fields.map(([k, v], i) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        {i === VALUE ? (
                          <dd className={s.swap}>
                            <span className="num">{v}</span>
                            <span className={s.hidden}>
                              <Lock strokeWidth={1.75} />
                              {screen.hidden}
                            </span>
                          </dd>
                        ) : (
                          <dd>{v}</dd>
                        )}
                      </div>
                    ))}
                  </dl>
                  <ol className={s.steps}>
                    {app.steps.map((step, i) => (
                      <li key={step} data-done={i < app.done || undefined} data-now={i === app.done || undefined}>
                        <i className={s.ring}>{i < app.done && <Check strokeWidth={2.5} />}</i>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* 4 connections to the tools the business keeps */}
              <ul className={s.links}>
                {screen.links.map(([tool, what]) => (
                  <li key={tool}>
                    <b>{tool}</b>
                    <span>{what}</span>
                  </li>
                ))}
              </ul>

              {/* 6 data transfer and training */}
              <div className={s.moved}>
                <p>
                  <b className="num">{screen.moved[0]}</b>
                  <span>{screen.moved[1]}</span>
                </p>
                <ul>
                  {screen.teams.map((t) => (
                    <li key={t}>
                      <Check strokeWidth={2.25} />
                      {t}
                    </li>
                  ))}
                  <li className={s.quiet}>{screen.trained}</li>
                </ul>
              </div>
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
