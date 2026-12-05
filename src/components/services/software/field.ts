import { monthOfJobs as words } from "../../../../content/services/custom-software-development";
import { FIRST, jobs, N, specials, TOOLS } from "./jobs";

/**
 * A month of jobs on a dial: one spoke per job, in job-number order, clockwise from the top.
 * Today each job is a mark on five rings, one ring for each tool it is typed into; special cases wait on one person at the centre.
 * As the system arrives the rings close into one record, the special cases follow their rules, and the record grows into the month's report.
 * Distances are in dial radii: the outer ring is 1.
 */
const RINGS = [1, 0.9, 0.8, 0.7, 0.6];
const RECORD = 0.84;
const START = -87;
const SPAN = 314;
const HEAD = 54;
const FOOT = 40;
const MARKED = 2418;

export type Frame = { w: number; h: number; box: { x: number; y: number; w: number; h: number }; under: number; edge: number; wide: boolean };
export type Colours = { ink: string; quiet: string; text: string; change: string; wait: string; line: string; font: string };

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const angle = (j: number) => ((START + (j / (N - 1)) * SPAN) * Math.PI) / 180;
const figure = (n: number) => n.toLocaleString("en-IN");

/** Two camera shots: the opening, a wide arc under the intro, turned so the gap is out of sight; and the dial fitted into its box */
const shots = ({ w, box, under }: Frame) => {
  const wide = Math.max(w * 0.62, 480);
  return [
    { r: wide, x: w / 2, y: under + 56 + wide, turn: 150 },
    { r: Math.min(box.w / 2, (box.h - HEAD - FOOT) / 2) / 1.08, x: box.x + box.w / 2, y: box.y + HEAD + (box.h - HEAD - FOOT) / 2, turn: 0 },
  ];
};

/** One stage's progress for a job: the change travels clockwise round the dial */
const wave = (at: number, from: number, j: number) => ease(clamp((at - from) * 1.5 - (j / N) * 0.5));

