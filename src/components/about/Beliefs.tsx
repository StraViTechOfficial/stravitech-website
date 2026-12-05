import { Once } from "./Once";
import s from "./Beliefs.module.css";

const v = (o: Record<string, number | string>) => o as React.CSSProperties;

/* Growth is engineered: seven points scattered by chance settle onto one rising line. Drawing is 360 × 200. */
const scatter = [
  [-28, 34],
  [52, -60],
  [-46, -18],
  [30, 62],
  [-60, 40],
  [24, -48],
  [-36, 70],
];
function Engineered() {
  const pts = scatter.map(([dx, dy], i) => ({ x: 44 + i * 46, y: 168 - i * 22, dx, dy }));
  return (
    <svg viewBox="0 0 360 200" role="img" aria-label="Seven points scattered at random move into place on one rising line, and the line is drawn through them.">
      <path className={s.base} d="M24 184H336" />
      <path className={s.track} pathLength={1} d={`M${pts[0].x} ${pts[0].y}L${pts[6].x} ${pts[6].y}`} />
      {pts.map((p, i) => (
        <circle key={i} className={i === 6 ? s.lead : s.dot} style={v({ "--dx": `${p.dx}px`, "--dy": `${p.dy}px`, "--i": i })} cx={p.x} cy={p.y} r={i === 6 ? 6 : 4.5} />
      ))}
    </svg>
  );
}

/* The plan comes before the build: a written plan, then a system built from each of its lines. */
function PlanFirst() {
  const lines = [84, 114, 144];
  const blocks = [110, 136, 88];
  return (
    <svg viewBox="0 0 360 200" role="img" aria-label="A plan sheet is written, one line at a time, and each line is ticked. Then a part of the system is built from each line, in the same order.">
      <g className={s.sheet}>
        <rect x="24" y="24" width="124" height="152" rx="4" />
        <path className={s.title} d="M42 50H112" />
      </g>
      {lines.map((y, i) => (
        <g key={y} style={v({ "--i": i })}>
          <path className={s.line} pathLength={1} d={`M60 ${y}H130`} />
          <path className={s.tick} pathLength={1} d={`M41 ${y}l4 4 7-8`} />
          <path className={s.link} pathLength={1} d={`M148 ${y}H196`} />
          <rect className={i === 2 ? s.blockLast : s.block} x="196" y={y - 10} width={blocks[i]} height="20" rx="3" />
        </g>
      ))}
    </svg>
  );
}

/* Every rule needs a system: a rule written once, and the route that applies it to every request. */
function RuleSystem() {
  return (
    <svg viewBox="0 0 360 200" role="img" aria-label="A written rule says purchases above the limit go to the department head. Below it, a request travels along a route, stops at the department head, is approved and goes on to done.">
      <g className={s.rule}>
        <rect x="104" y="18" width="192" height="52" rx="4" />
        <text x="118" y="40">Purchases above the limit</text>
        <text x="118" y="58" className={s.strong}>
          go to the department head
        </text>
      </g>
      <path className={s.drop} d="M200 70V128" />
      <path className={s.route} d="M44 146H316" />
      <circle className={s.node} cx="44" cy="146" r="5" />
      <circle className={s.node} cx="316" cy="146" r="5" />
      <circle className={s.gate} cx="200" cy="146" r="14" />
      <path className={s.ok} pathLength={1} d="M194 146l4.5 4.5 8-9" />
      <circle className={s.token} cx="44" cy="146" r="5" />
      <text x="44" y="182" textAnchor="middle" className={s.cap}>
        Request
      </text>
      <text x="200" y="182" textAnchor="middle" className={s.cap}>
        Head
      </text>
      <text x="316" y="182" textAnchor="middle" className={s.cap}>
        Done
      </text>
    </svg>
  );
}

const beliefs = [
  {
    name: "Growth is engineered.",
    line: "A business grows when its direction, its people and its systems are designed to work together. We treat growth as something to build, with a plan, an owner for every goal and a way to measure it.",
    Drawing: Engineered,
  },
  {
    name: "The plan comes before the build.",
    line: "Software, a new process or a website starts from the growth plan. Every system we build has a reason your business agreed to first.",
    Drawing: PlanFirst,
  },
  {
    name: "Every rule needs a system behind it.",
    line: "A rule agreed in a meeting fades by the next quarter. Built into the way work moves, as an approval route, a reminder or a report, it holds as the business grows.",
    Drawing: RuleSystem,
  },
];

/** What the work rests on: three rows, each a statement, its drawing and the reasoning. */
export function Beliefs() {
  return (
    <section className="sec" aria-labelledby="beliefs-title">
      <div className="wrap">
        <h2 id="beliefs-title" className={s.title2}>
          What we believe about growth.
        </h2>
        <ul className={s.list}>
          {beliefs.map(({ name, line, Drawing }) => (
            <li key={name}>
              <h3>{name}</h3>
              <Once className={s.drawing} view={0.8} delay={150} ms={3300}>
                <Drawing />
              </Once>
              <p>{line}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
