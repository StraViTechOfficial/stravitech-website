"use client";

import { Check, CornerDownRight, Plus } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { useReading } from "@/lib/story";
import type { Service } from "../../../../content/services";
import { policyRule as rule } from "../../../../content/services/business-process-automation";
import s from "./rule.module.css";

/** the block that decides whether a person looks first */
const IF = rule.blocks.findIndex(([, kind]) => kind === "If");

/** The six parts of an automation, each adding its block to the rule that handled POL-24871 as it is read. */
export function Rule({ h2, items, topic }: Service["included"] & { topic: string }) {
  const root = useRef<HTMLDivElement>(null);
  const read = useReading(root);
  // without scripts the rule is complete (rule.module.css); with them, blocks not read yet are empty places and the block being read is the change
  const state = (part: number) => (part === read ? "now" : part > read ? "next" : "done");

  return (
    <section className="sec" aria-labelledby="included-title">
      <div className="wrap">
        <h2 id="included-title" className={s.title}>
          {h2}
        </h2>
        <div ref={root} className={s.layout}>
          <div className={s.frame} aria-hidden="true">
            <div className={s.stage} style={{ "--at": read } as React.CSSProperties}>
              <div className={s.head}>
                <b>{rule.name}</b>
                <span className={s.on}>
                  <i />
                  {rule.on}
                </span>
              </div>
              <ol className={s.blocks}>
                {rule.blocks.map(([part, kind, what, setting, result]) => (
                  <li key={what} className={s.block} data-s={state(part)} data-if={part === IF || undefined}>
                    <span className={s.ghost}>
                      <Plus strokeWidth={1.75} />
                    </span>
                    <div className={s.body}>
                      <span className={s.kind}>{kind}</span>
                      <div className={s.what}>
                        <b>{what}</b>
                        <span>{setting}</span>
                      </div>
                      <span className={`num ${s.result}`}>
                        <Check strokeWidth={2.5} />
                        {result}
                      </span>
                    </div>
                    {part === IF && (
                      <div className={s.branch}>
                        <CornerDownRight strokeWidth={1.75} />
                        <span>{rule.held}</span>
                      </div>
                    )}
                  </li>
                ))}
              </ol>
              <p className={`num ${s.run}`}>{rule.run}</p>
            </div>
          </div>
          <dl className={s.list}>
            {items.map(([name, line], i) => (
              <div key={name} data-read data-on={i === read || undefined}>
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
