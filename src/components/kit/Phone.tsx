import { Icon, type IconName } from "./Icon";
import p from "./phone.module.css";

const on = (v?: boolean) => (v ? "" : undefined);

/** A phone standing in front of a window, with one screen showing. `turn` faces it to the reader while it is in use. */
export function Phone({ turn, screen, children }: { turn: boolean; screen: number; children: React.ReactNode[] }) {
  return (
    <div className={p.phone} data-turn={on(turn)}>
      {[1, 2, 3, 4, 5].map((z) => (
        <i key={z} style={{ "--z": z } as React.CSSProperties} />
      ))}
      <div className={p.screen}>
        {children.map((c, i) => (
          <div key={i} className={p.view} data-on={on(i === screen)} data-past={on(i < screen)}>
            {c}
          </div>
        ))}
        <div className={p.status}>
          9:41
          <u />
          <svg width="46" height="11" viewBox="0 0 46 11" fill="currentColor">
            <path d="M0 7h2.4v4H0zM3.7 5h2.4v6H3.7zM7.4 2.6h2.4V11H7.4zM11.1 0h2.4v11h-2.4z" />
            <rect x="22.5" y=".5" width="20" height="10" rx="3" fill="none" stroke="currentColor" opacity=".45" />
            <path d="M24 3.5A1.5 1.5 0 0 1 25.500 2h12A1.500 1.500 0 0 1 39 3.500v4A1.500 1.500 0 0 1 37.500 9h-12A1.500 1.500 0 0 1 24 7.500zM44 3.700v3.600c.8-.3 1.300-1 1.300-1.800S44.800 4 44 3.700z" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export const PhoneHead = ({ title, note, back }: { title: string; note?: string; back?: boolean }) => (
  <div className={p.head}>
    {back && <Icon name="back" size={17} />}
    <div>
      <b>{title}</b>
      {note}
    </div>
    {!back && <Icon name="bell" size={18} />}
  </div>
);

/** Counts on a phone's home page. */
export const Tiles = ({ items }: { items: { icon: IconName; tone: "info" | "wait" | "done" | "stop"; n: number; label: string }[] }) => (
  <div className={p.tiles}>
    {items.map((t) => (
      <div key={t.label} data-tone={t.tone}>
        <Icon name={t.icon} size={15} />
        <b>{t.n}</b>
        <span>{t.label}</span>
      </div>
    ))}
  </div>
);

export const PhoneCard = ({ title, show = true, children }: { title?: string; show?: boolean; children: React.ReactNode }) => (
  <div className={p.card} data-show={on(show)}>
    {title && <b>{title}</b>}
    {children}
  </div>
);

export type Tone = "info" | "wait" | "done";
export const Pill = ({ tone, children }: { tone: Tone; children: React.ReactNode }) => (
  <span className={p.pill} data-tone={tone}>
    {children}
  </span>
);

export const Recent = ({ rows }: { rows: { no: string; what: string; tone: Tone; state: string }[] }) => (
  <div className={p.recent}>
    {rows.map((r) => (
      <div key={r.no}>
        <span>
          <b>{r.no}</b>
          {r.what}
        </span>
        <Pill tone={r.tone}>{r.state}</Pill>
      </div>
    ))}
  </div>
);

/** The bottom menu and the round button above it. */
export const Tabs = ({ items, press }: { items: [IconName, string][]; press?: boolean }) => (
  <>
    <div className={p.plus} data-press={on(press)}>
      <Icon name="plus" size={22} />
    </div>
    <div className={p.tabs}>
      {items.map(([icon, label], i) => (
        <span key={label} data-on={on(i === 0)}>
          <Icon name={icon} size={18} />
          {label}
        </span>
      ))}
    </div>
  </>
);

export const Field = ({ label, value, tall }: { label: string; value?: string; tall?: boolean }) => (
  <div className={p.field}>
    {label} <em>*</em>
    <div data-tall={on(tall)} data-set={on(!!value)}>
      {value || (tall ? "" : "Select")}
      {!tall && <Icon name="down" size={13} />}
    </div>
  </div>
);

export const Tap = ({ press, children }: { press?: boolean; children: React.ReactNode }) => (
  <div className={p.tap} data-press={on(press)}>
    {children}
  </div>
);

export const Progress = ({ steps }: { steps: { name: string; done: boolean }[] }) => (
  <ol className={p.progress}>
    {steps.map((s) => (
      <li key={s.name} data-done={on(s.done)}>
        <i>
          <Icon name="check" size={11} />
        </i>
        {s.name}
      </li>
    ))}
  </ol>
);

export const Stars = ({ on: lit }: { on: boolean }) => (
  <div className={p.stars} data-lit={on(lit)}>
    {[0, 1, 2, 3, 4].map((i) => (
      <span key={i} style={{ "--i": i } as React.CSSProperties}>
        <Icon name="star" size={22} />
      </span>
    ))}
  </div>
);
