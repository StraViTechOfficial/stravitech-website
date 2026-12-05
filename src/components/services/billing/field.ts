import { monthOfInvoices as words } from "../../../../content/services/billing-invoicing-software";
import { average, BIN, bin, BINS, disputed, MARKED, N, stillDisputed, wait } from "./invoices";

/**
 * A month of invoices as a histogram: each invoice is a square standing in the column of its days from delivery to payment.
 * Three columns of squares to a five-day bin. As billing improves the squares move left, state by state.
 */
const HEAD = 46;
const FOOT = 34;
const AXIS = 46;
const ACROSS = 3;

export type Frame = { w: number; h: number; box: { x: number; y: number; w: number; h: number }; under: number; edge: number; wide: boolean };
export type Colours = { ink: string; text: string; change: string; wait: string; line: string; bg: string; font: string };

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const figure = (n: number) => Math.round(n).toLocaleString("en-IN");

/** for each state, each invoice's column and its place in the column (invoices stack in LR order) */
const places = wait.map((days) => {
  const filled = Array(BINS).fill(0);
  return days.map((d) => {
    const c = bin(d);
    return [c, filled[c]++];
  });
});
const tallest = (s: number) => Math.max(...places[s].map(([, k]) => Math.floor(k / ACROSS) + 1));
const ROWS = Math.max(...wait.map((_, s) => tallest(s)));
const averages = wait.map((_, s) => average(s));
const within = wait.map((days) => days.filter((d) => d <= 45).length);

type Plot = { left: number; bottom: number; col: number; step: number };
const plot = (x: number, y: number, w: number, h: number, rows: number): Plot => {
  const col = w / BINS;
  return { left: x, bottom: y + h, col, step: Math.min((col * 0.84) / ACROSS, h / rows) };
};
const at = (p: Plot, [c, k]: number[]) => [p.left + c * p.col + (p.col - ACROSS * p.step) / 2 + ((k % ACROSS) + 0.5) * p.step, p.bottom - (Math.floor(k / ACROSS) + 0.5) * p.step];

