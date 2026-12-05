import Link from "next/link";
import { Icon } from "@/components/kit/Icon";
import { site } from "@/lib/site";
import s from "./Close.module.css";

/** One line about the method, and the way to its own page. */
export const Method = () => (
  <section className={s.method} aria-label="How we work">
    <div className={`wrap ${s.methodRow}`}>
      <p>Every engagement follows the same five stages, from a first conversation to measured results.</p>
      <Link className={s.methodLink} href="/how-we-work/">
        See how we work
        <Icon name="arrow" size={18} />
      </Link>
    </div>
  </section>
);

/** The page ends in one invitation, set as one statement. */
export const Invite = () => (
  <section className={`sec ${s.invite}`} aria-labelledby="invite-title">
    <div className="wrap">
      <h2 id="invite-title">Bring us the next stage of your business.</h2>
      <p className={`lede ${s.lede}`}>One free conversation about where you want to take it, and an honest view of how we would get there with you.</p>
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
  </section>
);
