import { Icon } from "@/components/kit/Icon";
import { site } from "@/lib/site";
import s from "./Questions.module.css";

/** Home's questions (docs/faq-policy.md §3). The page's FAQ schema mirrors them. */
export const questions: [string, string][] = [
  [
    "What does a business growth consultant do?",
    "A business growth consultant studies how a company works today, finds what limits its growth and builds a plan to remove those limits. At StraViTech the plan is then put into practice: the ways of working, the roles and the systems the business needs to grow.",
  ],
  [
    "How do you build systems into a business so it can grow without depending on the owner?",
    "Decisions, approvals and information move into defined processes and software, so work keeps moving when the owner is not in the room. Roles and decision rights are written down, approvals are routed automatically and the figures are visible to everyone who needs them.",
  ],
  [
    "What does StraViTech do?",
    "StraViTech is a business growth firm. It designs how a business should work and builds the systems that make it work that way, across strategy, structure, operations and digital presence: from growth plans and decision rights to custom software, automation and websites.",
  ],
  [
    "What are the four areas StraViTech works on?",
    "Vision: where the business is going and the targets that get it there. Structure: who owns what, who decides and how leadership reviews progress. Operations: how work, documents, approvals and money move. Presence: how the market finds, judges and contacts the business.",
  ],
  [
    "How does an engagement with StraViTech work?",
    "In five stages: understand the business, identify the gaps, build the growth plan, put the plan into action, then measure and improve. The first stage is a free conversation, and nothing is built before the plan is agreed.",
  ],
  [
    "What changes for a business that works with StraViTech?",
    "Work stops depending on a few people. Decisions have owners and leave a record, documents have one current version, the figures are visible when they are needed and the team works from a plan everyone can see.",
  ],
  [
    "How do we get started with StraViTech?",
    "Schedule a free consultation or send a message on WhatsApp. Pick a time that suits you and we confirm within 24 hours. The first conversation is about your business and where it is going.",
  ],
];

export const Questions = () => (
  <section className="sec" aria-labelledby="questions-title">
    <div className={`wrap ${s.questions}`}>
      <div className={s.head}>
        <h2 id="questions-title">Questions, answered.</h2>
        <p className="lede">
          Anything else,{" "}
          <a className="tlink" href={site.whatsapp.href} target="_blank" rel="noopener">
            ask us directly
          </a>
          . We reply within 24 hours.
        </p>
      </div>
      <div>
        {questions.map(([q, a], i) => (
          <details key={q} className={s.item} open={i === 0}>
            <summary>
              {q}
              <Icon name="plus" size={20} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);
