import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Brand } from "./Brand";
import { HeaderShell } from "./HeaderShell";
import s from "./site.module.css";

export function Header() {
  return (
    <HeaderShell>
      <div className={`wrap ${s.hdrIn}`}>
        <Brand mark />
        <nav className={s.nav} aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Link className={`btn btn--sm ${s.hdrCta}`} href={site.cta.href}>
          {site.cta.label}
        </Link>
        {/* Phone menu: a native disclosure, so it works without JavaScript */}
        <details className={s.menu}>
          <summary aria-label="Menu">
            <span aria-hidden="true" />
          </summary>
          <nav className={s.menuPanel} aria-label="Main, phone">
            {nav.map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
            <Link className="btn" href={site.cta.href}>
              {site.cta.label}
            </Link>
          </nav>
        </details>
      </div>
    </HeaderShell>
  );
}
