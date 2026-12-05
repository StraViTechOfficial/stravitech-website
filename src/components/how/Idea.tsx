import { Emblem } from "@/components/kit/Emblem";
import { areas } from "@/scenes/how";
import { areas as covers } from "../../../content/services";
import s from "./Idea.module.css";

/** The four areas in one ruled grid, with technology as the line that runs through every one of them. */
export function Idea() {
  return (
    <section className="sec" aria-labelledby="idea-title" data-how="idea">
      <div className="wrap">
        <div className={s.head}>
          <h2 id="idea-title">Four areas decide how far a business can go.</h2>
          <p className="lede">In each one we design the way of working, then build the system that keeps it running.</p>
        </div>
        <div className={s.grid} data-band>
          <ul className={s.areas}>
            {areas.map((a) => (
              <li key={a.id}>
                <a href={`#${a.id}`} className={s.cell}>
                  <Emblem area={a.id} size={28} className={s.mark} />
                  <span className={s.name}>{a.name}</span>
                  <span className={s.word}>{a.word}</span>
                  <span className={s.covers}>{covers.find((c) => c.id === a.id)!.line}</span>
                  <i className={s.tick} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <i className={s.line} aria-hidden="true" />
          <p className={s.tech}>
            <span>Technology</span> inside every area
          </p>
        </div>
      </div>
    </section>
  );
}
