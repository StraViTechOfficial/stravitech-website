import { Icon, type IconName } from "./Icon";
import k from "./kit.module.css";

/**
 * The mock kit (DESIGN law 11). Every scene on the site is assembled from these parts.
 * A scene never invents its own parts: add them here first.
 * States (hover, selected, pressed, open) are props, not pointer states (law 19).
 */

const on = (v?: boolean) => (v ? "" : undefined);

/** `flush` drops the window's own edge when the page already frames it. */
export function Win({ children, plain = false, flush, side = 208 }: { children: React.ReactNode; plain?: boolean; flush?: boolean; side?: number }) {
  return (
    <div className={k.win} data-plain={on(plain)} data-flush={on(flush)} style={{ "--side": `${side}px` } as React.CSSProperties}>
      {children}
    </div>
  );
}

/** `logo` is an image file that replaces the initial. */
export function Side({ org, logo, children }: { org: string; logo?: string; children: React.ReactNode }) {
  return (
    <aside className={k.side}>
      <div className={k.org}>
        {logo ? (
          // eslint-disable-next-line @next/next/no-img-element -- a small, pre-sized file
          <img src={logo} alt="" width={28} height={28} className={k.orgLogo} />
        ) : (
          <span className={k.orgMark}>{org[0]}</span>
        )}
        {org}
      </div>
      {children}
    </aside>
  );
}

export const SideLabel = ({ children }: { children: React.ReactNode }) => <div className={k.sideLabel}>{children}</div>;

export function SideItem({ icon, label, count, active, hover, cur }: { icon: IconName; label: string; count?: number | string; active?: boolean; hover?: boolean; cur?: string }) {
  return (
    <div className={k.item} data-on={on(active)} data-hover={on(hover)} data-cur={cur}>
      <Icon name={icon} />
      <span>{label}</span>
      {count !== undefined && <span className={k.count}>{count}</span>}
    </div>
  );
}

export const Main = ({ children }: { children: React.ReactNode }) => <div className={k.main}>{children}</div>;

/** `query` is text typed into the search field; it replaces the placeholder. */
export function Bar({ trail, search = "Search", query, cur, end }: { trail: string[]; search?: string | false; query?: string; cur?: string; end?: React.ReactNode }) {
  return (
    <div className={k.bar}>
      {trail.map((t, i) => (
        <span key={t} style={{ display: "contents" }}>
          {i > 0 && <span className={k.sep}>/</span>}
          {i === trail.length - 1 ? <b>{t}</b> : <span>{t}</span>}
        </span>
      ))}
      {search && (
        <div className={k.search} data-typed={on(!!query)} data-cur={cur}>
          <Icon name="search" size={14} />
          <span>{query || search}</span>
          {!query && <span className={k.kbd}>Ctrl K</span>}
        </div>
      )}
      {end}
    </div>
  );
}

/** Notifications and the signed-in role, at the end of a toolbar. */
export const Tray = ({ count, me }: { count?: number; me: string }) => (
  <span className={k.tray}>
    <span className={k.bell}>
      <Icon name="bell" size={15} />
      {count && <i>{count}</i>}
    </span>
    <span className={k.av}>{me}</span>
  </span>
);

/** Who is signed in, at the foot of a sidebar. */
export const Me = ({ role, note, mark }: { role: string; note: string; mark: string }) => (
  <div className={k.me}>
    <span className={k.av}>{mark}</span>
    <span>
      <b>{role}</b>
      {note}
    </span>
  </div>
);

/** A record's title row: what it is, its state, and the buttons that act on it. */
export const Head = ({ title, state, children }: { title: string; state?: React.ReactNode; children?: React.ReactNode }) => (
  <div className={k.head}>
    <div>
      <b>{title}</b>
      {state}
    </div>
    {children}
  </div>
);

/** List filters with their counts. */
export const Filters = ({ items, active }: { items: [string, number | string][]; active: number }) => (
  <div className={k.filters}>
    {items.map(([label, n], i) => (
      <span key={label} data-on={on(i === active)}>
        {label}
        <em>{n}</em>
      </span>
    ))}
  </div>
);

