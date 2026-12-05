import s from "./shop.module.css";

/** Sara Optics's billing system, part for part as it is: tabs, bill form, printed bill, bill list, reports. */
const on = (v?: boolean) => (v ? "" : undefined);
export const rs = (n: number) => `₹${amt(n)}`;
const amt = (n: number) => n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const tabs = { bill: "New Bill", customers: "Customers", history: "All Bills", reports: "Reports", settings: "Settings" };
export type Tab = keyof typeof tabs;

export function Shop({ name, active, hover, toast, children }: { name: string; active: Tab; hover?: string | null; toast?: string | null; children: React.ReactNode }) {
  return (
    <div className={s.app}>
      <div className={s.top}>
        <svg width="22" height="22" viewBox="0 0 32 32">
          <rect width="32" height="32" rx="6" />
          <path d="M5.3 17a5.2 5.2 0 1 0 10.4 0 5.2 5.2 0 1 0-10.4 0M16.3 17a5.2 5.2 0 1 0 10.4 0 5.2 5.2 0 1 0-10.4 0M14.2 15.8c1-1.4 2.6-1.4 3.6 0" />
        </svg>
        <b>{name}</b>
        {Object.entries(tabs).map(([id, label]) => (
          <span key={id} data-on={on(active === id)} data-hover={on(hover === id)} data-cur={`tab-${id}`}>
            {label}
          </span>
        ))}
      </div>
      <div key={active} className={s.page}>
        {children}
      </div>
      <div className={s.toast} data-open={on(!!toast)}>
        {toast}
      </div>
    </div>
  );
}

export const Card = ({ fill, children }: { fill?: boolean; children: React.ReactNode }) => (
  <div className={s.card} data-fill={on(fill)}>
    {children}
  </div>
);

export const Btn = ({ main, press, cur, children }: { main?: boolean; press?: boolean; cur?: string; children: React.ReactNode }) => (
  <span className={s.btn} data-main={on(main)} data-press={on(press)} data-cur={cur}>
    {children}
  </span>
);

/** A labelled box. `hint` is its grey example text; `off` locks it; `w` is px, and without it the box takes the room left. */
export const Field = ({ label, end, value, hint, w, num, pick, off, focus, cur, children }: { label: string; end?: string; value?: string | number; hint?: string; w?: number; num?: boolean; pick?: boolean; off?: boolean; focus?: boolean; cur?: string; children?: React.ReactNode }) => (
  <div className={s.field} style={w ? { width: w } : { flex: 1 }}>
    <small>
      {label}
      {end && <u>{end}</u>}
    </small>
    <span data-set={on(value !== undefined && value !== "")} data-num={on(num)} data-pick={on(pick)} data-off={on(off)} data-focus={on(focus)} data-cur={cur}>
      {value || hint}
    </span>
    {children}
  </div>
);

/** The list that opens under a field. */
export const Options = ({ rows, active, cur }: { rows: string[]; active: number; cur?: string }) => (
  <div className={s.options}>
    {rows.map((r, i) => (
      <div key={r} data-on={on(i === active)} data-cur={i === 1 ? cur : undefined}>
        {r}
      </div>
    ))}
  </div>
);

export const Row = ({ children }: { children: React.ReactNode }) => <div className={s.row}>{children}</div>;

/* ---------- a bill ---------- */
export type Line = { item: string; eye?: "R" | "L"; power?: [string, string, string]; qty: number; rate: number; off?: number };
export const lineTotal = (l: Line) => l.qty * l.rate - (l.off ?? 0);

const heads = ["Sr", "Item", "Eye", "Sp", "Cy", "Axis", "Add", "Qty", "Rate", "Dis", "Amt"];
/** Bill lines, as they are entered and as the bill prints them. */
export const Lines = ({ lines, print }: { lines: Line[]; print?: boolean }) => (
  <table className={print ? s.printed : s.lines}>
    <thead>
      <tr>
        {heads.map((h) => (
          <th key={h}>{h}</th>
        ))}
        {!print && <th />}
      </tr>
    </thead>
    <tbody>
      {lines.map((l, n) => (
        <tr key={n}>
          <td>{n + 1}</td>
          <td>{l.item}</td>
          <td>{l.eye ? <i>{l.eye}</i> : print && "–"}</td>
          {[0, 1, 2, 3].map((p) => (
            <td key={p}>{l.power?.[p] ?? (print && "–")}</td>
          ))}
          <td>{l.qty}</td>
          <td>{amt(l.rate)}</td>
          <td>{amt(l.off ?? 0)}</td>
          <td>{amt(lineTotal(l))}</td>
          {!print && (
            <td>
              <em>✎</em>
              <em>✕</em>
            </td>
          )}
        </tr>
      ))}
      {!lines.length && (
        <tr>
          <td colSpan={12} className={s.none}>
            No items yet — add from the form above.
          </td>
        </tr>
      )}
    </tbody>
  </table>
);