/** `at`: 0 opening, 1 today, 2 billed on delivery, 3 rates from the contract, 4 reminders and matching. `settled`: 0 to 1, the opening only. */
export function draw(c: CanvasRenderingContext2D, f: Frame, colour: Colours, now: number, settled: number) {
  const inner = f.w - 2 * f.edge;
  const stripH = Math.max(90, Math.min(210, f.h - f.under - 110));
  const strip = plot(f.edge, f.under + 56, inner, stripH, tallest(0));
  const box = plot(f.box.x, f.box.y + HEAD, f.box.w, f.box.h - HEAD - FOOT - AXIS, ROWS);
  const small = f.wide ? 13 : 11;
  const font = (size: number, weight = 500) => `${weight} ${size}px ${colour.font}`;
  const labels = clamp((now - 0.6) / 0.35);
  const m1 = ease(clamp(now));
  /** the step under way, 1 to 3, and how far along it is */
  const k = Math.min(3, Math.max(1, Math.floor(now)));
  const u = clamp(now - k);
  const mine = (i: number) => ease(clamp(u * 1.5 - (i / N) * 0.5));
  const step = mix(strip.step, box.step, m1);
  const S = Math.max(1.5, step * 0.74);

  c.clearRect(0, 0, f.w, f.h);
  c.textBaseline = "middle";

  // the baseline and the scale under it
  const left = mix(strip.left, box.left, m1);
  const col = mix(strip.col, box.col, m1);
  const bottom = mix(strip.bottom, box.bottom, m1);
  c.globalAlpha = clamp(settled * 2);
  c.strokeStyle = colour.line;
  c.lineWidth = 1;
  c.beginPath();
  c.moveTo(left, bottom + 4);
  c.lineTo(left + col * BINS, bottom + 4);
  c.stroke();
  c.globalAlpha = labels;
  c.font = font(small);
  c.fillStyle = colour.ink;
  c.textAlign = "center";
  const every = f.wide ? 3 : 6;
  for (let b = 0; b < BINS - 1; b += every) c.fillText(String(b * BIN), left + b * col, bottom + 18);
  c.fillText(`${(BINS - 1) * BIN}+`, left + (BINS - 0.5) * col, bottom + 18);
  c.textAlign = "left";
  c.fillText(words.axis, left, bottom + 38);

  // the invoices
  const reach = (i: number) => (settled >= 1 ? 1 : ease(clamp(settled * 1.7 - (places[0][i][0] / BINS) * 0.7)));
  const where = (i: number) => {
    if (now <= 1) {
      const [ax, ay] = at(strip, places[0][i]);
      const [bx, by] = at(box, places[0][i]);
      return [mix(ax, bx, m1), mix(ay, by, m1)];
    }
    const [ax, ay] = at(box, places[k - 1][i]);
    const [bx, by] = at(box, places[k][i]);
    const t = mine(i);
    return [mix(ax, bx, t), mix(ay, by, t)];
  };
  /** 0 not yet changed, 1 changed: billed on delivery, or its dispute never started */
  const changed = (i: number) => {
    if (now <= 1) return 0;
    const first = k > 1 || mine(i) > 0.5;
    if (!disputed.has(i)) return first ? 1 : 0;
    if (stillDisputed.has(i)) return 0;
    return k > 2 || (k === 2 && mine(i) > 0.5) ? 1 : 0;
  };
  const marked = where(MARKED);
  for (let i = 0; i < N; i++) {
    const grow = reach(i);
    if (grow <= 0) continue;
    const [x, y] = where(i);
    const sz = S * grow;
    const amber = disputed.has(i) && !changed(i) && labels > 0;
    c.globalAlpha = changed(i) || amber ? 1 : 0.85;
    c.fillStyle = changed(i) ? colour.change : amber ? colour.wait : colour.ink;
    c.fillRect(x - sz / 2, y - sz / 2, sz, sz);
  }

  // the average, moving with the squares
  const A = now <= 1 ? averages[0] : mix(averages[k - 1], averages[k], ease(u));
  const ax = left + (A / BIN) * col;
  const top = bottom - ROWS * step;
  c.globalAlpha = labels * 0.7;
  c.strokeStyle = colour.text;
  c.setLineDash([3, 3]);
  c.beginPath();
  c.moveTo(ax, bottom + 4);
  c.lineTo(ax, top - 6);
  c.stroke();
  c.setLineDash([]);
  c.globalAlpha = labels;
  c.font = font(small);
  c.textAlign = "left";
  c.fillStyle = colour.ink;
  const lead = `${words.average} `;
  c.fillText(lead, ax + 6, top - 4);
  c.font = font(small + 1, 600);
  c.fillStyle = colour.text;
  c.fillText(`${figure(A)} days`, ax + 6 + c.measureText(lead).width, top - 4);

  // the marked trip
  if (labels > 0) {
    const [x, y] = marked;
    c.globalAlpha = labels;
    c.strokeStyle = colour.text;
    c.strokeRect(x - S / 2 - 2.5, y - S / 2 - 2.5, S + 5, S + 5);
    c.font = font(small - 1);
    c.textAlign = "right";
    const w = c.measureText(words.marked).width;
    c.fillStyle = colour.bg;
    c.fillRect(x - S - 12 - w, y - small * 0.75, w + 8, small * 1.5);
    c.fillStyle = colour.text;
    c.fillText(words.marked, x - S - 8, y);
  }

  // the scale, the key and the two measures
  const head = f.box.y + 14;
  const right = f.box.x + f.box.w;
  c.globalAlpha = labels;
  c.font = font(small);
  c.textAlign = "left";
  c.fillStyle = colour.ink;
  c.fillText(words.scale, f.box.x, head);
  const [one, held] = words.legend;
  c.textAlign = "right";
  const heldW = c.measureText(held).width;
  c.fillText(held, right, head);
  c.fillStyle = colour.wait;
  c.fillRect(right - heldW - 18, head - 3, 6, 6);
  const oneX = right - heldW - 36;
  c.fillStyle = colour.ink;
  c.fillText(one, oneX, head);
  c.fillRect(oneX - c.measureText(one).width - 14, head - 3, 6, 6);

  const foot = f.box.y + f.box.h - 8;
  const paid = now <= 1 ? within[0] : mix(within[k - 1], within[k], ease(u));
  const [avgName, paidName] = words.measures;
  c.textAlign = "left";
  c.fillStyle = colour.ink;
  const first = `${avgName}  `;
  c.fillText(first, f.box.x, foot);
  c.fillStyle = colour.text;
  c.fillText(figure(A), f.box.x + c.measureText(first).width, foot);
  c.textAlign = "right";
  c.fillText(figure(paid), right, foot);
  c.fillStyle = colour.ink;
  c.fillText(`${paidName}  `, right - c.measureText(figure(paid)).width, foot);
  c.globalAlpha = 1;
}
