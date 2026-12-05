import Link from "next/link";
import { Icon } from "@/components/kit/Icon";
import { Crumbs, Questions } from "@/components/pages/Parts";
import { Invite } from "@/components/services/Parts";
import { type Guide, minutes } from "../../../content/insights";
import { areas, findService, servicePath } from "../../../content/services";
import { Sections } from "./Blocks";
import { Toc } from "./Toc";
import s from "./doc.module.css";

export const longDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** A guide: the question, the short answer first, then the sections, how it applies, questions and the invitation. */
export function GuidePage({ guide: g }: { guide: Guide }) {
  const area = areas.find((a) => a.id === g.area)!;
  return (
    <>
      <article>
        <header className={`wrap ${s.head}`}>
          <Crumbs items={[["Insights", "/insights/"], [g.h1]]} />
          <p className={s.kicker}>
            <span>Guide</span>
            <span>{area.name}</span>
          </p>
          <h1>{g.h1}</h1>
          <p className={s.dateline}>
            <span>
              Updated <time dateTime={g.updated}>{longDate(g.updated)}</time>
            </span>
            <span>{minutes(g)} min read</span>
            <span>By StraViTech</span>
          </p>
        </header>
        <div className={`wrap ${s.layout}`}>
          <Toc items={g.sections.map(({ id, h2 }) => ({ id, h2 }))} />
          <div className={s.body}>
            <div className={s.answer}>
              <p>Short answer</p>
              <p>{g.answer}</p>
            </div>
            <Sections sections={g.sections} />
            <aside className={s.applies} aria-labelledby="applies-title">
              <h2 id="applies-title">How this applies to your business</h2>
              <p>{g.applies.text}</p>
              <ul>
                {g.applies.services.map((slug) => {
                  const v = findService(slug)!;
                  return (
                    <li key={slug}>
                      <Link href={servicePath(slug)}>
                        {v.name}
                        <Icon name="arrow" size={18} />
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link href={`/how-we-work/#${g.area}`}>
                    {area.name}, on How we work
                    <Icon name="arrow" size={18} />
                  </Link>
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </article>
      {g.questions.length > 0 && <Questions h2="Follow-up questions" items={g.questions} />}
      <Invite h2="Bring this question to your own business." lede="One free conversation about how your business runs today, and an honest view of where we would start." />
    </>
  );
}
