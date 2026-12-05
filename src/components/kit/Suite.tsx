import { Banknote, House, type LucideIcon, Package, ShieldCheck, Target, Users } from "lucide-react";
import { MacWindow } from "./Mac";
import s from "./suite.module.css";

/** "Your business": the sample company's own app, in a light Mac window. Used on How we work. */
export type Hue = "blue" | "violet" | "teal" | "green" | "amber";
export const hue = (h: Hue) => ({ "--hue": `var(--hue-${h})`, "--hue-wash": `var(--hue-${h}-wash)` }) as React.CSSProperties;
export const on = (v?: boolean) => (v ? "" : undefined);

const nav: [string, LucideIcon][] = [
  ["Home", House],
  ["Growth plan", Target],
  ["Approvals", ShieldCheck],
  ["Orders", Package],
  ["Payments", Banknote],
  ["People", Users],
];

export const Suite = ({ page, title, end, children }: { page: string; title: string; end?: React.ReactNode; children: React.ReactNode }) => (
  <MacWindow accent="--biz">
    <div className={s.suite}>
      <aside>
        <p>
          <i>Y</i>Your business
        </p>
        {nav.map(([name, I]) => (
          <span key={name} data-on={on(name === page)}>
            <I size={17} strokeWidth={1.9} />
            {name}
          </span>
        ))}
      </aside>
      <main>
        <header>
          <b>{title}</b>
          {end}
        </header>
        {children}
      </main>
    </div>
  </MacWindow>
);

/** A window with a title and no sidebar. */
export const Sheet = ({ icon, title, end, children }: { icon: LucideIcon; title: string; end?: React.ReactNode; children: React.ReactNode }) => (
  <MacWindow accent="--biz">
    <div className={s.sheet}>
      <header>
        <Tile icon={icon} hue="teal" size={30} />
        <b>{title}</b>
        {end}
      </header>
      {children}
    </div>
  </MacWindow>
);

export const Tile = ({ icon: I, hue: h, size = 34 }: { icon: LucideIcon; hue: Hue; size?: number }) => (
  <span className={s.tile} style={{ ...hue(h), width: size, height: size }}>
    <I size={size * 0.54} strokeWidth={2} />
  </span>
);

export const Btn = ({ cur, press, done, children }: { cur?: string; press?: boolean; done?: boolean; children: React.ReactNode }) => (
  <span className={s.btn} data-cur={cur} data-press={on(press)} data-done={on(done)}>
    {children}
  </span>
);

export const Tag = ({ hue: h, children }: { hue: Hue; children: React.ReactNode }) => (
  <span className={s.tag} style={hue(h)}>
    {children}
  </span>
);

/** Something that arrives during the story. It keeps its place until then. */
export const Arrive = ({ show, i = 0, className = "", style, children }: { show: boolean; i?: number; className?: string; style?: React.CSSProperties; children: React.ReactNode }) => (
  <div className={`${s.arrive} ${className}`} data-show={on(show)} style={{ ...style, "--i": i } as React.CSSProperties}>
    {children}
  </div>
);

/** A whole number that counts up to its value. */
export const Num = ({ n }: { n: number }) => <span className={s.num} style={{ "--count": n } as React.CSSProperties} />;

/** How much of something is done, from 0 to 1. */
export const Meter = ({ v }: { v: number }) => (
  <span className={s.meter}>
    <i style={{ transform: `scaleX(${v})` }} />
  </span>
);

export const Notice = ({ show, icon, hue: h, title, note }: { show: boolean; icon: LucideIcon; hue: Hue; title: string; note: string }) => (
  <Arrive show={show} className={s.notice}>
    <Tile icon={icon} hue={h} />
    <span>
      <b>{title}</b>
      {note}
    </span>
  </Arrive>
);
