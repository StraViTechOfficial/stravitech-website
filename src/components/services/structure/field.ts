import { decisionsByLevel } from "../../../../content/services/organisational-structure-consulting";

/**
 * One company of 120 people and the 140 decisions of its week, on a plane measured in dots.
 * The owner stands at (15, 0). As a crowd, everyone else stands below the owner, joined to them by a line.
 * As a structure, six heads stand on row 4 and their teams below them from row 7.
 * The week's decisions start as a pile beside the owner and each goes to the level that takes it.
 */
const { departments } = decisionsByLevel;
const GAP = 2;
const OWNER = { x: 15, y: 0 };
const HEADS_Y = 4;
const TEAM_Y = 7;
const BUS_Y = 2.3;
const NAMES_Y = 14.3;

const rand = (n: number) => {
  const v = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return v - Math.floor(v);
};

type Person = { cx: number; cy: number; tx: number; ty: number; head: boolean; dept: number; /** takes one of the week's decisions */ decides: boolean };
type Decision = { px: number; py: number; tx: number; ty: number; /** 0 team, 1 head, 2 owner */ level: number; person: number; delay: number };

/** Where each department's team block starts */
const starts = departments.reduce<number[]>((all, _, i) => [...all, i ? all[i - 1] + departments[i - 1][2] + GAP : 0], []);
const width = starts.at(-1)! + departments.at(-1)![2] - 1;
const headX = departments.map(([, , cols], i) => starts[i] + (cols - 1) / 2);

/** Tree positions first, then the crowd: a loose field below the owner, sorted left to right so each department moves a short way. */
const tree = departments.flatMap(([, people, cols], d) => [
  { tx: headX[d], ty: HEADS_Y, head: true, dept: d, decides: false },
  ...Array.from({ length: people }, (_, i) => ({ tx: starts[d] + (i % cols), ty: TEAM_Y + Math.floor(i / cols), head: false, dept: d, decides: false })),
]);
// `team` people in each block take a decision, spread through the block
departments.forEach(([, , , , team], d) => {
  const block = tree.filter((p) => p.dept === d && !p.head);
  const order = block.map((_, i) => i).sort((a, b) => rand(a * 7 + d) - rand(b * 7 + d));
  order.slice(0, team).forEach((i) => (block[i].decides = true));
});
const crowd = tree
  .map((_, i) => {
    const col = i % 17;
    const row = Math.floor(i / 17);
    return { cx: (col / 16) * width + (rand(i) - 0.5) * 1.3, cy: 3.6 + row * 1.45 + (rand(i + 300) - 0.5) * 1 };
  })
  .sort((a, b) => a.cx - b.cx);
const byTreeX = tree.map((_, i) => i).sort((a, b) => tree[a].tx - tree[b].tx || tree[a].ty - tree[b].ty);
const people: Person[] = tree.map((p) => ({ ...p, cx: 0, cy: 0 }));
byTreeX.forEach((t, k) => Object.assign(people[t], crowd[k]));

/** The pile: 20 across, 7 high, to the right of the owner */
const pile = (i: number) => ({ px: OWNER.x + 1.4 + (i % 20) * 0.42, py: OWNER.y - 1.26 + Math.floor(i / 20) * 0.42 });
const decisions: Decision[] = [];
departments.forEach(([, , , heads], d) => {
  for (let k = 0; k < heads; k++) decisions.push({ ...pile(0), tx: headX[d] + 0.75 + (k % 3) * 0.42, ty: HEADS_Y - 0.62 + Math.floor(k / 3) * 0.42, level: 1, person: -1, delay: 0 });
});
people.forEach((p, i) => p.decides && decisions.push({ ...pile(0), tx: p.tx, ty: p.ty, level: 0, person: i, delay: 0 }));
for (let k = 0; k < 9; k++) decisions.push({ ...pile(0), tx: OWNER.x + 1.4 + k * 0.42, ty: OWNER.y, level: 2, person: -1, delay: 0 });
// mixed through the pile, as a week's requests would be
const slots = decisions.map((_, i) => i).sort((a, b) => rand(a + 900) - rand(b + 900));
decisions.forEach((d, i) => {
  Object.assign(d, pile(slots[i]));
  d.delay = rand(i + 1700) * 0.45;
});

export type Frame = { w: number; h: number; box: { x: number; y: number; w: number; h: number }; under: number; wide: boolean };
export type Colours = { ink: string; quiet: string; change: string; wait: string; font: string };
type Shot = { scale: number; x: number; y: number };

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** The plane runs from -1.6 (top of the pile) to the department names, and from 0 to `width` with labels to the left */
const shots = ({ w, box, under }: Frame): [Shot, Shot] => {
  const open = Math.max(w / 36, 9);
  const labels = box.w > 600 ? 84 : 52;
  const fit = Math.min((box.w - labels) / (width + 1), box.h / 17);
  return [
    { scale: open, x: w / 2 - OWNER.x * open, y: under + 2.4 * open },
    { scale: fit, x: box.x + labels + (box.w - labels - width * fit) / 2, y: box.y + (box.h - 16 * fit) / 2 + 1.7 * fit },
  ];
};

