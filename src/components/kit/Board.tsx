import { rupees } from "./App";
import b from "./board.module.css";

export type Deal = { id: string; what: string; who: string; value: number; next: string; due?: boolean };

/** A pipeline: deals in columns, each column with its count and value. A deal that changes column travels there. */
export function Board({ cols, deals, open }: { cols: string[]; deals: Record<string, Deal[]>; open?: string }) {
  const cards = cols.flatMap((c, col) => deals[c].map((d, row) => ({ ...d, col, row })));
  return (
    <div className={b.board} style={{ "--cols": cols.length } as React.CSSProperties}>
      {cols.map((c) => (
        <div key={c}>
          <b>{c}</b> {deals[c].length}
          <span>{rupees(deals[c].reduce((n, d) => n + d.value, 0))}</span>
        </div>
      ))}
      {/* a fixed order in the page, so a card that moves is the same element and can travel */}
      {cards
        .sort((x, y) => x.id.localeCompare(y.id))
        .map((d) => (
          <article key={d.id} data-on={d.id === open || undefined} style={{ "--col": d.col, "--row": d.row } as React.CSSProperties}>
            <b>{d.what}</b>
            <span>{d.who}</span>
            <footer>
              <b>{rupees(d.value)}</b>
              <span data-due={d.due || undefined}>{d.next}</span>
            </footer>
          </article>
        ))}
    </div>
  );
}
