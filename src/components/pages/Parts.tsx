import Link from "next/link";
import { Icon } from "@/components/kit/Icon";
import { site } from "@/lib/site";
import s from "./pages.module.css";

type Crumb = readonly [label: string, href?: string];

/** The visible breadcrumb (docs/ia-spec.md §5). The last crumb is the page itself. */
export const Crumbs = ({ items }: { items: Crumb[] }) => (
  <nav className={s.crumbs} aria-label="Breadcrumb">
    {items.map(([label, href], i) => (
      <span key={label}>
        {i > 0 && <span aria-hidden="true">/</span>}
        {href ? <Link href={href}>{label}</Link> : <span aria-current="page">{label}</span>}
      </span>
    ))}
  </nav>
);

/** The same crumbs as BreadcrumbList, with Home first. */
export const crumbList = (items: Crumb[], self: string) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"] as Crumb, ...items].map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, item: site.url + (href ?? self) })),
});

/** Questions as native details, first one open; the same text goes into FAQPage (docs/faq-policy.md rule 9). */
export const Questions = ({ h2, items, id = "questions-title" }: { h2: string; items: readonly (readonly [string, string])[]; id?: string }) => (
  <section className="sec" aria-labelledby={id}>
    <div className={`wrap ${s.split}`}>
      <h2 id={id}>{h2}</h2>
      <div className={s.questions}>
        {items.map(([q, a], i) => (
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

export const faqPage = (items: readonly (readonly [string, string])[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
});

export const org = { "@type": "Organization", "@id": `${site.url}/#org`, name: site.name, url: site.url };
