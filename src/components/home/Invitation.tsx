import Link from "next/link";
import { Icon } from "@/components/kit/Icon";
import { site } from "@/lib/site";
import { draw, goals, heightLine, route } from "@/lib/terrain";
import s from "./Invitation.module.css";
import { Route } from "./Route";

const levels = Array.from({ length: 13 }, (_, i) => 0.1 + i * 0.08);

/** The page's last word: the reader points to where the business is going, and the way there appears. */
export const Invitation = () => (
  <section className={`sec ${s.invitation}`} aria-labelledby="invitation-title">
    <div className={`wrap ${s.grid}`}>
      <div className={s.words}>
        <h2 id="invitation-title">Start with one conversation.</h2>
        <p className="lede">Tell us where your business is going. We will show you what would get it there.</p>
        <div className={s.actions}>
          <Link className="btn" href={site.cta.href}>
            {site.cta.label}
          </Link>
          <a className="btn btn--line" href={site.whatsapp.href} target="_blank" rel="noopener">
            <Icon name="whatsapp" size={18} />
            {site.whatsapp.label}
          </a>
        </div>
        <p className={`quiet ${s.note}`}>Pick a time that suits you. We confirm within 24 hours.</p>
      </div>
    </div>
    <Route first={draw(route(goals[1]))}>
      <path d={levels.filter((_, i) => i % 4).map(heightLine).join("")} />
      <path data-main="" d={levels.filter((_, i) => i % 4 === 0).map(heightLine).join("")} />
    </Route>
  </section>
);
