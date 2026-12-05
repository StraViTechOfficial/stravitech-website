import { quarterOnOneBoard as words } from "../../../../content/services/operations-management-system";
import { D, figures, jobs, MARKED, monthStarts, MOVED, N, rankOnBoard } from "./jobs";

/**
 * A quarter of jobs as a heatmap: one row per job, one column per working day. A square is a day of work or a day of waiting,
 * and the small upright mark on each row is the day promised to the customer.
 * On the board the rows sort by promise and the waits shorten; the alerts close the last gaps; the report keeps only the handover days.
 */
export type Frame = { w: number; h: number; box: { x: number; y: number; w: number; h: number }; under: number; edge: number; wide: boolean };
export type Colours = { ink: string; text: string; change: string; wait: string; line: string; bg: string; font: string };

const HEAD = 58;
const FOOT = 34;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const figure = (n: number) => Math.round(n).toLocaleString("en-IN");

/** Two shots: the grid large under the intro, and the grid fitted to its box */
const shots = (f: Frame) => {
  const inner = f.w - 2 * f.edge;
  const k1 = Math.min(f.box.w / D, (f.box.h - HEAD - FOOT) / N);
  const b = { x: f.box.x + f.box.w - D * k1, y: f.box.y + HEAD, k: k1 };
  const k0 = Math.max(k1, inner / D);
  const a = { x: f.edge + (inner - D * k0) / 2, y: f.under + 48, k: k0 };
  return [a, b];
};

