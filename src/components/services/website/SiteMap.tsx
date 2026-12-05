"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { useReading } from "@/lib/story";
import type { Service } from "../../../../content/services";
import { siteMap as map } from "../../../../content/services/website-design-development";
import s from "./sitemap.module.css";

/** the parts, in the order they are read: page plan, writing, design, development, catalogue, search foundations */
const PLAN = 0;
const WRITING = 1;
const DESIGN = 2;
const BUILD = 3;
const CATALOGUE = 4;
const SEARCH = 5;

type State = "done" | "now" | "next";

const Page = ({ page: [title, line, url], state, top }: { page: readonly [string, string, string]; state: (m: number) => State; top?: boolean }) => (
  <div className={s.node} data-top={top || undefined} data-s={state(PLAN)}>
    <b>{title}</b>
    <span className={s.line} data-s={state(WRITING)}>
      {line}
    </span>
    <code className={s.url} data-s={state(SEARCH)}>
      {url}
    </code>
  </div>
);

/** The six parts of a website, each drawing its layer into one site map as it is read. */
export function SiteMap({ h2, items, topic }: Service["included"] & { topic: string }) {
  const root = useRef<HTMLDivElement>(null);
  const open = useReading(root);
  // without scripts every layer shows (sitemap.module.css); with them, layers not read yet wait and the one being read is the change
  const state = (m: number): State => (m === open ? "now" : m > open ? "next" : "done");
  const [title, line, url] = map.home;

  return (
    <section className="sec" aria-labelledby="included-title">
      <div className="wrap">
        <h2 id="included-title" className={s.title}>
          {h2}
        </h2>
        <div ref={root} className={s.layout}>
          <div className={s.frame} aria-hidden="true">
            <div className={s.stage}>
              <div className={s.head}>
                <b>{map.domain}</b>
                <span>{map.label}</span>
                <code className={s.url} data-s={state(SEARCH)}>
                  {map.addresses}
                </code>
              </div>

              <div className={s.home} data-s={state(PLAN)}>
                <div className={s.shot} data-s={state(DESIGN)}>
                  <i />
                  <i />
                  <span>
                    {[0, 1, 2, 3].map((k) => (
                      <i key={k} />
                    ))}
                  </span>
                </div>
                <div className={s.node}>
                  <b>{title}</b>
                  <span className={s.line} data-s={state(WRITING)}>
                    {line}
                  </span>
                  <code className={s.url} data-s={state(SEARCH)}>
                    {map.domain}
                    {url}
                  </code>
                </div>
              </div>

              <div className={s.cols} data-s={state(PLAN)}>
                {map.sections.map((sec) => (
                  <div key={sec.id} className={s.col} data-col={sec.id}>
                    <Page page={sec.page} state={state} top />
                    <ul>
                      {sec.pages.map((p) => (
                        <li key={p[0]}>
                          <Page page={p} state={state} />
                        </li>
                      ))}
                      {sec.id === "tests" && (
                        <li className={s.catalogue} data-s={state(CATALOGUE)}>
                          <div className={s.node}>
                            <b>{map.catalogue[0]}</b>
                            <span>{map.catalogue[1]}</span>
                            <span className={s.filters}>
                              {map.filters.map((f) => (
                                <i key={f}>{f}</i>
                              ))}
                            </span>
                            <code className={s.url} data-s={state(SEARCH)}>
                              {map.catalogue[2]}
                            </code>
                          </div>
                        </li>
                      )}
                    </ul>
                  </div>
                ))}
              </div>

              <div className={s.checks} data-s={state(BUILD)}>
                {map.checks.map(([k, v]) => (
                  <p key={k}>
                    <Check strokeWidth={2} />
                    <b>{k}</b>
                    <span>{v}</span>
                  </p>
                ))}
              </div>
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
