"use client";

import { useEffect, useRef, useState } from "react";
import s from "./figures.module.css";

type Step = { text: string; owner: string; mark?: "wait" | "again" | "new" };

/** One supplier invoice from arrival to payment: as it runs today, and as it runs once systemised. */
const before: Step[] = [
  { text: "Invoice arrives on someone's WhatsApp", owner: "Whoever receives it" },
  { text: "Forwarded to accounts", owner: "Sales" },
  { text: "Printed and put in a file", owner: "Accounts" },
  { text: "Owner asked to approve on a call", owner: "Accounts", mark: "wait" },
  { text: "Purchase order searched for in email", owner: "Accounts", mark: "again" },
  { text: "Amounts checked a second time", owner: "Accounts", mark: "again" },
  { text: "Paid when someone remembers", owner: "Accounts", mark: "wait" },
  { text: "Supplier calls to ask if it is paid", owner: "Supplier", mark: "again" },
];
const after: Step[] = [
  { text: "Invoice arrives in one accounts inbox", owner: "Accounts", mark: "new" },
  { text: "Matched to the order and the goods receipt", owner: "Accounts" },
  { text: "Approved within the department's limit", owner: "Department head", mark: "new" },
  { text: "Paid in the weekly payment run", owner: "Accounts", mark: "new" },
  { text: "Supplier told it is paid", owner: "Automatic" },
];
type View = "before" | "after";
const tags = { wait: "Waits", again: "Rework", new: "Changed" };

function List({ steps, view }: { steps: Step[]; view: View }) {
  const waits = steps.filter((x) => x.mark === "wait").length;
  const rework = steps.filter((x) => x.mark === "again").length;
  return (
    <div className={s.view} data-name={view}>
      <p className={s.viewName}>{view === "before" ? "As it runs today" : "Once systemised"}</p>
      <ol className={s.flow}>
        {steps.map((x, i) => (
          <li key={x.text} style={{ "--i": i } as React.CSSProperties}>
            <span className={s.idx}>{String(i + 1).padStart(2, "0")}</span>
            <span className={s.text}>{x.text}</span>
            <span className={s.owner}>{x.owner}</span>
            <span className={`${s.mark} ${x.mark ? s[x.mark] : ""}`}>{x.mark ? tags[x.mark] : ""}</span>
          </li>
        ))}
      </ol>
      <p className={s.sum}>
        {steps.length} steps · {waits ? `${waits} waits` : "no waits"} · {rework ? `${rework} steps of rework` : "one owner for every step"}
      </p>
    </div>
  );
}

export function Invoice() {
  const ref = useRef<HTMLElement>(null);
  const [view, setView] = useState<View>("before");
  useEffect(() => void (ref.current!.dataset.js = ""), []);
  return (
    <figure ref={ref} className={s.fig} data-view={view}>
      <div className={s.bar}>
        <figcaption>One supplier invoice, from arrival to payment</figcaption>
        <div className={s.switch} role="group" aria-label="Show the process">
          {(["before", "after"] as const).map((v) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}>
              {v === "before" ? "Today" : "Systemised"}
            </button>
          ))}
        </div>
      </div>
      <List steps={before} view="before" />
      <List steps={after} view="after" />
    </figure>
  );
}
