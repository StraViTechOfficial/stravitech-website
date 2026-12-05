"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/kit/Icon";
import { cities, cityPath, locationsHub, office } from "../../../content/locations";
import { Plot } from "./Plot";
import s from "./atlas.module.css";

/** The three locations as ruled rows beside one drawing; pointing at a row picks its city on the drawing. */
export function Atlas() {
  const [active, setActive] = useState<string | null>("mumbai");
  const pick = (slug: string) => setActive(slug === "pune" ? null : slug);
  return (
    <div className={s.atlas}>
      <ul className={s.rows}>
        {cities.map((c) => {
          const on = (c.slug === "pune" ? null : c.slug) === active;
          return (
            <li key={c.slug} className={on ? s.on : undefined} onPointerEnter={() => pick(c.slug)}>
              <Link href={cityPath(c.slug)} onFocus={() => pick(c.slug)}>
                <h2>{c.name}</h2>
                <span className={s.what}>{c.card.what}</span>
                <p>{c.card.line}</p>
                <Icon name="arrow" size={20} />
              </Link>
            </li>
          );
        })}
      </ul>
      <div className={s.drawing}>
        <Plot
          label="Our locations"
          places={[...locationsHub.plot.places]}
          centre={office}
          step={locationsHub.plot.step}
          mode="distance"
          labels
          chips={false}
          active={active}
          onActive={setActive}
          centreName="Pune"
          readoutFor={(p, d) => (d === null ? "Pune · our office, in Bhosari" : `${p.name} · ${d} km from our office in Pune`)}
        />
      </div>
    </div>
  );
}
