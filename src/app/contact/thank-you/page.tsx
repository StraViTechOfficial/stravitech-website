import type { Metadata } from "next";
import Link from "next/link";
import s from "@/components/contact/contact.module.css";
import { site } from "@/lib/site";
import { thankYou as t } from "../../../../content/contact";

export const metadata: Metadata = { title: t.title, robots: { index: false, follow: true } };

/** After the form is sent (docs/templates/other-pages.md §5). Not indexed, not in the sitemap. */
export default function ThankYou() {
  return (
    <section className={s.thanks}>
      <div className="wrap">
        <h1 className={s.h1}>
          {t.h1[0]} <span className="h-2nd">{t.h1[1]}</span>
        </h1>
        <div className={s.sooner}>
          <p className="lede">{t.sooner}</p>
          <a className="btn btn--line" href={site.whatsapp.href} target="_blank" rel="noopener" aria-label={`${site.whatsapp.label} (opens WhatsApp)`}>
            {site.whatsapp.label}
          </a>
        </div>

        <h2 className={s.h2}>{t.wait.h2}</h2>
        <ul className={s.wait}>
          {t.wait.links.map(([label, href, line]) => (
            <li key={href}>
              <Link href={href}>
                <span className={s.waitLabel}>
                  {label} <span aria-hidden="true">→</span>
                </span>
                <span className="quiet">{line}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
