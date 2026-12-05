import type { LegalDoc } from "../../../content/legal";
import { Sections } from "./Blocks";
import { longDate } from "./GuidePage";
import { Toc } from "./Toc";
import s from "./doc.module.css";

/** A plain legal page: title, date, short sections with a contents rail. No invitation (other-pages §8). */
export const LegalPage = ({ doc: d }: { doc: LegalDoc }) => (
  <article>
    <header className={`wrap ${s.head}`}>
      <h1>{d.h1}</h1>
      <p className={`lede ${s.headLede}`}>{d.lede}</p>
      <p className={s.dateline}>
        <span>
          Last updated <time dateTime={d.updated}>{longDate(d.updated)}</time>
        </span>
      </p>
    </header>
    <div className={`wrap ${s.layout}`}>
      <Toc items={d.sections.map(({ id, h2 }) => ({ id, h2 }))} />
      <div className={s.body}>
        <Sections sections={d.sections} />
      </div>
    </div>
  </article>
);
