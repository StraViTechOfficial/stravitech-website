import Link from "next/link";
import { Icon } from "@/components/kit/Icon";
import { site } from "@/lib/site";
import { Building } from "./Building";
import s from "./Close.module.css";

/** Questions whose answers rest on confirmed facts (docs/faq-policy.md rule 7). */
export const questions: [string, string][] = [
  [
    "What is a business growth plan?",
    "A business growth plan is a written plan that sets where a business is going, what has to change to get there and in what order. A useful plan breaks yearly goals into quarterly, monthly and weekly targets, names an owner for each and states how progress will be measured.",
  ],
  [
    "How do you turn business goals into weekly targets for a team?",
    "Start with the yearly goal, break it into quarterly and monthly targets, then into weekly targets for each team and person. Every target needs one owner and one clear measure. A short weekly review against a shared scorecard keeps everyone working to the same numbers.",
  ],
  [
    "Why does StraViTech work across four areas?",
    "Because growth depends on all four working together: a clear direction (Vision), clear ownership (Structure), dependable execution (Operations) and visibility in the market (Presence). We look at all four while we learn the business, then focus the plan on the areas that matter most for yours.",
  ],
  [
    "How is the growth plan built for our business?",
    "From what we see inside your business: how work really moves, the systems you already use and where the gaps are. The plan sets out the key challenges, what to fix first, the systems needed and the goals progress will be measured against. You agree the priorities before anything is built.",
  ],
];

export const Questions = () => (
  <section className="sec" aria-labelledby="questions-title">
    <div className={`wrap ${s.questions}`}>
      <h2 id="questions-title">How it works, answered.</h2>
      <div>
        {questions.map(([q, a], i) => (
          <details key={q} open={i === 0}>
            <summary>
              {q}
              <Icon name="down" size={20} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

/** The building from the top of the page, finished. Its door opens while the reader is on a button. */
export const Start = () => (
  <section className={`sec ${s.start}`} aria-labelledby="start-title" data-how="start">
    <div className={`wrap ${s.startGrid}`}>
      <div>
        <h2 id="start-title">Find your starting point.</h2>
        <p className={`lede ${s.lede}`}>One free conversation about your business, and an honest view of where to begin.</p>
        <div className={s.actions}>
          <Link className="btn" href={site.cta.href}>
            {site.cta.label}
          </Link>
          <a className="btn btn--line" href={site.whatsapp.href}>
            {site.whatsapp.label}
          </a>
        </div>
        <p className={`quiet ${s.note}`}>Pick a time that suits you. We confirm within 24 hours.</p>
      </div>
      <svg viewBox="150 80 340 342" aria-hidden="true">
        <Building />
      </svg>
    </div>
  </section>
);
