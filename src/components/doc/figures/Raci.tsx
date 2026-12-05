"use client";

import { useEffect, useRef, useState } from "react";
import s from "./figures.module.css";

const roles = ["Requester", "Department head", "Purchase", "Finance", "Stores", "Director"] as const;
type Role = (typeof roles)[number];
type Mark = "A/R" | "R" | "A" | "C" | "I";

/** A purchase, from the request to the payment. One A in every row. */
const rows: [string, Partial<Record<Role, Mark>>][] = [
  ["Raise the purchase request", { Requester: "A/R", "Department head": "I" }],
  ["Check it against the budget", { Finance: "A/R", "Department head": "C" }],
  ["Approve within the department limit", { "Department head": "A/R", Requester: "I", Finance: "I" }],
  ["Approve above the limit", { Director: "A/R", "Department head": "C", Finance: "C" }],
  ["Compare quotations, choose the supplier", { Purchase: "A/R", Requester: "C", "Department head": "C" }],
  ["Place the order", { Purchase: "A/R", Finance: "I", Requester: "I" }],
  ["Receive and check the goods", { Stores: "A/R", Requester: "C", Purchase: "I" }],
  ["Pay the supplier", { Finance: "A/R", Purchase: "I" }],
];

const says = (role: Role) => {
  const marks = rows.map(([, m]) => m[role]).filter(Boolean) as Mark[];
  const n = (k: string) => marks.filter((m) => m.includes(k)).length;
  const part = (k: number, one: string, many: string) => (k ? `${k} ${k === 1 ? one : many}` : null);
  const bits = [part(n("A"), "activity it owns", "activities it owns"), part(n("C"), "where it is consulted", "where it is consulted"), part(n("I"), "it is told about", "it is told about")].filter(Boolean);
  return `${role}: ${bits.join(" · ")}.`;
};

export function Raci() {
  const ref = useRef<HTMLElement>(null);
  const [role, setRole] = useState<Role>("Department head");
  useEffect(() => void (ref.current!.dataset.js = ""), []);
  return (
    <figure ref={ref} className={`${s.fig} ${s.raci}`}>
      <div className={s.bar}>
        <figcaption>RACI matrix for a purchase</figcaption>
      </div>
      <div className={s.roles} role="group" aria-label="Pick a role">
        {roles.map((r) => (
          <button key={r} type="button" aria-pressed={r === role} onClick={() => setRole(r)}>
            {r}
          </button>
        ))}
      </div>
      <div className={s.matrixWrap}>
        <table className={s.matrix}>
          <thead>
            <tr>
              <th scope="col">Activity</th>
              {roles.map((r) => (
                <th key={r} scope="col" data-on={r === role || undefined}>
                  {r}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([act, m]) => (
              <tr key={act}>
                <th scope="row">{act}</th>
                {roles.map((r) => (
                  <td key={r} data-on={r === role || undefined} data-mark={m[r]?.includes("A") ? "a" : m[r] ? "x" : undefined}>
                    {m[r] ?? ""}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.verdict} aria-live="polite">
        {says(role)}
      </p>
    </figure>
  );
}