/** Attached files, on one line. */
export const Files = ({ names }: { names: string[] }) => (
  <div className={k.filesRow}>
    {names.map((n) => (
      <span key={n}>
        <Icon name="file" size={13} />
        {n}
      </span>
    ))}
  </div>
);

/** A business document as it prints: white paper, real lines, a total. */
export function Paper({ kind, no, facts, rows, total, note }: { kind: string; no: string; facts: [string, string][]; rows: [string, string, string][]; total: string; note: string }) {
  return (
    <div className={k.paper}>
      <div className={k.paperHead}>
        <b>Your business</b>
        <span>
          <b>{kind}</b>
          {no}
        </span>
      </div>
      <dl>
        {facts.map(([a, b]) => (
          <div key={a}>
            <dt>{a}</dt>
            <dd>{b}</dd>
          </div>
        ))}
      </dl>
      <div className={k.paperRows}>
        <span>Item</span>
        <span>Qty</span>
        <span>Amount</span>
        {rows.map((r) => r.map((c, i) => <span key={r[0] + i}>{c}</span>))}
        <b>Total</b>
        <b />
        <b>{total}</b>
      </div>
      <p>{note}</p>
    </div>
  );
}

/** A dimensioned drawing sheet: front and side view of an enclosure, with its title block. */
export const Plan = ({ no, version }: { no: string; version: string }) => (
  <svg className={k.plan} viewBox="0 0 272 250" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
    <path d="M8 8h256v234H8z" />
    <path strokeWidth="1.4" d="M40 44h96v140H40zM178 44h46v140h-46z" />
    <path strokeWidth="0.7" d="M47 51h82v126H47zM54 60h30v16H54zM92 60h30v16H92zM54 88h68v30H54zM62 88v30M70 88v30M78 88v30M86 88v30M94 88v30M102 88v30M110 88v30M121 138v16M185 51h32v126h-32zM185 84h32M185 118h32" />
    <path strokeWidth="0.5" d="M40 38V24M136 38V24M40 28h96M178 38V24M224 38V24M178 28h46M34 44H20M34 184H20M24 44v140" />
    <path strokeWidth="0.5" strokeDasharray="8 3 2 3" d="M88 38v152M201 38v152" />
    <path d="M144 206h120M144 206v36M204 206v36M144 224h120" />
    <g stroke="none">
      <text x="88" y="22" textAnchor="middle">800</text>
      <text x="201" y="22" textAnchor="middle">400</text>
      <text x="18" y="114" textAnchor="middle" transform="rotate(-90 18 114)">1200</text>
      <text x="150" y="218">{no}</text>
      <text x="210" y="218">{version}</text>
      <text x="150" y="236">Scale 1:10</text>
      <text x="210" y="236">Approved</text>
    </g>
  </svg>
);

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

export function Table({ cols, head, tight, children }: { cols: string[]; head: string[]; tight?: boolean; children: React.ReactNode }) {
  return (
    <table className={k.tbl} data-tight={on(tight)}>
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

export function Row({ children, hover, selected, enter, sum, cur }: { children: React.ReactNode; sum?: boolean; hover?: boolean; selected?: boolean; enter?: boolean; cur?: string }) {
  return (
    <tr data-hover={on(hover)} data-on={on(selected)} data-enter={on(enter)} data-sum={on(sum)} data-cur={cur}>
      {children}
    </tr>
  );
}

export const Id = ({ children }: { children: React.ReactNode }) => <td className={k.id}>{children}</td>;
export const Amt = ({ children }: { children: React.ReactNode }) => <td className={k.amt}>{children}</td>;

export function Cell({ title, sub }: { title: string; sub?: React.ReactNode }) {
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

/** A short list of label and state, for a record panel. */
export function Lines({ rows }: { rows: { label: string; state: React.ReactNode; show?: boolean }[] }) {
  return (
    <div className={k.lines}>
      {rows.map((r) => (
        <div key={r.label} data-show={on(r.show ?? true)}>
          <span>{r.label}</span>
          {r.state}
        </div>
      ))}
    </div>
  );
}