/** The foot of the bill form: what the customer owes on the left, the bill's total on the right. */
export const Totals = ({ old, total, paid, typed, focus }: { old: number; total: number; paid: number; typed: string; focus: boolean }) => (
  <div className={s.totals}>
    <dl>
      <dt>Old Dues</dt>
      <dd>{rs(old)}</dd>
      <dt>Current Bill</dt>
      <dd>{rs(total)}</dd>
      <dt>Paid now</dt>
      <dd>
        ₹
        <span data-focus={on(focus)} data-cur="paid">
          {typed || 0}
        </span>
        <Btn>Full</Btn>
      </dd>
      <dt>Total Dues</dt>
      <dd>{rs(old + total - paid)}</dd>
    </dl>
    <dl>
      <dt>Total</dt>
      <dd>{rs(total)}</dd>
      <dt>Packaging &amp; other</dt>
      <dd>
        <span>0</span>
      </dd>
      <dt>Grand Total</dt>
      <dd>{rs(total)}</dd>
    </dl>
  </div>
);

/** The bill as it prints, in the app's preview window. */
export function Preview({ shop, place, customer, phone, facts, lines, old, paid, press }: { shop: string; place: string; customer: string; phone: string; facts: string[]; lines: Line[]; old: number; paid: number; press: boolean }) {
  const total = lines.reduce((n, l) => n + lineTotal(l), 0);
  return (
    <div className={s.veil}>
      <div className={s.dialog}>
        <h5>Bill Preview</h5>
        <div className={s.desk}>
          <div className={s.sheet}>
            <header>
              <div>
                <small>Customer</small>
                <b>{customer}</b>
                Ph: {phone}
              </div>
              <div>
                <strong>{shop}</strong>
                {place}
              </div>
              <div>
                {facts.map((f, i) => (i < 2 ? <b key={f}>{f}</b> : <span key={f}>{f}</span>))}
              </div>
            </header>
            <Lines print lines={lines} />
            <footer>
              <div>
                <span>Old Dues: {rs(old)}</span>
                <span>Current Bill: {rs(total)}</span>
                <span>Paid Now: {rs(paid)}</span>
                <b>Total Dues: {rs(old + total - paid)}</b>
              </div>
              <dl>
                <dt>Total</dt>
                <dd>{rs(total)}</dd>
                <dt>Packaging &amp; other</dt>
                <dd>{rs(0)}</dd>
                <dt>Grand Total</dt>
                <dd>{rs(total)}</dd>
              </dl>
            </footer>
            <div className={s.sign}>
              <span>Customer Signature</span>
              <span>Authorised Signatory</span>
            </div>
          </div>
        </div>
        <div className={s.foot}>
          <Btn>Close</Btn>
          <Btn main cur="print" press={press}>
            Finish &amp; Print
          </Btn>
        </div>
      </div>
    </div>
  );
}

/* ---------- lists and reports ---------- */
/** A plain table. The first `left` columns read from the left, the rest are amounts; `links` are the actions on every row. */
export const Table = ({ head, rows, left = 1, links = [], fresh }: { head: string[]; rows: (string | number)[][]; left?: number; links?: string[]; fresh?: boolean }) => (
  <table className={s.table} data-fresh={on(fresh)} data-links={on(!!links.length)}>
    <thead>
      <tr>
        {head.map((h, i) => (
          <th key={h} data-num={on(i >= left)}>
            {h}
          </th>
        ))}
        {!!links.length && <th />}
      </tr>
    </thead>
    <tbody>
      {rows.map((r) => (
        <tr key={r[0]}>
          {r.map((c, i) => (
            <td key={i} data-num={on(i >= left)}>
              {c}
            </td>
          ))}
          {!!links.length && (
            <td data-num="">
              {links.map((l) => (
                <a key={l}>{l}</a>
              ))}
            </td>
          )}
        </tr>
      ))}
    </tbody>
  </table>
);

export const Search = ({ children }: { children: string }) => <div className={s.search}>{children}</div>;

export const Period = ({ options, active, note }: { options: string[]; active: string; note: string }) => (
  <div className={s.period}>
    <div>
      {options.map((o) => (
        <span key={o} data-on={on(o === active)}>
          {o}
        </span>
      ))}
    </div>
    <small>{note}</small>
    <Btn>Download</Btn>
  </div>
);

export const Stats = ({ items }: { items: [string, string, ("paid" | "due")?][] }) => (
  <div className={s.stats}>
    {items.map(([label, value, tone]) => (
      <div key={label} data-tone={tone}>
        <b>{value}</b>
        {label}
      </div>
    ))}
  </div>
);

export const Reports = ({ children }: { children: React.ReactNode }) => <div className={s.reports}>{children}</div>;
export const Report = ({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) => (
  <section>
    <h5>
      {title} {note && <small>{note}</small>}
    </h5>
    {children}
  </section>
);
