"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { useReading } from "@/lib/story";
import type { Service } from "../../../../content/services";
import { invoicePaper as paper } from "../../../../content/services/billing-invoicing-software";
import s from "./paper.module.css";

/** One word or figure on the invoice; until its part is read it is a grey bar. */
const T = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <span className={`${s.t} ${className}`}>{children}</span>;

/** The six parts of the billing software, each writing its share of one invoice, INV-2611, as it is read. */
export function Paper({ h2, items, topic }: Service["included"] & { topic: string }) {
  const root = useRef<HTMLDivElement>(null);
  const open = useReading(root);
  // without scripts the whole invoice shows (paper.module.css); with them, parts not read yet are grey bars and the part being read is the change
  const state = (m: number) => (m === open ? "now" : m > open ? "next" : "done");

  return (
    <section className="sec" aria-labelledby="included-title">
      <div className="wrap">
        <h2 id="included-title" className={s.title}>
          {h2}
        </h2>
        <div ref={root} className={s.layout}>
          <div className={s.frame} aria-hidden="true">
            <div className={s.stage} data-low={open >= 3 || undefined}>
              <div className={s.paper}>
                <div className={s.head}>
                  <span className={s.from}>
                    <i />
                    <b>{paper.from}</b>
                  </span>
                  <b className={s.doc}>{paper.title}</b>
                </div>

                {/* 0 quotations */}
                <p className={s.quote} data-s={state(0)}>
                  <T>{paper.quote[0]}</T>
                  <T>{paper.quote[1]}</T>
                </p>

                {/* 1 invoices and challans */}
                <dl className={s.meta} data-s={state(1)}>
                  {paper.meta.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>
                        <T className="num">{v}</T>
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className={s.attached} data-s={state(1)}>
                  <T>{paper.attached}</T>
                </p>

                <table className={s.lines}>
                  <thead>
                    <tr>
                      {paper.head.map((h, c) => (
                        <th key={h} data-s={state(c < 2 ? 1 : 2)}>
                          <T>{h}</T>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {paper.lines.map(([what, qty, rate, amount]) => (
                      <tr key={what}>
                        <td data-s={state(1)}>
                          <T>{what}</T>
                        </td>
                        <td data-s={state(1)}>
                          <T className="num">{qty}</T>
                        </td>
                        <td data-s={state(2)}>
                          <T className="num">{rate}</T>
                        </td>
                        <td data-s={state(2)}>
                          <T className="num">{amount}</T>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* 2 taxes and rates */}
                <dl className={s.sum} data-s={state(2)}>
                  {[paper.taxable, paper.tax, paper.total].map(([k, v]) => (
                    <div key={k}>
                      <dt>
                        <T>{k}</T>
                      </dt>
                      <dd>
                        <T className="num">{v}</T>
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className={s.inWords} data-s={state(2)}>
                  <T>{paper.inWords}</T>
                </p>

                <div className={s.foot}>
                  {/* 3 customer ledger */}
                  <dl className={s.ledger} data-s={state(3)}>
                    {paper.ledger.map(([k, v]) => (
                      <div key={k}>
                        <dt>
                          <T>{k}</T>
                        </dt>
                        <dd>
                          <T className="num">{v}</T>
                        </dd>
                      </div>
                    ))}
                  </dl>
                  {/* 4 payment follow-up */}
                  <dl className={s.due} data-s={state(4)}>
                    {paper.due.map(([k, v]) => (
                      <div key={k}>
                        <dt>
                          <T>{k}</T>
                        </dt>
                        <dd>
                          <T className="num">{v}</T>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* 5 reports and exports */}
                <p className={s.report} data-s={state(5)}>
                  <Check strokeWidth={2.25} />
                  <T>{paper.report}</T>
                </p>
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
