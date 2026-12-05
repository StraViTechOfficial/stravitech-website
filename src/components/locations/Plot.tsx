"use client";

import { useState } from "react";
import { Once } from "@/components/about/Once";
import type { Place } from "../../../content/locations";
import s from "./Plot.module.css";

const W = 560;
const H = 440;
const KM_PER_DEG = 111.32;
const rad = (d: number) => (d * Math.PI) / 180;

/** Great-circle distance in km, rounded. */
export function km(a: Place, b: Place) {
  const h = Math.sin(rad(b.lat - a.lat) / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lng - a.lng) / 2) ** 2;
  return Math.round(2 * 6371 * Math.asin(Math.sqrt(h)));
}

const deg = (v: number, step: number, pos: string, neg: string) => `${Math.abs(v).toFixed(step >= 1 ? 0 : step >= 0.1 ? 1 : 2)}° ${v >= 0 ? pos : neg}`;

type Props = {
  places: Place[];
  centre?: Place;
  rings?: number[];
  /** graticule spacing in degrees */
  step: number;
  /** what the readout says about a place */
  mode: "distance" | "coords";
  /** names always drawn beside their points (few places) or only for the active one (many) */
  labels?: boolean;
  /** controlled from outside (the Locations page rows); otherwise the chips below drive it */
  active?: string | null;
  onActive?: (key: string | null) => void;
  chips?: boolean;
  initial?: string | null;
  centreName?: string;
  readoutFor?: (p: Place, d: number | null) => string;
  label: string;
};

/**
 * Places drawn at their true positions on a hairline graticule. The drawing plays once on arrival
 * (lines, rings, then the points in turn); after that it moves only when the reader points at a place:
 * a line is drawn to it from the centre and the readout gives its distance or its position.
 * Without JavaScript or motion it shows the finished drawing with the first place selected.
 */