/** `at`: 0 opening, 1 today, 2 one board, 3 alerts, 4 the report. `settled`: 0 to 1, the opening only. */
export function draw(c: CanvasRenderingContext2D, f: Frame, colour: Colours, at: number, settled: number) {
  const [a, b] = shots(f);
  const m = ease(clamp(at));
  const k = mix(a.k, b.k, m);
  const gx = mix(a.x, b.x, m);
  const gy = mix(a.y, b.y, m);
  const sq = Math.max(1.5, k * 0.78);
  const pad = (k - sq) / 2;
  const labels = clamp((at - 0.6) / 0.35);
  const toBoard = (j: number) => ease(clamp((at - 1) * 1.5 - (j / N) * 0.5));
  const shorter = ease(clamp((at - 1.2) * 1.4));
  const alerted = ease(clamp((at - 2.05) * 1.5));
  const report = ease(clamp(at - 3));
  const board = clamp((at - 1.35) * 2.5);
  const small = f.wide ? 13 : 11;
  const font = (size: number, weight = 500) => `${weight} ${size}px ${colour.font}`;

  c.clearRect(0, 0, f.w, f.h);
  c.textBaseline = "middle";

  // the days arrive from the left
  const shown = (day: number) => (settled >= 1 ? 1 : clamp(settled * (D + 12) - day));

  // the grid itself: a faint dot for every day of every row
  c.fillStyle = colour.line;
  for (let r = 0; r < N; r++) {
    const y = gy + r * k + k / 2;
    if (y > f.h) break;
    for (let d = 0; d < D; d++) {
      c.globalAlpha = shown(d);
      c.fillRect(gx + d * k + k / 2 - 0.75, y - 0.75, 1.5, 1.5);
    }
  }

  // month names over the grid
  c.globalAlpha = labels;
  c.font = font(small - 1);
  c.textAlign = "left";
  c.fillStyle = colour.ink;
  monthStarts.forEach(([d, name]) => {
    c.fillRect(gx + d * k, gy - 16, 1, 8);
    c.fillText(name, gx + d * k + 5, gy - 12);
  });

  const rows: { y: number; x0: number; x1: number; promise: number }[] = [];
  jobs.forEach((job, j) => {
    const y = gy + mix(j, rankOnBoard[j], toBoard(j)) * k;
    // the alerts close each job's gap a moment apart
    const fix = ease(clamp(alerted * 1.6 - (rankOnBoard[j] / N) * 0.6));
    const waits = job.before.map((w, i) => mix(mix(w, job.board[i], shorter), job.after[i], fix));
    const last = job.s + job.work.reduce((x, y) => x + y, 0) + waits.reduce((x, y) => x + y, 0) - 1;
    const promise = mix(job.p, job.p2, fix);
    rows.push({ y, x0: gx + job.s * k, x1: gx + (last + 1) * k, promise });
    if (y > f.h) return;

    // while the alerts are raised, the jobs without one step back
    const step = job.alert < 0 ? mix(1, 0.32, alerted * (1 - report)) : 1;
    let t = job.s;
    const cell = (day: number, fill: string, alpha: number) => {
      c.globalAlpha = alpha * shown(day);
      c.fillStyle = fill;
      c.fillRect(gx + day * k + pad, y + pad, sq, sq);
    };
    for (let s = 0; s < 4; s++) {
      for (let i = 0; i < job.work[s]; i++, t++) {
        const handover = s === 3 && i === job.work[s] - 1;
        // on the board the work is tracked; in the report only the handover day keeps its colour
        const fill = report > 0.5 ? (handover ? colour.change : colour.ink) : board > 0.5 ? colour.change : colour.text;
        const alpha = mix(mix(0.78, 0.92, board) * step, handover ? 1 : 0.3, report);
        cell(t, fill, alpha);
      }
      if (s < 3) {
        const w = waits[s];
        for (let i = 0; i < Math.ceil(w - 0.001); i++) cell(t + i, labels > 0.5 ? colour.wait : colour.ink, mix(0.9 * step, 0.3, report) * Math.min(1, w - i));
        t += w;
      }
    }
  });

  // the promised days
  c.lineWidth = 1.5;
  rows.forEach((r, j) => {
    if (r.y > f.h) return;
    c.globalAlpha = shown(jobs[j].p) * mix(0.85, 1, report);
    c.strokeStyle = j === MOVED && alerted > 0.5 ? colour.wait : colour.text;
    const x = gx + (r.promise + 1) * k;
    c.beginPath();
    c.moveTo(x, r.y + 0.5);
    c.lineTo(x, r.y + k - 0.5);
    c.stroke();
  });

  // the alerts, each on the day it was raised
  if (alerted > 0 && report < 1) {
    c.strokeStyle = colour.text;
    c.lineWidth = 1.5;
    jobs.forEach((job, j) => {
      if (job.alert < 0) return;
      c.globalAlpha = clamp(alerted * 2 - (rankOnBoard[j] / N) * 0.6) * (1 - report);
      const x = gx + job.alert * k;
      c.strokeRect(x - 1.5, rows[j].y - 1.5, k + 3, k + 3);
    });
  }

  // labels for the marked job and the moved date, each on the canvas colour so the squares do not show through
  const tag = (text: string, x: number, y: number, align: "left" | "right", alpha: number) => {
    if (alpha <= 0) return;
    c.font = font(small - 1);
    const w = c.measureText(text).width;
    const left = align === "right" ? x - w : x;
    c.globalAlpha = alpha;
    c.fillStyle = colour.bg;
    c.fillRect(left - 4, y - small * 0.7, w + 8, small * 1.4);
    c.fillStyle = colour.text;
    c.textAlign = align;
    c.fillText(text, x, y);
  };
  const marked = rows[MARKED];
  tag(words.marked, marked.x0 - 8, marked.y + k / 2, "right", labels);
  const moved = rows[MOVED];
  tag(words.moved, moved.x0 - 8, moved.y + k / 2, "right", clamp(alerted * 2 - 1));

  // the scale, the key and the two measures
  const top = f.box.y + 14;
  const left = f.box.x;
  const right = f.box.x + f.box.w;
  c.globalAlpha = labels;
  c.font = font(small);
  c.textAlign = "left";
  c.fillStyle = colour.ink;
  c.fillText(words.scale, left, top);
  // the key, right to left
  c.textAlign = "right";
  let x = right;
  const key = (name: string, mark: (x: number) => void) => {
    c.fillStyle = colour.ink;
    c.fillText(name, x, top);
    x -= c.measureText(name).width + 10;
    mark(x);
    x -= 22;
  };
  const [work, wait, promised] = words.legend;
  if (f.wide) {
    key(promised, (x) => {
      c.strokeStyle = colour.text;
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(x - 1, top - 5);
      c.lineTo(x - 1, top + 5);
      c.stroke();
    });
  }
  key(wait, (x) => {
    c.fillStyle = colour.wait;
    c.fillRect(x - 7, top - 3.5, 7, 7);
  });
  key(report > 0.5 ? words.handed : work, (x) => {
    c.fillStyle = board > 0.5 ? colour.change : colour.text;
    c.fillRect(x - 7, top - 3.5, 7, 7);
  });

  const waiting = mix(mix(figures.waitBefore, figures.waitBoard, shorter), figures.waitAfter, alerted);
  const late = at < 2 ? mix(figures.lateBefore, figures.lateBoard, shorter) : mix(figures.lateBoard, figures.lateAfter, alerted);
  const foot = f.box.y + f.box.h - 8;
  c.textAlign = "left";
  c.fillStyle = colour.ink;
  const first = `${words.waiting}  `;
  c.fillText(first, left, foot);
  c.fillStyle = colour.text;
  c.fillText(figure(waiting), left + c.measureText(first).width, foot);
  c.textAlign = "right";
  c.fillText(figure(late), right, foot);
  c.fillStyle = colour.ink;
  c.fillText(`${words.late}  `, right - c.measureText(figure(late)).width, foot);
  c.globalAlpha = 1;
}
