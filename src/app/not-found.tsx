import type { Metadata } from "next";
import Link from "next/link";
import { Once } from "@/components/about/Once";
import { Icon } from "@/components/kit/Icon";
import s from "@/components/site/lost.module.css";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

const routes = [
  ["Home", "/", "Where to begin"],
  ["Services", "/services/", "Sixteen services in four areas"],
  ["How we work", "/how-we-work/", "The four areas and the five stages"],
  ["Case studies", "/case-studies/", "Systems built for real clients"],
  ["Contact", "/contact/", "Schedule a free consultation"],
] as const;

/** Five branches fan out from where the route breaks. Drawing is 480 × 360. */
const ends = [44, 112, 180, 248, 316];

export default function NotFound() {
  return (
    <section className={s.lost}>
      <div className={`wrap ${s.grid}`}>
        <div>
          <p className={s.code}>404</p>
          <h1>This page does not exist.</h1>
          <p className={`lede ${s.lede}`}>The address may have changed, or the link was mistyped. These routes lead on from here.</p>
          <ul className={s.routes}>
            {routes.map(([label, href, line]) => (
              <li key={href}>
                <Link href={href}>
                  <span>{label}</span>
                  <span className={s.line}>{line}</span>
                  <Icon name="arrow" size={18} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Once className={s.sheet} view={0.4} delay={200}>
          <svg viewBox="0 0 480 360" aria-hidden="true">
            <path className={s.walked} d="M28 180H176" pathLength={1} />
            <circle className={s.start} cx="28" cy="180" r="5" />
            <path className={s.missing} d="M186 180H226" />
            <path className={s.break} d="M180 168V192M232 168V192" />
            {ends.map((y, i) => (
              <g key={y} className={s.branch} style={{ "--i": i } as React.CSSProperties}>
                <path d={`M240 180C320 180 340 ${y} 440 ${y}`} pathLength={1} />
                <circle cx="446" cy={y} r="4" />
              </g>
            ))}
          </svg>
        </Once>
      </div>
    </section>
  );
}
