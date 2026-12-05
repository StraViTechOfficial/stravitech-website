"use client";

import { Bell, Check, Smartphone, User, X } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { useReading } from "@/lib/story";
import type { Service } from "../../../../content/services";
import { oneRequest as r } from "../../../../content/services/approval-workflow-system";
import s from "./anatomy.module.css";

/** The six parts of the system, each found on one request. The part being read lights up. */
export function Anatomy({ h2, items, topic }: Service["included"] & { topic: string }) {
  const root = useRef<HTMLDivElement>(null);
  const open = useReading(root);
  const part = (i: number) => ({ className: s.part, "data-on": i === open || undefined });
  return (
    <section className="sec" aria-labelledby="included-title">
      <div className="wrap">
        <h2 id="included-title" className={s.title}>
          {h2}
        </h2>
        <div ref={root} className={s.anatomy}>
          <div className={s.frame} aria-hidden="true">
            <div className={s.request} data-reading={open}>
              <div {...part(4)}>
                <div className={s.tabs}>
                  {r.tabs.map((t, i) => (
                    <span key={t} data-on={i === 0 || undefined}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className={s.top}>
                <span>
                  <b className="num">{r.id}</b> {r.title}
                </span>
                <b className="num">{r.amount}</b>
              </div>
              <div {...part(0)}>
                <dl className={s.fields}>
                  {r.fields.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div {...part(1)}>
                <ol className={s.route}>
                  {r.route.map((who, i) => (
                    <li key={who} data-done={i < 2 || undefined}>
                      <i>{i < 2 ? <Check strokeWidth={2.5} /> : null}</i>
                      {who}
                    </li>
                  ))}
                </ol>
              </div>
              <div {...part(2)}>
                <div className={s.cover}>
                  <span>
                    <Bell strokeWidth={1.75} />
                    {r.reminder}
                  </span>
                  <span>
                    <User strokeWidth={1.75} />
                    {r.standIn}
                  </span>
                </div>
              </div>
              <div {...part(3)}>
                <div className={s.actions}>
                  <i>
                    <X strokeWidth={2} />
                    {r.decline}
                  </i>
                  <i data-main="">
                    <Check strokeWidth={2} />
                    {r.approve}
                  </i>
                  <span>
                    <Smartphone strokeWidth={1.75} />
                    {r.phone}
                  </span>
                </div>
              </div>
              <div {...part(5)}>
                <ul className={s.history}>
                  {r.history.map(([who, what, when]) => (
                    <li key={who} data-wait={what.startsWith("Waiting") || undefined}>
                      <i />
                      <b>{who}</b>
                      <span>{what}</span>
                      <span className="num">{when}</span>
                    </li>
                  ))}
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
