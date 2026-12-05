import { geist } from "./Accounts";
import { AppIcon } from "./AppIcon";
import d from "./deals.module.css";

/** Offertag's deals site, part for part as it is: header with search, filters, deal cards, the panel a deal opens in. */
const on = (v?: boolean) => (v ? "" : undefined);
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const off = (i: Deal) => Math.round((1 - i.price / i.mrp) * 100);

/** `photo` is a file in public/img/clients/offertag. `age` is how long ago the deal was posted. */
export type Deal = { photo: string; title: string; cat: string; store: string; age: string; price: number; mrp: number; pinned?: boolean };

const Photo = ({ of }: { of: Deal }) => (
  // eslint-disable-next-line @next/next/no-img-element -- small, pre-sized files
  <img src={`/img/clients/offertag/${of.photo}.webp`} alt="" width={340} height={340} loading="lazy" />
);

export function DealSite({ tab, query, focus, suggest, panel, children }: { tab?: string; query: string; focus: boolean; suggest?: React.ReactNode; panel?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className={`${d.app} ${geist.className}`}>
      <div className={d.top}>
        <AppIcon name="menu" size={18} />
        {/* eslint-disable-next-line @next/next/no-img-element -- a small, pre-sized file */}
        <img src="/img/clients/offertag/logo.webp" alt="" width={396} height={131} loading="lazy" />
        {["Top", "Loot", "New", "Pantry", "Blog"].map((t) => (
          <span key={t} data-on={on(t === tab)}>
            {t}
          </span>
        ))}
        <div className={d.search} data-focus={on(focus)} data-cur="search">
          <AppIcon name="search" size={16} />
          {query ? <b>{query}</b> : "Search deals, stores, categories…"}
          {suggest}
        </div>
        <b>Sign in</b>
        <AppIcon name="moon" size={17} />
      </div>
      <div className={d.body}>{children}</div>
      {panel}
    </div>
  );
}

/** What the search offers while the reader types. */
export const Suggest = ({ query, cat, deals, hover, press }: { query: string; cat: string; deals: Deal[]; hover: boolean; press: boolean }) => (
  <div className={d.suggest}>
    <div>
      <AppIcon name="layout-grid" />
      <small>Category</small> {cat}
      <AppIcon name="chevron-right" />
    </div>
    <h5>Deals</h5>
    {deals.map((i) => (
      <div key={i.photo}>
        <Photo of={i} />
        {i.title}
        <b>{inr(i.price)}</b>
      </div>
    ))}
    <div data-all="" data-hover={on(hover)} data-press={on(press)} data-cur="all">
      <b>See all results for “{query}”</b>
      <AppIcon name="chevron-right" />
    </div>
  </div>
);

/** A list page: its title, the filters, and the deals. `to` is how far it has scrolled, in px. */
export const Listing = ({ title, star, to = 0, cats, stores, children }: { title: string; star?: boolean; to?: number; cats: string[]; stores: string[]; children: React.ReactNode }) => (
  <div className={d.page} style={{ transform: `translateY(${-to}px)` }}>
    <h4>
      {star && (
        <i>
          <AppIcon name="star" />
        </i>
      )}
      {title}
    </h4>
    <div className={d.filters}>
      <header>
        Filters <small>Clear all</small>
      </header>
      {[
        ["Category", cats] as const,
        ["Store", stores] as const,
      ].map(([name, rows]) => (
        <section key={name}>
          <h5>
            {name}
            <AppIcon name="chevron-down" />
          </h5>
          {rows.map((r) => (
            <span key={r}>{r}</span>
          ))}
        </section>
      ))}
    </div>
    <div className={d.grid}>{children}</div>
  </div>
);

export const DealCard = ({ of, hover, cur }: { of: Deal; hover?: boolean; cur?: string }) => (
  <article className={d.card} data-pinned={on(of.pinned)} data-hover={on(hover)} data-cur={cur}>
    {of.pinned && (
      <em>
        <AppIcon name="pin" size={12} />
        Pinned
      </em>
    )}
    <Photo of={of} />
    <small>
      <b>{of.cat}</b> · {of.age}
      <strong>{of.store}</strong>
    </small>
    <p>{of.title}</p>
    <div className={d.price}>
      <b>{inr(of.price)}</b>
      <s>{inr(of.mrp)}</s>
      <span>{off(of)}% off</span>
    </div>
    <div className={d.buy}>
      Buy now
      <AppIcon name="arrow-up-right" size={14} />
    </div>
  </article>
);

/** A deal, opened beside the list it came from. */
export const DealPanel = ({ of, points, press }: { of: Deal; points: string[]; press: boolean }) => (
  <div className={d.veil}>
    <div className={d.panel}>
      <header>
        <AppIcon name="maximize-2" size={14} />
        Open full page
        <AppIcon name="x" size={18} />
      </header>
      <figure>
        <Photo of={of} />
        <em>↓ {off(of)}%</em>
      </figure>
      <small>
        <b>{of.store}</b> · {of.age} ago
      </small>
      <h4>{of.title}</h4>
      <div className={d.price}>
        <b>{inr(of.price)}</b>
        MRP <s>{inr(of.mrp)}</s>
      </div>
      <strong>
        Save {inr(of.mrp - of.price)} ({off(of)}%)
      </strong>
      <div className={d.buy} data-main="" data-press={on(press)} data-cur="buy">
        Buy now
        <AppIcon name="arrow-up-right" />
      </div>
      <section>
        <h5>
          Highlights
          <AppIcon name="share-2" />
        </h5>
        {points.map((p) => (
          <span key={p}>{p}</span>
        ))}
      </section>
    </div>
  </div>
);
