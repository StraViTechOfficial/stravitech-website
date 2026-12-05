/**
 * Four small drawings in fine lines, one for each reason Home gives.
 * `In` appears and `Draw` is drawn `t` seconds after the drawing starts; both are simply there when nothing moves.
 */
type Part = React.SVGProps<SVGPathElement> & { t: number };
const after = (t: number) => ({ "--t": `${t.toFixed(2)}s` }) as React.CSSProperties;
const In = ({ t, ...p }: Part) => <path data-in="" style={after(t)} {...p} />;
const Draw = ({ t, ...p }: Part) => <path data-draw="" pathLength={1} style={after(t)} {...p} />;
const Label = ({ t, ...p }: React.SVGProps<SVGTextElement> & { t?: number }) => <text data-in={t === undefined ? undefined : ""} style={t === undefined ? undefined : after(t)} {...p} />;
const list = (n: number) => Array.from({ length: n }, (_, i) => i);
const r1 = (n: number) => n.toFixed(1);

/** Goals, numbers and operations all lead to one outcome. */
const Outcome = () => (
  <>
    {["Goals", "Numbers", "Operations"].map((name, k) => {
      const y = 35 + k * 80;
      return (
        <g key={name}>
          <text y={y + 5}>{name}</text>
          {list(9).map((i) => (
            <Draw key={i} t={k * 0.25 + i * 0.02} d={`M96 ${y + (i - 4) * 6}C210 ${y + (i - 4) * 6} 220 115 338 115`} />
          ))}
        </g>
      );
    })}
    <In t={1.3} data-solid="" d="M331 115a7 7 0 1 0 14 0a7 7 0 1 0-14 0" />
    <Label t={1.4} data-main="" x="356" y="120">
      Outcome
    </Label>
  </>
);

/** The plan is an outline; the same people fill it in. */
const programme: [string, number, number][] = [
  ["Processes", 134, 108],
  ["Roles", 188, 120],
  ["Systems", 242, 132],
  ["Digital presence", 308, 132],
];
const Programme = () => (
  <>
    {programme.map(([name, x, w], k) => {
      const y = 22 + k * 54;
      return (
        <g key={name}>
          <text y={y + 18}>{name}</text>
          <path data-plan="" d={`M${x} ${y}h${w}v26h${-w}z`} />
          {list(w / 6 - 1).map((i) => (
            <In key={i} t={k * 0.35 + i * 0.02} data-main="" d={`M${x + 6 + i * 6} ${y + 5}v16`} />
          ))}
        </g>
      );
    })}
    <path data-plan="" d="M334 11h14v10h-14z" />
    <text x="358" y="21">Strategy</text>
    <path data-main="" d="M335 36v10M341 36v10M347 36v10" />
    <text x="358" y="46">Execution</text>
  </>
);

/** One owner, all the way round from the commitment to the result. */
const spoke = (i: number) => {
  const a = ((i * 5 - 90) * Math.PI) / 180;
  const at = (r: number) => `${r1(220 + r * Math.cos(a))} ${r1(130 + r * Math.sin(a))}`;
  return `M${at(78)}L${at(94)}`;
};
const Owner = () => (
  <>
    <path d={list(72).map(spoke).join("")} />
    {list(72).map((i) => (
      <In key={i} t={0.2 + i * 0.02} data-main="" d={spoke(i)} />
    ))}
    <path data-solid="" d="M214 22a6 6 0 1 0 12 0a6 6 0 1 0-12 0" />
    <text x="202" y="27" textAnchor="end">Commitment</text>
    <Label t={1.65} data-main="" x="238" y="27">
      Result
    </Label>
    <text x="220" y="135" textAnchor="middle" data-main="">One owner</text>
  </>
);

/** Progress is checked at every review until it reaches the goal. */
const bars = list(56).map((i) => ({ x: i * 8, h: 12 + 150 * (i / 55) ** 1.7 }));
const reviews = [18, 37, 55];
const Progress = () => (
  <>
    <path data-plan="" d="M0 36H440" />
    <text y="25">Goal</text>
    {bars.map(({ x, h }, i) => (
      <In key={x} t={i * 0.028} data-main={reviews.includes(i) ? "" : undefined} d={`M${x} 198v${r1(-h)}`} />
    ))}
    {reviews.map((i, n) => (
      <g key={i}>
        <In t={i * 0.028 + 0.1} data-solid="" d={`M${bars[i].x - 4} ${r1(198 - bars[i].h)}a4 4 0 1 0 8 0a4 4 0 1 0-8 0`} />
        <Label t={i * 0.028 + 0.1} x={bars[i].x + (n === 2 ? 4 : 0)} y="222" textAnchor={n === 2 ? "end" : "middle"}>
          Review {n + 1}
        </Label>
      </g>
    ))}
  </>
);

export const reasons = [
  {
    name: "Business-first thinking",
    line: "We start from your goals, your numbers and how your operations really run. Every recommendation is tied to a clear business outcome.",
    label: "Lines from goals, numbers and operations meet at one outcome.",
    Drawing: Outcome,
  },
  {
    name: "Strategy and execution together",
    line: "The partner that builds your growth plan also puts it into practice: processes, roles, systems and digital presence, delivered as one programme.",
    label: "Processes, roles, systems and digital presence are outlined as a plan, then filled in as the work is done.",
    Drawing: Programme,
  },
  {
    name: "Ownership and accountability",
    line: "We take ownership of the work as if the business were our own, and stay accountable for the results we commit to.",
    label: "A full circle with one owner, from the commitment round to the result.",
    Drawing: Owner,
  },
  {
    name: "Measurable progress",
    line: "Clear goals, regular reviews and transparent reporting. You always know what has been done, what it has changed and what comes next.",
    label: "Progress rises through three reviews and reaches the goal.",
    Drawing: Progress,
  },
];
