import { Icon, type IconName } from "./Icon";
import k from "./kit.module.css";

/**
 * The mock kit (DESIGN law 11). Every scene on the site is assembled from these parts.
 * A scene never invents its own parts: add them here first.
 * States (hover, selected, pressed, open) are props, not pointer states (law 19).
 */

const on = (v?: boolean) => (v ? "" : undefined);

export function Win({ children, plain = false, side = 208 }: { children: React.ReactNode; plain?: boolean; side?: number }) {
  return (
    <div className={k.win} data-plain={on(plain)} style={{ "--side": `${side}px` } as React.CSSProperties}>
      {children}
    </div>
  );
}

export function Side({ org, children }: { org: string; children: React.ReactNode }) {
  return (
    <aside className={k.side}>
      <div className={k.org}>
        <span className={k.orgMark}>{org[0]}</span>
        {org}
      </div>
      {children}
    </aside>
  );
}

export const SideLabel = ({ children }: { children: React.ReactNode }) => <div className={k.sideLabel}>{children}</div>;

export function SideItem({ icon, label, count, active }: { icon: IconName; label: string; count?: number | string; active?: boolean }) {
  return (
    <div className={k.item} data-on={on(active)}>
      <Icon name={icon} />
      <span>{label}</span>
      {count !== undefined && <span className={k.count}>{count}</span>}
    </div>
  );
}

export const Main = ({ children }: { children: React.ReactNode }) => <div className={k.main}>{children}</div>;

export function Bar({ trail, search = "Search" }: { trail: string[]; search?: string | false }) {
  return (
    <div className={k.bar}>
      {trail.map((t, i) => (
        <span key={t} style={{ display: "contents" }}>
          {i > 0 && <span className={k.sep}>/</span>}
          {i === trail.length - 1 ? <b>{t}</b> : <span>{t}</span>}
        </span>
      ))}
      {search && (
        <div className={k.search}>
          <Icon name="search" size={14} />
          {search}
          <span className={k.kbd}>Ctrl K</span>
        </div>
      )}
    </div>
  );
}

/** Main area with an optional record panel on the right (width in px; 0 hides it). */
export function Body({ panel = 0, children }: { panel?: number; children: React.ReactNode }) {
  return (
    <div className={k.body} style={{ "--panel": `${panel}px` } as React.CSSProperties}>
      {children}
    </div>
  );
}

export const Pad = ({ children }: { children: React.ReactNode }) => <div className={k.pad}>{children}</div>;

export const Stats = ({ children }: { children: React.ReactNode }) => <div className={k.stats}>{children}</div>;

export function Stat({ label, value, changed }: { label: string; value: string | number; changed?: boolean }) {
  return (
    <div className={k.stat}>
      <span>{label}</span>
      <b data-new={on(changed)}>{value}</b>
    </div>
  );
}

export function Table({ cols, head, children }: { cols: string[]; head: string[]; children: React.ReactNode }) {
  return (
    <table className={k.tbl}>
      <colgroup>
        {cols.map((w, i) => (
          <col key={i} style={{ width: w }} />
        ))}
      </colgroup>
      <thead>
        <tr>
          {head.map((h, i) => (
            <th key={h} style={h === "Amount" ? { textAlign: "right" } : undefined} data-i={i}>
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  );
}

export function Row({ children, hover, selected, enter, cur }: { children: React.ReactNode; hover?: boolean; selected?: boolean; enter?: boolean; cur?: string }) {
  return (
    <tr data-hover={on(hover)} data-on={on(selected)} data-enter={on(enter)} data-cur={cur}>
      {children}
    </tr>
  );
}

export const Id = ({ children }: { children: React.ReactNode }) => <td className={k.id}>{children}</td>;
export const Amt = ({ children }: { children: React.ReactNode }) => <td className={k.amt}>{children}</td>;

export function Cell({ title, sub }: { title: string; sub?: string }) {
  return (
    <td>
      <span className={k.strong}>{title}</span>
      {sub && <span className={k.sub}>{sub}</span>}
    </td>
  );
}

export function Who({ name, initials }: { name: string; initials: string }) {
  return (
    <span className={k.who}>
      <span className={k.av}>{initials}</span>
      {name}
    </span>
  );
}

export type StatusKind = "idle" | "wait" | "done" | "stop" | "new";
/** `new` is the cyan state: the change StraViTech's system makes (law 7). */
export const Status = ({ kind = "idle", children }: { kind?: StatusKind; children: React.ReactNode }) => (
  <span className={k.status} data-s={kind}>
    {children}
  </span>
);

export function Panel({ open, title, children }: { open: boolean; title: string; children: React.ReactNode }) {
  return (
    <aside className={k.panel} data-open={on(open)}>
      <div className={k.panelTitle}>{title}</div>
      {children}
    </aside>
  );
}

export function Facts({ rows }: { rows: [string, string][] }) {
  return (
    <dl className={k.kv}>
      {rows.map(([a, b]) => (
        <div key={a} style={{ display: "contents" }}>
          <dt>{a}</dt>
          <dd>{b}</dd>
        </div>
      ))}
    </dl>
  );
}

export const Rule = () => <div className={k.rule} />;
export const Label = ({ children }: { children: React.ReactNode }) => <div className={k.label}>{children}</div>;

export const Route = ({ children }: { children: React.ReactNode }) => <div className={k.route}>{children}</div>;

export function Hop({ state, title, note }: { state: "done" | "now" | "next" | "new" | "skip"; title: string; note: string }) {
  return (
    <div className={k.hop} data-s={state}>
      <div className={k.pip}>{(state === "done" || state === "new") && <Icon name="check" size={11} />}</div>
      <div>
        <b>{title}</b>
        <span>{note}</span>
      </div>
    </div>
  );
}

export const Actions = ({ children }: { children: React.ReactNode }) => <div className={k.acts}>{children}</div>;

export function KBtn({ children, primary, hover, press, off, cur }: { children: React.ReactNode; primary?: boolean; hover?: boolean; press?: boolean; off?: boolean; cur?: string }) {
  return (
    <span className={k.kbtn} data-primary={on(primary)} data-hover={on(hover)} data-press={on(press)} data-off={on(off)} data-cur={cur}>
      {children}
    </span>
  );
}

export function Toast({ open, icon = "check", title, note }: { open: boolean; icon?: IconName; title: string; note?: string }) {
  return (
    <div className={k.toast} data-open={on(open)}>
      <Icon name={icon} />
      {title}
      {note && <span>{note}</span>}
    </div>
  );
}
