import localFont from "next/font/local";
import { AppIcon, type AppIconName } from "./AppIcon";
import a from "./accounts.module.css";

/** Marriotz's document system, part for part as it is: sidebar, dashboard cards, document form, printed page. */
export const geist = localFont({ src: "../../fonts/geist-latin-wght-normal.woff2", weight: "100 900", display: "swap", preload: false });
const on = (v?: boolean) => (v ? "" : undefined);

export type NavItem = { id: string; icon: AppIconName; label: string };

export function Accounts({ company, logo, docs, active, hover, children }: { company: string; logo: string; docs: NavItem[]; active: string; hover?: string | null; children: React.ReactNode }) {
  const state = (id: string) => ({ "data-on": on(active === id), "data-hover": on(hover === id), "data-cur": id });
  return (
    <div className={`${a.app} ${geist.className}`}>
      <aside className={a.side}>
        <div className={a.logo}>
          <span style={{ backgroundImage: `url(${logo})` }} />
          <AppIcon name="chevron-left" />
        </div>
        <div className={a.nav} {...state("dashboard")}>
          <AppIcon name="layout-dashboard" size={17} />
          Dashboard
        </div>
        <div className={a.group}>
          <AppIcon name="files" size={17} />
          Documents
          <AppIcon name="chevron-down" size={15} />
        </div>
        <div className={a.sub}>
          {docs.map((d) => (
            <div key={d.id} className={a.nav} {...state(d.id)}>
              <AppIcon name={d.icon} />
              {d.label}
            </div>
          ))}
        </div>
        <div className={a.group}>
          <AppIcon name="shapes" size={17} />
          Masters
          <AppIcon name="chevron-right" size={15} />
        </div>
        <div className={a.group}>
          <AppIcon name="settings" size={17} />
          Settings
          <AppIcon name="chevron-right" size={15} />
        </div>
      </aside>
      <div className={a.main}>
        <div className={a.top}>
          <b>{company}</b>
          <Btn icon="moon" />
          <Btn icon="user-round">Admin</Btn>
        </div>
        {children}
      </div>
    </div>
  );
}

export const Btn = ({ icon, dark, hover, press, cur, children }: { icon?: AppIconName; dark?: boolean; hover?: boolean; press?: boolean; cur?: string; children?: React.ReactNode }) => (
  <span className={a.btn} data-dark={on(dark)} data-hover={on(hover)} data-press={on(press)} data-cur={cur}>
    {icon && <AppIcon name={icon} size={15} />}
    {children}
  </span>
);

/* ---------- dashboard ---------- */
export const Dash = ({ tools, children }: { tools: React.ReactNode; children: React.ReactNode }) => (
  <div className={a.dash}>
    <header>
      <h4>Dashboard</h4>
      {tools}
    </header>
    <div className={a.range}>
      Range
      <span>
        All time <AppIcon name="chevron-down" size={15} />
      </span>
    </div>
    {children}
  </div>
);

export const Cards = ({ items }: { items: { icon: AppIconName; label: string; n: number; drafts?: number }[] }) => (
  <div className={a.cards}>
    {items.map((c) => (
      <div key={c.label} className={a.card}>
        <h5>
          <AppIcon name={c.icon} />
          {c.label}
        </h5>
        <b key={c.n}>{c.n}</b>
        <small>Confirmed · View all →</small>
        {!!c.drafts && <em>Drafts: {c.drafts}</em>}
      </div>
    ))}
  </div>
);

export const List = ({ icon, title, boxed, rows }: { icon: AppIconName; title: string; boxed?: boolean; rows: [string, string][] }) => (
  <div className={a.card} data-boxed={on(boxed)}>
    <h5>
      <AppIcon name={icon} />
      {title}
    </h5>
    <dl>
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd key={v}>{v}</dd>
        </div>
      ))}
    </dl>
  </div>
);

/* ---------- a document: its bar, its form or printed page, and the side panel ---------- */
export function Doc({ title, no, done, view, action, rail, children }: { title: string; no: string; done: boolean; view: "edit" | "print"; action: React.ReactNode; rail: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className={a.doc}>
      <div className={a.docMain}>
        <div className={a.docBar}>
          <b>{title}</b>
          <span>ID {no}</span>
          <i data-done={on(done)}>{done ? "Finished" : "Draft"}</i>
          <div className={a.views}>
            <span data-on={on(view === "edit")}>
              <AppIcon name="square-pen" size={15} />
            </span>
            <span data-on={on(view === "print")} data-cur="print">
              <AppIcon name="eye" size={15} />
            </span>
          </div>
          <AppIcon name="download" size={17} />
          <AppIcon name="copy" size={17} />
          {action}
        </div>
        <div className={a.docBody} data-print={on(view === "print")}>
          {children}
        </div>
      </div>
      <div className={a.rail}>{rail}</div>
    </div>
  );
}

export const RailGroup = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className={a.railGroup}>
    <small>{title}</small>
    {children}
  </div>
);

/** The part of a page that scrolls. `to` is how far, in px. */
export const Scroll = ({ to, slow, children }: { to: number; slow?: boolean; children: React.ReactNode }) => (
  <div className={a.scroll} data-slow={on(slow)} style={{ transform: `translateY(${-to}px)` }}>
    {children}
  </div>
);

