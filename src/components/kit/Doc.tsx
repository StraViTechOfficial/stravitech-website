import d from "./doc.module.css";

/**
 * A working document on white paper: one long sheet seen through a window, a part at a time.
 * The form itself (labels, rules, empty boxes) is always printed; `show` writes an entry into it.
 * `pen` is true only while that entry is being written, and shows the pen at work.
 */
const on = (v?: boolean) => (v ? "" : undefined);
type Tone = "stop" | "done";
type Mark = { show: boolean; pen?: boolean; tone?: Tone };

export function Doc({ title, owner, part, children }: { title: string; owner: string; part: number; children: React.ReactNode }) {
  return (
    <div className={d.doc}>
      <div className={d.head}>
        <b>{title}</b>
        <span>{owner}</span>
      </div>
      <div className={d.window}>
        <div className={d.sheet} style={{ "--part": part } as React.CSSProperties}>
          {children}
        </div>
      </div>
    </div>
  );
}

export const Part = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className={d.part}>
    <div className={d.label}>{label}</div>
    {children}
  </div>
);

const Pen = ({ path }: { path?: string }) => (
  <svg className={d.pen} data-path={on(!!path)} style={path ? { offsetPath: `path("${path}")` } : undefined} width="34" height="34" viewBox="0 0 34 34">
    <path d="M1 33l3-10L24 3a4 4 0 0 1 5.6 0L31 4.4a4 4 0 0 1 0 5.6L11 30z" />
    <path d="M4 23l7 7M20 7l7 7" />
  </svg>
);

/** A line drawn by hand: a circle, an underline, an arrow, a tick. */
const strokes = {
  circle: { w: 168, h: 92, path: "M98 7C50 1 6 14 5 46c-1 28 38 41 82 40 44-1 77-16 76-42C162 18 118 4 66 11" },
  under: { w: 240, h: 14, path: "M2 8C56 3 120 4 238 6" },
  up: { w: 40, h: 84, path: "M4 78C38 72 42 22 8 10L20 4L8 10L16 22" },
  tick: { w: 26, h: 24, path: "M3 13l7 8L24 3" },
};
export function Ink({ kind, show, pen, tone = "stop" }: Mark & { kind: keyof typeof strokes }) {
  const { w, h, path } = strokes[kind];
  return (
    <span className={d.ink} data-kind={kind} data-show={on(show)} data-tone={tone} style={{ width: w, height: h }}>
      <svg width={w} height={h}>
        <path pathLength="1" d={path} />
      </svg>
      {pen && <Pen path={path} />}
    </span>
  );
}

/** A note written by hand, left to right. */
export const Note = ({ show, pen, tone = "stop", children }: Mark & { children: React.ReactNode }) => (
  <span className={d.note} data-show={on(show)} data-tone={tone}>
    <span>
      <span>{children}</span>
    </span>
    {pen && (
      <i>
        <Pen />
      </i>
    )}
  </span>
);

/** One turn of a conversation. */
export const Say = ({ who, show, reply, children }: { who: string; show: boolean; reply?: boolean; children: React.ReactNode }) => (
  <div className={d.say} data-show={on(show)} data-reply={on(reply)}>
    <span>{who}</span>
    <p>{children}</p>
  </div>
);

/** How work moves, start to finish. `at` is the step the travelling item has reached. */
export function Flow({ show, steps, item, at, stuck }: { show: boolean; steps: { name: string; mark?: React.ReactNode }[]; item: string; at: number; stuck?: boolean }) {
  return (
    <div className={d.flow} data-show={on(show)}>
      <em data-stuck={on(stuck)} style={{ "--at": at } as React.CSSProperties}>
        <span>{item}</span>
      </em>
      {steps.map((s, i) => (
        <div key={s.name} style={{ "--i": i } as React.CSSProperties}>
          <b>{s.name}</b>
          {s.mark}
        </div>
      ))}
    </div>
  );
}

/** Ranked entries that arrive in one order and sort into another. `rank` is each entry's place, from 0. */
export function Ranked({ show, sorted, items, children }: { show: boolean; sorted: boolean; items: { title: string; from: number; rank: number; note?: React.ReactNode }[]; children?: React.ReactNode }) {
  return (
    <div className={d.ranked}>
      {items.map((_, i) => (
        <i key={i}>{i + 1}</i>
      ))}
      {items.map((t) => (
        <div key={t.title} data-show={on(show)} data-up={on(t.rank < t.from)} style={{ "--row": sorted ? t.rank : t.from } as React.CSSProperties}>
          <b>{t.title}</b>
          {t.note}
        </div>
      ))}
      {children}
    </div>
  );
}

/** A box on the form, ticked by hand. */
export const Check = ({ show, pen, children }: Mark & { children: React.ReactNode }) => (
  <div className={d.check}>
    <i>
      <Ink kind="tick" show={show} pen={pen} tone="done" />
    </i>
    <b>{children}</b>
  </div>
);

/** Something being made: its name, and how far along it is. */
export const Track = ({ title, stops, at }: { title: string; stops: string[]; at: number }) => (
  <div className={d.track}>
    <b>{title}</b>
    <ol style={{ "--done": Math.max(0, at) / (stops.length - 1) } as React.CSSProperties}>
      {stops.map((s, i) => (
        <li key={s} data-done={on(i <= at)}>
          {s}
        </li>
      ))}
    </ol>
  </div>
);

/** A progress line rising to its goal. No scale: it shows direction, not a claim. */
export const Trend = ({ show, goal }: { show: boolean; goal: string }) => (
  <div className={d.trend} data-show={on(show)}>
    <span>{goal}</span>
    <svg viewBox="0 0 680 130" preserveAspectRatio="none">
      <path className={d.goal} d="M0 12h680" />
      <path className={d.rise} pathLength="1" d="M0 118L110 108 220 112 330 76 440 62 550 30 672 12" />
    </svg>
  </div>
);

/** Several boxes ticked one after another. */
export const Checks = ({ label, show, items }: { label: string; show: boolean; items: string[] }) => (
  <div>
    <div className={d.label}>{label}</div>
    <div className={d.checks}>
      {items.map((t, i) => (
        <div key={t} style={{ "--wait": `${i * 250}ms` } as React.CSSProperties}>
          <Check show={show}>{t}</Check>
        </div>
      ))}
    </div>
  </div>
);