/** `at`: 0 opening, 1 one approver, 2 six heads, 3 decided below the owner, 4 left for the owner. `settled`: 0 to 1, the opening only. */
export function draw(c: CanvasRenderingContext2D, f: Frame, colour: Colours, at: number, settled: number) {
  const [a, b] = shots(f);
  const m = ease(clamp(at));
  const cam = { scale: a.scale * (b.scale / a.scale) ** m, x: mix(a.x, b.x, m), y: mix(a.y, b.y, m) };
  const X = (x: number) => cam.x + x * cam.scale;
  const Y = (y: number) => cam.y + y * cam.scale;
  const toTree = (d: number) => ease(clamp((at - 1.15 - d * 0.06) / 0.6));
  const sorting = clamp((at - 2.1) / 0.75);
  const toOwner = ease(clamp((at - 3.15) / 0.6));
  const shown = clamp(settled * 1.4);
  // the drawing never runs under the words beside it
  const clear = (x: number) => (f.wide ? mix(1, clamp((x - f.box.x + 40) / 40), m) : 1);

  c.clearRect(0, 0, f.w, f.h);
  const r = Math.min(cam.scale * 0.27, 7);
  const sq = Math.min(cam.scale * 0.3, 7);

  // where each person stands now; the opening lifts them in from below
  const at0 = people.map((p, i) => {
    const t = toTree(p.dept);
    return { x: X(mix(p.cx, p.tx, t)), y: Y(mix(p.cy, p.ty, t)) + (1 - settled) * (24 + rand(i + 40) * 40) };
  });
  const owner = { x: X(OWNER.x), y: Y(OWNER.y) };

  // the crowd: everyone joined to the owner
  c.lineWidth = 1;
  c.strokeStyle = colour.ink;
  const fan = 1 - toTree(2.5);
  if (fan > 0) {
    c.beginPath();
    at0.forEach((p) => {
      c.moveTo(owner.x, owner.y);
      c.lineTo(p.x, p.y);
    });
    c.globalAlpha = 0.11 * fan * shown;
    c.stroke();
  }

  // the structure: owner, a bar to the six heads, and a line from each head to its team
  const lines = toTree(5);
  if (lines > 0) {
    c.beginPath();
    c.moveTo(owner.x, owner.y);
    c.lineTo(owner.x, Y(BUS_Y));
    c.moveTo(X(headX[0]), Y(BUS_Y));
    c.lineTo(X(headX.at(-1)!), Y(BUS_Y));
    headX.forEach((x) => {
      c.moveTo(X(x), Y(BUS_Y));
      c.lineTo(X(x), Y(HEADS_Y));
      c.moveTo(X(x), Y(HEADS_Y + 0.9));
      c.lineTo(X(x), Y(TEAM_Y - 0.9));
    });
    c.globalAlpha = 0.4 * lines;
    c.stroke();
  }

  // decisions that reached a person in a team fill that person
  const reached = new Map<number, number>();
  for (const d of decisions) if (d.level === 0) reached.set(d.person, clamp((sorting - d.delay) / 0.55));
  const focus = 1 - toOwner * 0.55;

  people.forEach((p, i) => {
    const { x, y } = at0[i];
    if (x < -10 || x > f.w + 10 || y < -10 || y > f.h + 10) return;
    const filled = (reached.get(i) ?? 0) >= 1;
    c.globalAlpha = (filled ? focus : 0.62) * shown * clear(x);
    c.fillStyle = filled ? colour.change : colour.ink;
    c.beginPath();
    c.arc(x, y, p.head ? r * mix(1, 1.45, toTree(p.dept)) : r, 0, 7);
    c.fill();
  });

  // the owner
  c.globalAlpha = shown;
  c.fillStyle = colour.ink;
  c.beginPath();
  c.arc(owner.x, owner.y, r * 1.8, 0, 7);
  c.fill();
  c.lineWidth = 1.5;
  c.strokeStyle = toOwner > 0.5 ? colour.change : colour.wait;
  c.beginPath();
  c.arc(owner.x, owner.y, r * 1.8 + Math.max(3, r * 0.6), 0, 7);
  c.stroke();

  // the week's decisions
  for (const d of decisions) {
    const t = d.level === 2 ? toOwner : ease(clamp((sorting - d.delay) / 0.55));
    if (d.level === 0 && t >= 1) continue;
    const x = X(mix(d.px, d.tx, t));
    const y = Y(mix(d.py, d.ty, t)) - Math.sin(t * Math.PI) * (d.level === 2 ? 0 : 1.2 * cam.scale) + (1 - settled) * 30;
    c.globalAlpha = (t > 0 ? (d.level === 2 ? 1 : focus) : 0.95) * shown * clear(x);
    c.fillStyle = t > 0 ? colour.change : colour.wait;
    c.fillRect(x - sq / 2, y - sq / 2, sq, sq);
  }

  // labels
  const write = (text: string, x: number, y: number, alpha: number, align: CanvasTextAlign = "left") => {
    if (alpha <= 0) return;
    c.globalAlpha = alpha;
    c.textAlign = align;
    c.fillText(text, x, y);
  };
  c.font = `500 ${f.wide ? 13 : 11}px ${colour.font}`;
  c.fillStyle = colour.quiet;
  const counted = (level: number) => decisions.filter((d) => d.level === level && (level === 2 ? toOwner >= 0.5 : clamp((sorting - d.delay) / 0.55) >= 1)).length;
  const left = X(0) - (f.box.w > 600 ? 26 : 14);
  const levels = clamp(at * 3 - 5);
  decisionsByLevel.levels.forEach((name, i) => {
    const y = Y([OWNER.y, HEADS_Y, TEAM_Y + 2.5][i]) + 4;
    const n = counted(2 - i);
    if (i === 0) write(name, at < 1.6 ? owner.x - r * 3 - 6 : left, y, (at < 1.6 ? 1 - levels : levels) * shown, "right");
    else write(name, left, y, levels, "right");
    write(String(n), left, y + (f.wide ? 18 : 15), n ? clamp(sorting * 4) : 0, "right");
  });
  if (f.wide && cam.scale > 15) departments.forEach(([name, , cols], d) => write(name, X(starts[d] + (cols - 1) / 2), Y(NAMES_Y), toTree(5) * clear(X(starts[d])), "center"));
  c.globalAlpha = 1;
}