export const Form = ({ title, tone, children }: { title: string; tone: "client" | "ref" | "items"; children: React.ReactNode }) => (
  <section className={a.form} data-tone={tone}>
    <h5>{title}</h5>
    <div>{children}</div>
  </section>
);

export const Entry = ({ label, value, wide, children }: { label: string; value: string; wide?: boolean; children?: React.ReactNode }) => (
  <div className={a.entry} data-wide={on(wide)}>
    {label}
    <span data-set={on(!!value)}>{value || "—"}</span>
    {children}
  </div>
);

/** The client field before a client is chosen, and its open list. */
export const Choose = ({ open, hover, options }: { open: boolean; hover: number; options: [string, string][] }) => (
  <div className={a.entry} data-wide="" data-cur="client">
    Organization name
    <span data-open={on(open)}>
      Select client <AppIcon name="chevron-down" size={15} />
    </span>
    <div className={a.options} data-open={on(open)}>
      {options.map(([name, place], i) => (
        <div key={name} data-hover={on(i === hover)} data-cur={i === hover || i === 1 ? "option" : undefined}>
          {name}
          <small>{place}</small>
        </div>
      ))}
    </div>
  </div>
);

export type Item = { name: string; hsn: string; unit: string; qty: number; supply: number; service: number };
export const inr = (n: number) => n.toLocaleString("en-IN");
const total = (i: Item) => i.qty * (i.supply + i.service);

/** Line items with supply and service prices, as they are entered and as a quotation prints them. */
export const Items = ({ items, shown, sum, print }: { items: Item[]; shown: number; sum: boolean; print?: boolean }) => (
  <table className={a.items} data-print={on(print)}>
    <thead>
      <tr>
        <th rowSpan={2}>Sr no.</th>
        <th rowSpan={2}>Particular / Description</th>
        <th rowSpan={2}>Unit</th>
        <th rowSpan={2}>Qty</th>
        <th colSpan={2}>Rate [INR]</th>
        <th colSpan={2}>Amount [INR]</th>
        <th rowSpan={2}>Total amount</th>
      </tr>
      <tr>
        <th>Supply</th>
        <th>Services</th>
        <th>Supply</th>
        <th>Services</th>
      </tr>
    </thead>
    <tbody>
      {items.map((i, n) => (
        <tr key={i.name} data-show={on(n < shown)}>
          <td>{n + 1}</td>
          <td>{i.name}</td>
          <td>{i.unit}</td>
          <td>{i.qty}</td>
          <td>{inr(i.supply)}</td>
          <td>{inr(i.service)}</td>
          <td>{inr(i.qty * i.supply)}</td>
          <td>{inr(i.qty * i.service)}</td>
          <td>{inr(total(i))}</td>
        </tr>
      ))}
      <tr data-sum="" data-show={on(sum)}>
        <td colSpan={8}>Grand total</td>
        <td>{inr(items.reduce((s, i) => s + total(i), 0))}</td>
      </tr>
    </tbody>
  </table>
);

/** The same items as a tax invoice prints them. */
export const InvoiceItems = ({ items, gst }: { items: Item[]; gst: number }) => (
  <table className={a.items} data-print="" data-invoice="">
    <thead>
      <tr>
        {["Sr no.", "Particular / Description", "HSN", "Unit", "Qty", "Rate", "Amount", "GST %"].map((h) => (
          <th key={h}>{h}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {items.map((i, n) => (
        <tr key={i.name} data-show="">
          <td>{n + 1}</td>
          <td>{i.name}</td>
          <td>{i.hsn}</td>
          <td>{i.unit}</td>
          <td>{i.qty}</td>
          <td>{inr(i.supply + i.service)}</td>
          <td>{inr(total(i))}</td>
          <td>{gst}%</td>
        </tr>
      ))}
    </tbody>
  </table>
);

/** A printed document on the company's letterhead. */
export function Sheet({ company, logo, strap, kind, to, facts, children }: { company: string; logo: string; strap: string; kind: string; to: string[]; facts: [string, string][]; children: React.ReactNode }) {
  return (
    <div className={a.sheet}>
      <div className={a.letterhead}>
        {/* eslint-disable-next-line @next/next/no-img-element -- a small, pre-sized file */}
        <img src={logo} alt="" width={297} height={128} />
        <div>
          <b>{company}</b>
          Pune, Maharashtra
          <br />
          marriotz.com
        </div>
      </div>
      <div className={a.strap}>{strap}</div>
      <div className={a.kind}>{kind}</div>
      <div className={a.parties}>
        <div>
          <small>To (consignee)</small>
          <b>{to[0]}</b>
          {to.slice(1).map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
        <dl>
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}:</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      {children}
    </div>
  );
}

export const SheetEnd = ({ rows, words, sign }: { rows: [string, string][]; words: string; sign: string }) => (
  <div className={a.sheetEnd}>
    <div>
      <small>Amount in words</small>
      <b>{words}</b>
      <p>
        For {sign}
        <br />
        Authorised signatory
      </p>
    </div>
    <dl>
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  </div>
);
