import m from "./mac.module.css";

/** A client's desktop app in a Mac window, in its light theme. Kit parts inside it take the light colours. `accent` is the brand colour token. `w` and `h` are px; it fills the canvas without them. */
export const MacWindow = ({ w, h, accent = "--app-ink", children }: { w?: number; h?: number; accent?: string; children: React.ReactNode }) => (
  <div className={m.mac} style={{ width: w ?? "100%", height: h ?? "100%", "--mark": `var(${accent})` } as React.CSSProperties}>
    <div className={m.lights}>
      <i />
      <i />
      <i />
    </div>
    <div className={m.inner}>{children}</div>
  </div>
);

/** One page of an app; it fades in when the app moves to it. */
export const Page = ({ title, note, tools, children }: { title: string; note?: string; tools?: React.ReactNode; children: React.ReactNode }) => (
  <div className={m.page}>
    <header>
      <div>
        <b>{title}</b>
        {note}
      </div>
      {tools}
    </header>
    {children}
  </div>
);

/** Headline numbers in one ruled row, each with what it compares to. */
export const Figures = ({ items }: { items: { label: string; value: string | number; note: string }[] }) => (
  <div className={m.figures}>
    {items.map((f) => (
      <div key={f.label}>
        {f.label}
        <b key={f.value}>{f.value}</b>
        <small>{f.note}</small>
      </div>
    ))}
  </div>
);

export const Split = ({ cols, children }: { cols: string; children: React.ReactNode }) => (
  <div className={m.split} style={{ gridTemplateColumns: cols }}>
    {children}
  </div>
);

export const Block = ({ title, end, children }: { title: string; end?: React.ReactNode; children: React.ReactNode }) => (
  <section className={m.block}>
    <h4>
      {title}
      {end}
    </h4>
    {children}
  </section>
);

/** Two counts per day, side by side, on one scale. */
export function DayBars({ days, max, names }: { days: [string, number, number][]; max: number; names: [string, string] }) {
  return (
    <>
      <div className={m.key}>
        {names.map((n) => (
          <span key={n}>{n}</span>
        ))}
      </div>
      <div className={m.days}>
        {days.map(([day, a, b]) => (
          <div key={day}>
            <span style={{ "--v": a / max } as React.CSSProperties} />
            <span style={{ "--v": b / max } as React.CSSProperties} />
            <small>{day}</small>
          </div>
        ))}
      </div>
    </>
  );
}

/** Ranked amounts with their values; the first stands out. */
export function Bars({ rows, strong }: { rows: [string, number][]; strong?: boolean }) {
  const max = Math.max(...rows.map((r) => r[1]));
  return (
    <div className={m.bars} data-strong={strong || undefined}>
      {rows.map(([label, n]) => (
        <div key={label}>
          {label}
          <b>{n}</b>
          <span style={{ "--v": n / max } as React.CSSProperties} />
        </div>
      ))}
    </div>
  );
}
