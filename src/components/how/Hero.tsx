import Link from "next/link";
import { site } from "@/lib/site";
import { areas } from "@/scenes/how";
import { Building } from "./Building";
import s from "./Hero.module.css";

/** Where each name sits on the drawing (640 × 470), and the line from it to its part. */
const tags = {
  vision: { x: 150, y: 104, left: true, lead: "M150 104H168L186 112" },
  presence: { x: 488, y: 100, left: false, lead: "M488 100H470L394 107" },
  structure: { x: 488, y: 250, left: false, lead: "M488 250H478L440 240" },
  operations: { x: 150, y: 330, left: true, lead: "M150 330H180L200 332" },
};

export function Hero() {
  return (
    <section className={s.hero} aria-labelledby="how-title" data-how="hero">
      <div className={`wrap ${s.grid}`}>
        <div>
          <h1 id="how-title">
            A business built to grow, one area at a time.
          </h1>
          <p className={`lede ${s.lede}`}>
            Four areas of your business, one plan made for it, then the systems that hold it in place.
          </p>
          <div className={s.actions}>
            <Link className="btn" href={site.cta.href}>
              {site.cta.label}
            </Link>
            <a className="btn btn--line" href={site.whatsapp.href}>
              {site.whatsapp.label}
            </a>
          </div>
        </div>
        <div className={s.sheet}>
          <svg viewBox="0 0 640 470" role="img" aria-label="A building in four parts. The blueprint is Vision, which gives direction. The frame is Structure, which gives accountability. The working floors are Operations, which give execution. The sign is Presence, which gives visibility.">
            <Building />
            <g data-leads="" className={s.leads}>
              {areas.map((a) => (
                <path key={a.id} data-lead={a.id} d={tags[a.id].lead} />
              ))}
            </g>
          </svg>
          <ul>
            {areas.map((a) => {
              const t = tags[a.id];
              return (
                <li key={a.id} data-left={t.left || undefined} style={{ "--x": t.x / 640, "--y": t.y / 470 } as React.CSSProperties}>
                  <a href={`#${a.id}`} data-tag={a.id}>
                    <b>{a.name}</b>
                    {a.word}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
