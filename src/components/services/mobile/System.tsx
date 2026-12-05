"use client";

import { Bell, Check } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { useReading } from "@/lib/story";
import type { Service } from "../../../../content/services";
import { appSystem as sys } from "../../../../content/services/mobile-app-development";
import s from "./system.module.css";

type Rows = readonly (readonly [string, string])[];

/** One door into the system: a title, the message it has just received, and what it shows */
const Node = ({ name, part, title, note, rows }: { name: string; part: number; title: string; note?: string; rows: Rows }) => (
  <div className={`${s.node} ${s[name]}`} data-p={part}>
    <p className={s.name}>{title}</p>
    {note && (
      <p className={s.note} data-p="3">
        <Bell strokeWidth={1.75} />
        {note}
      </p>
    )}
    <dl>
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  </div>
);

/** The lines between the doors and the shared records, drawn on the 600 × 516 stage; each belongs to the part it shows */
const LINKS: [number, string][] = [
  [5, "M92 44V84M288 44V84"],
  [0, "M92 256V276H150V296"],
  [1, "M288 256V276H230V296"],
  [2, "M280 348H512V288"],
  [4, "M190 400V429H114V458M190 429H270V458"],
];

/** The app and everything around it: two apps, the admin panel, the messages, the connections and the store release, lit as each is read. */
export function System({ h2, items, topic }: Service["included"] & { topic: string }) {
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
            {/* without scripts every part is in place; with them, parts not read yet wait and the one being read is the change (system.module.css) */}
            <div className={s.stage} data-at={open}>
              <svg className={s.links} viewBox="0 0 600 516">
                {LINKS.map(([part, d]) => (
                  <path key={d} d={d} data-p={part} />
                ))}
              </svg>

              <ul className={s.stores} data-p="5">
                {sys.stores.map(([store, version]) => (
                  <li key={store}>
                    <b>{store}</b>
                    <span>{version}</span>
                    <em>
                      <Check strokeWidth={2.5} />
                      {sys.live}
                    </em>
                  </li>
                ))}
              </ul>

              <Node name="customer" part={0} {...sys.customer} note={sys.notes.customer} />
              <Node name="team" part={1} {...sys.team} note={sys.notes.team} />
              <Node name="admin" part={2} {...sys.admin} note={sys.notes.admin} />

              <div className={s.record}>
                <p className={s.name}>{sys.record.title}</p>
                <dl>
                  {sys.record.rows.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd className="num">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <ul className={s.systems} data-p="4">
                {sys.systems.map(([name, what]) => (
                  <li key={name}>
                    <b>{name}</b>
                    <span>{what}</span>
                  </li>
                ))}
              </ul>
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
