import Link from "next/link";
import { footerCompany, footerLocations, footerServices, site } from "@/lib/site";
import s from "./site.module.css";

export function Footer() {
  return (
    <footer className={s.ftr}>
      <div className="wrap">
        <div className={s.ftrGrid}>
          <div className={s.ftrAbout}>
            <span className={s.brandName}>
              Stra<span>Vi</span>Tech
            </span>
            <p>{site.tagline}</p>
            <Link className="btn btn--sm" href={site.cta.href}>
              {site.cta.label}
            </Link>
          </div>
          <nav aria-label="Services">
            <h3>Services</h3>
            {footerServices.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
          <nav aria-label="Company">
            <h3>Company</h3>
            {footerCompany.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className={s.ftrContact}>
            <h3>Contact</h3>
            <a href={site.phone.href}>{site.phone.label}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <p>{site.hours}</p>
            <p className={s.ftrAddr}>{site.address}</p>
          </div>
        </div>
        <div className={s.ftrWhere}>
          <span>Where we work</span>
          {footerLocations.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </div>
        <div className={s.ftrBase}>
          <span>© StraViTech · Serving businesses worldwide</span>
          <span>
            <Link href="/privacy/">Privacy</Link> · <Link href="/terms/">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
