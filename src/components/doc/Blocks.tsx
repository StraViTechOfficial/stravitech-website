import type { Block, Section } from "../../../content/insights/types";
import { Chooser } from "./figures/Chooser";
import { Invoice } from "./figures/Invoice";
import { Raci } from "./figures/Raci";
import s from "./doc.module.css";

const figures = { invoice: Invoice, chooser: Chooser, raci: Raci };

function One({ b }: { b: Block }) {
  if ("p" in b) return <p>{b.p}</p>;
  if ("note" in b) return <p className={s.note}>{b.note}</p>;
  if ("list" in b) {
    const L = b.ordered ? "ol" : "ul";
    return (
      <L className={b.ordered ? s.ol : s.ul}>
        {b.list.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </L>
    );
  }
  if ("table" in b)
    return (
      <div className={s.tableWrap}>
        <table className={s.table}>
          {b.table.caption && <caption>{b.table.caption}</caption>}
          <thead>
            <tr>
              {b.table.head.map((h, i) => (
                <th key={i} scope="col">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.table.rows.map((r) => (
              <tr key={r.join("|")}>
                {r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  const F = figures[b.figure];
  return <F />;
}

/** The sections of an article or a legal page, each with its own anchor. */
export const Sections = ({ sections }: { sections: Section[] }) => (
  <>
    {sections.map((sec) => (
      <section key={sec.id} id={sec.id} className={s.section} aria-labelledby={`${sec.id}-h`}>
        <h2 id={`${sec.id}-h`}>{sec.h2}</h2>
        {sec.blocks.map((b, i) => (
          <One key={i} b={b} />
        ))}
      </section>
    ))}
  </>
);
