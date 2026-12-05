"use client";

import { Bell, FileText, Globe, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useReading } from "@/lib/story";
import type { Service } from "../../../../content/services";
import { salesDesk as desk } from "../../../../content/services/custom-crm-development";
import s from "./desk.module.css";

const { pipeline, record, capture, reminders, quote, reports } = desk;
const icons = [Globe, Mail, MessageCircle];
/** the largest stage value, in ₹ lakh, for the bars */
const lakh = (v: string) => parseFloat(v.replace(/[₹,]/g, "")) * (v.includes("crore") ? 100 : 1);
const most = Math.max(...pipeline.stages.map(([, , v]) => lakh(v)));
const busiest = Math.max(...reminders.days.map(([, , n]) => n));
const quarter = reports.rows.reduce((n, [, c]) => n + Number(c), 0);

/** Whether the reader has reached the list yet: until then the map is seen whole */
function useStarted(root: React.RefObject<HTMLElement | null>) {
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const first = root.current!.querySelector<HTMLElement>("[data-read]")!;
    const read = () => setStarted(first.getBoundingClientRect().top <= window.innerHeight / 2);
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, [root]);
  return started;
}

/** The six parts as one map of the CRM, laid out in reading order; the view moves to each part as it is read. */
export function Desk({ h2, items, topic }: Service["included"] & { topic: string }) {
  const root = useRef<HTMLDivElement>(null);
  const open = useReading(root);
  const started = useStarted(root);

  return (
    <section className="sec" aria-labelledby="included-title">
      <div className="wrap">
        <h2 id="included-title" className={s.title}>
          {h2}
        </h2>
        <div ref={root} className={s.layout}>
          <div className={s.frame} aria-hidden="true">
            {/* without scripts the whole map shows; with them the view moves to the part being read (desk.module.css) */}
            <div className={s.stage} data-at={started ? open : undefined}>
              <svg className={s.wires} viewBox="0 0 840 560">
                <path d="M250 125h45" data-to="1" />
                <path d="M545 125h45" data-to="2" />
                <path d="M715 250v60" data-to="3" />
                <path d="M590 435h-45" data-to="4" />
                <path d="M295 435h-45" data-to="5" />
              </svg>

              {/* 1 the pipeline: each stage with its count and value */}
              <div className={s.panel}>
                <p className={s.head}>
                  <b>{pipeline.title}</b>
                </p>
                <ul className={s.stages}>
                  {pipeline.stages.map(([name, n, v]) => (
                    <li key={name}>
                      <span>{name}</span>
                      <b className="num">{n}</b>
                      <i style={{ width: `${(lakh(v) / most) * 100}%` }} />
                      <em className="num">{v}</em>
                    </li>
                  ))}
                </ul>
                <p className={s.deal}>
                  <b className="num">{pipeline.deal[0]}</b>
                  <span>{pipeline.deal[1]}</span>
                  <span className={s.date}>{pipeline.deal[2]}</span>
                </p>
              </div>

              {/* 2 the customer record */}
              <div className={s.panel}>
                <p className={s.head}>
                  <b>{record.title}</b>
                  <span>{record.contact}</span>
                </p>
                <dl className={s.counts}>
                  {record.counts.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd className="num">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className={s.latest}>{record.latest}</p>
              </div>

              {/* 3 enquiries from three channels into one list */}
              <div className={s.panel}>
                <p className={s.head}>
                  <b>{capture.title}</b>
                </p>
                <div className={s.capture}>
                  <ul>
                    {capture.channels.map(([name, n], i) => {
                      const Icon = icons[i];
                      return (
                        <li key={name}>
                          <Icon strokeWidth={1.75} />
                          <span>{name}</span>
                          <b className="num">{n}</b>
                        </li>
                      );
                    })}
                  </ul>
                  <svg className={s.merge} viewBox="0 0 40 120" preserveAspectRatio="none">
                    <path d="M0 20C24 20 16 60 40 60M0 60h40M0 100C24 100 16 60 40 60" />
                  </svg>
                  <p className={s.total}>
                    <b className="num">{capture.total}</b>
                    <span>in one list</span>
                  </p>
                </div>
              </div>

              {/* 4 follow-ups: the week, with the date the next call is due */}
              <div className={s.panel}>
                <p className={s.head}>
                  <b>{reminders.title}</b>
                  <Bell strokeWidth={1.75} />
                </p>
                <ol className={s.week}>
                  {reminders.days.map(([day, date, n], i) => (
                    <li key={day} data-on={i === reminders.marked || undefined}>
                      <i style={{ height: `${(n / busiest) * 100}%` }} />
                      <b className="num">{n}</b>
                      <span>{day}</span>
                      <span className="num">{date}</span>
                    </li>
                  ))}
                </ol>
                <p className={s.due}>
                  <b>{reminders.item[0]}</b>
                  <span>{reminders.item[1]}</span>
                </p>
              </div>

              {/* 5 the quotation, from the price list, with its versions */}
              <div className={s.panel}>
                <p className={s.head}>
                  <b className="num">
                    <FileText strokeWidth={1.75} />
                    {quote.title}
                  </b>
                  <span className={s.versions}>
                    {quote.versions.map(([v], i) => (
                      <i key={v} data-on={i === quote.versions.length - 1 || undefined}>
                        {v.replace("Version ", "v")}
                      </i>
                    ))}
                  </span>
                </p>
                <ul className={s.lines}>
                  {quote.lines.map(([item, price]) => (
                    <li key={item}>
                      <span>{item}</span>
                      <b className="num">{price}</b>
                    </li>
                  ))}
                  <li className={s.sum}>
                    <span>Total</span>
                    <b className="num">{quote.versions[quote.versions.length - 1][1]}</b>
                  </li>
                </ul>
                <p className={s.small}>
                  {quote.note}
                  <br />
                  {quote.versions[0][0]}, kept: <s className="num">{quote.versions[0][1]}</s>
                </p>
              </div>

              {/* 6 the quarter's report, for the team or one person */}
              <div className={s.panel}>
                <p className={s.head}>
                  <b>{reports.title}</b>
                  <span className={s.views}>
                    {reports.views.map((v, i) => (
                      <i key={v} data-on={i === 0 || undefined}>
                        {v}
                      </i>
                    ))}
                  </span>
                </p>
                <div className={s.split}>
                  {reports.rows.map(([k, n]) => (
                    <i key={k} data-k={k} style={{ flexGrow: Number(n) }} />
                  ))}
                </div>
                <dl className={s.rows}>
                  {reports.rows.map(([k, n, v]) => (
                    <div key={k} data-k={k}>
                      <dt>{k}</dt>
                      <dd className="num">{n}</dd>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className={s.small}>{quarter} enquiries</p>
              </div>
            </div>
          </div>
          <dl className={s.list}>
            {items.map(([name, line], i) => (
              <div key={name} data-read data-on={(started && i === open) || undefined}>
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
