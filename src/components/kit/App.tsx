import { Icon, type IconName } from "./Icon";
import a from "./app.module.css";

/** Parts for the client apps shown in Client work: a long bill, a counter bill, a deals page. */
const on = (v?: boolean) => (v ? "" : undefined);
export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const Chip = ({ done, children }: { done?: boolean; children: React.ReactNode }) => (
  <span className={a.chip} data-done={on(done)}>
    {children}
  </span>
);

/* ---------- a long business document ---------- */
export type BillLine = { name: string; hsn: string; unit: string; qty: number; rate: number; gst: number };

export function LongBill({ title, no, state, done, action, lines, end, side }: { title: string; no: string; state: string; done?: boolean; action: React.ReactNode; lines: BillLine[]; end: boolean; side: React.ReactNode }) {
  return (
    <div className={a.bill}>
      <div className={a.billHead}>
        <b key={title}>{title}</b>
        <span>{no}</span>
        <Chip done={done}>{state}</Chip>
        <div>{action}</div>
      </div>
      <div className={a.billBody}>
        <div className={a.list}>
          <div className={a.line} data-head="">
            {["No.", "Particulars", "HSN", "Unit", "Qty", "Rate", "Amount", "GST"].map((h) => (
              <span key={h}>{h}</span>
            ))}
          </div>
          <div className={a.roll}>
            <div data-end={on(end)} style={{ "--n": lines.length } as React.CSSProperties}>
              {lines.map((l, i) => (
                <div key={l.name} className={a.line}>
                  <span>{i + 1}</span>
                  <b>{l.name}</b>
                  <span>{l.hsn}</span>
                  <span>{l.unit}</span>
                  <span>{l.qty}</span>
                  <span>{l.rate.toLocaleString("en-IN")}</span>
                  <b>{(l.qty * l.rate).toLocaleString("en-IN")}</b>
                  <span>{l.gst}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className={a.billSide}>{side}</div>
      </div>
    </div>
  );
}

export const BillBtn = ({ cur, press, off, children }: { cur?: string; press?: boolean; off?: boolean; children: React.ReactNode }) => (
  <span className={a.billBtn} data-press={on(press)} data-off={on(off)} data-cur={cur}>
    {children}
  </span>
);

/** Label and value lines; a value is written in when `show`. */
export const Sums = ({ rows }: { rows: { label: string; value: string; show: boolean; total?: boolean }[] }) => (
  <dl className={a.sums}>
    {rows.map((r) => (
      <div key={r.label} data-total={on(r.total)}>
        <dt>{r.label}</dt>
        <dd data-show={on(r.show)}>{r.value}</dd>
      </div>
    ))}
  </dl>
);

/* ---------- a shop's bill ---------- */
export const ShopBill = ({ shop, no, children }: { shop: string; no: string; children: React.ReactNode }) => (
  <div className={a.shop}>
    <div>
      <b>{shop}</b>
      <span>{no}</span>
    </div>
    {children}
  </div>
);

/* ---------- a deals page ---------- */
export type DealItem = { icon: IconName; name: string; store: string; price: number; was: number };
export function Deals({ query, placeholder, title, items, best, press }: { query: string; placeholder: string; title: string; items: DealItem[]; best?: number; press?: boolean }) {
  return (
    <div className={a.deals}>
      <div className={a.dealsBar}>
        <b>Offertag</b>
        <span data-set={on(!!query)}>
          <Icon name="search" size={14} />
          {query || placeholder}
        </span>
      </div>
      <h4>{title}</h4>
      <div className={a.dealGrid}>
        {items.map((d, i) => (
          <div key={d.name} data-best={on(i === best)}>
            <i>
              <Icon name={d.icon} size={84} />
            </i>
            <p>{d.name}</p>
            <p>{d.store}</p>
            <b>{rupees(d.price)}</b>
            <span>
              <s>{rupees(d.was)}</s> {Math.round((1 - d.price / d.was) * 100)}% off
            </span>
            <em data-press={on(press && i === best)}>View deal</em>
            <small>Lowest price</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export const Paid = ({ show, children }: { show: boolean; children: React.ReactNode }) => (
  <span className={a.paid} data-show={on(show)}>
    <Icon name="check" size={14} />
    {children}
  </span>
);