/** `at`: 0 opening, 1 today, 2 entered once, 3 rules built in, 4 the report. `settled`: 0 to 1, the opening only. */
export function draw(c: CanvasRenderingContext2D, f: Frame, colour: Colours, at: number, settled: number) {
  const [a, b] = shots(f);
  const m = ease(clamp(at));
  const R = a.r * (b.r / a.r) ** m;
  const cx = mix(a.x, b.x, m);
  const cy = mix(a.y, b.y, m);
  const turn = (mix(a.turn, b.turn, m) * Math.PI) / 180;
  const P = (r: number, th: number): [number, number] => [cx + Math.cos(th + turn) * r * R, cy + Math.sin(th + turn) * r * R];
  const labels = clamp((at - 0.8) / 0.2);
  const small = f.wide ? 13 : 11;
  const font = (size: number, weight = 500) => `${weight} ${size}px ${colour.font}`;

  c.clearRect(0, 0, f.w, f.h);
  c.lineCap = "round";
  const width = Math.max(1.25, Math.min(2.4, R * 0.0075));

  const spoke = (th: number, from: number, to: number, stroke: string, alpha: number, lw = width) => {
    if (alpha <= 0.005) return;
    const [x1, y1] = P(from, th);
    const [x2, y2] = P(to, th);
    c.globalAlpha = alpha;
    c.strokeStyle = stroke;
    c.lineWidth = lw;
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.stroke();
  };

  // the waiting lines to the one person who knows the special cases
  const centre = 0.07;
  jobs.forEach((job, j) => {
    if (!job.special) return;
    const th = angle(j);
    const reach = ease(clamp(settled * 1.6 - (j / N) * 0.6));
    const p2 = wave(at, 1, j);
    const p3 = wave(at, 2, j);
    const inner = mix(RINGS[TOOLS - 1], RECORD, p2) - mix(0.03, 0.045, p2);
    spoke(th, inner, mix(centre, inner, p3), colour.wait, 0.5 * reach * (1 - p3), Math.max(0.75, width * 0.5));
  });

  // the marks: five per job today, closing into one record
  jobs.forEach((job, j) => {
    const th = angle(j);
    const reach = ease(clamp(settled * 1.6 - (j / N) * 0.6));
    if (reach <= 0) return;
    const p2 = wave(at, 1, j);
    const p3 = wave(at, 2, j);
    const p4 = wave(at, 3, j);
    const half = mix(0.03, 0.045, p2);
    const change = job.special ? p3 : p2;
    const base = job.special ? colour.wait : colour.ink;
    for (let k = 0; k < TOOLS; k++) {
      const r = mix(RINGS[k], RECORD, p2);
      // once the rings meet, one mark stands for all five; the first also grows into the report
      const alpha = reach * (k === 0 ? 1 : 1 - p2);
      const inner = k === 0 ? r - half - p4 * (0.04 + (job.kw / 48) * 0.18) : r - half;
      spoke(th, r + half, inner, base, alpha * (1 - change) * 0.9);
      spoke(th, r + half, inner, colour.change, alpha * change);
    }
    // the rule each special case now follows
    if (job.special && p3 > 0) {
      const [x, y] = P(RECORD + 0.1, th);
      const d = Math.max(2.5, R * 0.011) * p3;
      c.globalAlpha = reach * p3;
      c.fillStyle = colour.change;
      c.beginPath();
      c.moveTo(x, y - d);
      c.lineTo(x + d, y);
      c.lineTo(x, y + d);
      c.lineTo(x - d, y);
      c.closePath();
      c.fill();
    }
  });

  // the person at the centre
  const gone = wave(at, 2, N);
  if (labels * (1 - gone) > 0.01) {
    c.globalAlpha = labels * (1 - gone);
    c.strokeStyle = colour.wait;
    c.lineWidth = 1.25;
    c.beginPath();
    c.arc(cx, cy, centre * R, 0, Math.PI * 2);
    c.stroke();
    c.fillStyle = colour.quiet;
    c.font = font(small - 1);
    c.textAlign = "center";
    c.textBaseline = "top";
    c.fillText(words.expert, cx, cy + centre * R + 8);
  }

  // the ring names, at the top of each ring, in the gap
  c.font = font(f.wide ? 12 : 10.5);
  c.textAlign = "right";
  c.textBaseline = "middle";
  const closed = wave(at, 1, 0);
  words.tools.forEach((tool, k) => {
    const [x, y] = P(mix(RINGS[k], RECORD, closed), -Math.PI / 2);
    c.globalAlpha = labels * (1 - closed);
    c.fillStyle = colour.quiet;
    c.fillText(tool, x - 10, y);
  });
  {
    const [x, y] = P(RECORD, -Math.PI / 2);
    c.globalAlpha = labels * closed;
    c.fillStyle = colour.text;
    c.fillText(words.record, x - 12, y);
  }

  // the job the next section follows
  {
    const j = MARKED - FIRST;
    const th = angle(j);
    const [x, y] = P(1.1, th);
    c.globalAlpha = labels;
    c.fillStyle = colour.quiet;
    c.font = font(small - 2);
    c.textAlign = Math.cos(th + turn) < 0 ? "right" : "left";
    c.fillText(`JOB-${MARKED}`, x, y);
  }

  // the month's report, in the middle of the dial
  const report = clamp((at - 3.15) / 0.5);
  if (report > 0) {
    const kw = jobs.reduce((n, job, j) => n + job.kw * wave(at, 3, j), 0);
    const [title, unit, line] = words.report;
    c.globalAlpha = report;
    c.textAlign = "center";
    c.textBaseline = "alphabetic";
    c.fillStyle = colour.quiet;
    c.font = font(small - 1);
    c.fillText(title, cx, cy - R * 0.17);
    const big = Math.max(22, Math.min(46, R * 0.17));
    c.font = font(big, 400);
    const value = figure(Math.round(kw));
    const unitFont = font(Math.round(big * 0.42));
    const vw = c.measureText(value).width;
    c.font = unitFont;
    const uw = c.measureText(` ${unit}`).width;
    c.font = font(big, 400);
    c.fillStyle = colour.text;
    c.textAlign = "left";
    c.fillText(value, cx - (vw + uw) / 2, cy + big * 0.32);
    c.font = unitFont;
    c.fillStyle = colour.quiet;
    c.fillText(` ${unit}`, cx - (vw + uw) / 2 + vw, cy + big * 0.32);
    c.textAlign = "center";
    c.font = font(small - 1);
    c.fillText(line, cx, cy + R * 0.2);
  }

  // the scale and the key, above the dial
  c.globalAlpha = labels;
  c.font = font(small);
  c.textBaseline = "alphabetic";
  // the label lines are as wide as the dial, or as wide as their words need, inside the box
  const [entryName, waitName] = words.legend;
  const need = c.measureText(words.scale).width + c.measureText(entryName + waitName).width + 96;
  const half = Math.min(Math.max(R * 1.08, need / 2), Math.max(R * 1.08, f.box.w / 2));
  const left = cx - half;
  const right = cx + half;
  const head = cy - R * 1.08 - 16;
  c.fillStyle = colour.quiet;
  c.textAlign = "left";
  c.fillText(words.scale, left, head);
  c.textAlign = "right";
  const waitW = c.measureText(waitName).width;
  c.fillText(waitName, right, head);
  c.fillStyle = colour.wait;
  c.fillRect(right - waitW - 26, head - 5, 16, 1.5);
  c.fillStyle = colour.quiet;
  const entryX = right - waitW - 40;
  c.fillText(entryName, entryX, head);
  c.fillStyle = colour.ink;
  c.fillRect(entryX - c.measureText(entryName).width - 16, head - 9, width, 9);

  // the measures, under the dial
  const entries = jobs.reduce((n, _, j) => n + 1 + (TOOLS - 1) * (1 - wave(at, 1, j)), 0);
  const waiting = specials - jobs.reduce((n, job, j) => n + (job.special && wave(at, 2, j) > 0.5 ? 1 : 0), 0);
  const foot = cy + R * 1.08 + 30;
  c.textAlign = "left";
  c.fillStyle = colour.quiet;
  const first = `${words.entries}  `;
  c.fillText(first, left, foot);
  c.fillStyle = colour.text;
  c.fillText(figure(Math.round(entries)), left + c.measureText(first).width, foot);
  c.textAlign = "right";
  const count = String(waiting);
  c.fillText(count, right, foot);
  c.fillStyle = colour.quiet;
  c.fillText(`${words.waiting}  `, right - c.measureText(count).width, foot);
  c.globalAlpha = 1;
}