export function Plot({ places, centre, rings = [], step, mode, labels = false, active: ctl, onActive, chips = true, initial, centreName = "Office", readoutFor, label }: Props) {
  const [own, setOwn] = useState<string | null>(initial === undefined ? places[0].key : initial);
  const [touched, setTouched] = useState(false);
  const active = ctl === undefined ? own : ctl;
  const set = (k: string | null) => {
    setTouched(true);
    (onActive ?? setOwn)(k);
  };

  // projection: equirectangular, scaled by the cosine of the middle latitude, fitted to the drawing
  const all = centre ? [centre, ...places] : places;
  const lat0 = all.reduce((t, p) => t + p.lat, 0) / all.length;
  const kx = Math.cos(rad(lat0));
  const r = Math.max(0, ...rings) / KM_PER_DEG;
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const p of all) {
    minX = Math.min(minX, p.lng * kx); maxX = Math.max(maxX, p.lng * kx);
    minY = Math.min(minY, -p.lat); maxY = Math.max(maxY, -p.lat);
  }
  if (centre && r) {
    minX = Math.min(minX, centre.lng * kx - r); maxX = Math.max(maxX, centre.lng * kx + r);
    minY = Math.min(minY, -centre.lat - r); maxY = Math.max(maxY, -centre.lat + r);
  }
  const pad = 0.14;
  const sw = (maxX - minX) * (1 + 2 * pad) || 1;
  const sh = (maxY - minY) * (1 + 2 * pad) || 1;
  const scale = Math.min(W / sw, H / sh);
  const ox = W / 2 - ((minX + maxX) / 2) * scale;
  const oy = H / 2 - ((minY + maxY) / 2) * scale;
  const X = (p: { lng: number }) => p.lng * kx * scale + ox;
  const Y = (p: { lat: number }) => -p.lat * scale + oy;

  // graticule within the drawing
  const lngs: number[] = [];
  const lats: number[] = [];
  const lngMin = (0 - ox) / scale / kx, lngMax = (W - ox) / scale / kx;
  const latMax = -(0 - oy) / scale, latMin = -(H - oy) / scale;
  for (let v = Math.ceil(lngMin / step) * step; v <= lngMax; v += step) lngs.push(+v.toFixed(4));
  for (let v = Math.ceil(latMin / step) * step; v <= latMax; v += step) lats.push(+v.toFixed(4));

  const on = places.find((p) => p.key === active) ?? null;
  const dist = on && centre ? km(centre, on) : null;
  const readout = on
    ? readoutFor
      ? readoutFor(on, dist)
      : mode === "distance" && dist !== null
        ? `${on.name} · ${dist} km`
        : `${on.name} · ${deg(on.lat, 0.01, "N", "S")}, ${deg(on.lng, 0.01, "E", "W")}`
    : centre
      ? readoutFor
        ? readoutFor(centre, null)
        : centreName
      : label;

  return (
    <div className={s.plot}>
      <Once className={s.sheet} view={0.35} delay={150} ms={1800}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${label}: ${[centre ? `${centreName} at the centre` : "", ...places.map((p) => (centre ? `${p.name}, ${km(centre, p)} km` : p.name))].filter(Boolean).join("; ")}.`}>
          <g className={s.grid}>
            {lngs.map((v) => (
              <path key={`x${v}`} d={`M${(v * kx * scale + ox).toFixed(1)} 0V${H}`} />
            ))}
            {lats.map((v) => (
              <path key={`y${v}`} d={`M0 ${(-v * scale + oy).toFixed(1)}H${W}`} />
            ))}
          </g>
          <g className={s.ticks} aria-hidden="true">
            {lngs.map((v) => (
              <text key={`tx${v}`} x={v * kx * scale + ox + 5} y={H - 8}>
                {deg(v, step, "E", "W")}
              </text>
            ))}
            {lats.map((v) => (
              <text key={`ty${v}`} x={6} y={-v * scale + oy - 6}>
                {deg(v, step, "N", "S")}
              </text>
            ))}
          </g>

          {centre && (
            <g className={s.rings}>
              {rings.map((k, i) => {
                const rr = (k / KM_PER_DEG) * scale;
                return (
                  <g key={k} style={{ "--i": i } as React.CSSProperties} className={s.ring}>
                    <circle cx={X(centre)} cy={Y(centre)} r={rr} />
                    <text x={X(centre) + rr * 0.72 + 4} y={Y(centre) - rr * 0.72 - 4}>
                      {k} km
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          {centre && on && (
            <path key={on.key} className={`${s.route} ${touched || ctl !== undefined ? s.live : ""}`} d={`M${X(centre)} ${Y(centre)}L${X(on)} ${Y(on)}`} pathLength={1} />
          )}

          {places.map((p, i) => {
            const isOn = p.key === active;
            return (
              <g
                key={p.key}
                className={`${s.pt} ${isOn ? s.on : ""}`}
                style={{ "--i": i } as React.CSSProperties}
                onPointerEnter={() => set(p.key)}
                onClick={() => set(p.key)}
              >
                <circle className={s.hit} cx={X(p)} cy={Y(p)} r={14} />
                <circle className={s.halo} cx={X(p)} cy={Y(p)} r={9} />
                <circle className={s.dot} cx={X(p)} cy={Y(p)} r={3.5} />
                {(labels || isOn) && (
                  <text className={s.name} x={X(p) + (X(p) > W - 150 ? -12 : 12)} y={Y(p) + 4} textAnchor={X(p) > W - 150 ? "end" : "start"}>
                    {p.name}
                  </text>
                )}
              </g>
            );
          })}

          {centre && (
            <g className={`${s.centre} ${active === null ? s.on : ""}`} onPointerEnter={() => onActive && set(null)}>
              <rect x={X(centre) - 5} y={Y(centre) - 5} width="10" height="10" rx="1" />
              <text className={s.name} x={X(centre) + 12} y={Y(centre) + 4}>
                {centreName}
              </text>
            </g>
          )}
        </svg>
      </Once>
      <p className={s.readout} aria-live="polite">
        {readout}
      </p>
      {chips && (
        <ul className={s.chips} aria-label={label}>
          {places.map((p) => (
            <li key={p.key}>
              <button type="button" aria-pressed={p.key === active} onPointerEnter={() => set(p.key)} onFocus={() => set(p.key)} onClick={() => set(p.key)}>
                {p.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
