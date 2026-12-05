import { monthOfOrders } from "../../../../content/services/business-process-improvement";
import { CHECK, isSentBack, measure, N, orders, pieces } from "./orders";

/**
 * A month of orders as lines on a plane: x in hours from the order to dispatch, y one row per order, in the order they came in.
 * Work is a solid bar, a wait at a handover a thin amber line, an order sent back a wait and the work again at the end.
 * As the process improves, the waits shrink, the returns close and every line settles to the same length.
 */
const HOURS = 57;
const TICKS = [0, 12, 24, 36, 48];

export type Frame = { w: number; h: number; box: { x: number; y: number; w: number; h: number }; under: number; edge: number; wide: boolean };
export type Colours = { ink: string; quiet: string; text: string; change: string; wait: string; line: string; font: string };

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** Two camera shots: the opening, wide under the intro, and the chart fitted into its box */
const HEAD = 46;
const FOOT = 34;
const shots = ({ w, box, under, edge }: Frame) => [
  { sx: (w - 2 * edge) / HOURS, sy: 6, x: edge, y: under + 24 },
  { sx: box.w / HOURS, sy: (box.h - HEAD - FOOT) / N, x: box.x, y: box.y + HEAD },
];

/** One stage's progress for a row: rows further down follow a little later, like a wave */
const wave = (at: number, from: number, row: number) => ease(clamp((at - from) * 1.5 - (row / N) * 0.5));

/** `at`: 0 opening, 1 today, 2 handovers complete, 3 checks at picking, 4 the standard. `settled`: 0 to 1, the opening only. */
export function draw(c: CanvasRenderingContext2D, f: Frame, colour: Colours, at: number, settled: number) {
  const [a, b] = shots(f);
  const m = ease(clamp(at));
  const cam = { sx: mix(a.sx, b.sx, m), sy: a.sy * (b.sy / a.sy) ** m, x: mix(a.x, b.x, m), y: mix(a.y, b.y, m) };
  const X = (hours: number) => cam.x + hours * cam.sx;
  const Y = (row: number) => cam.y + row * cam.sy;
  const labels = clamp((at - 0.55) / 0.4);
  // in the wide layout, nothing is drawn under the figures once the chart has moved aside
  const clear = (x: number) => (f.wide ? mix(1, clamp((x - f.box.x + 30) / 30), m) : 1);

  c.clearRect(0, 0, f.w, f.h);
  const bar = Math.max(1, Math.min(cam.sy * 0.62, 4));
  const thread = Math.max(0.75, bar * 0.4);

  // hour lines
  c.font = `500 ${f.wide ? 13 : 11}px ${colour.font}`;
  c.textBaseline = "alphabetic";
  const top = Y(-0.5) - 6;
  const bottom = Y(N) + 4;
  TICKS.forEach((t) => {
    const next = t === 24;
    const strong = next ? clamp((at - 3.4) / 0.4) : 0;
    c.globalAlpha = labels * (0.5 + strong * 0.5);
    c.fillStyle = colour.line;
    c.fillRect(Math.round(X(t)), top, 1, bottom - top);
    c.globalAlpha = labels;
    c.fillStyle = next && strong > 0.5 ? colour.text : colour.quiet;
    c.textAlign = t ? "center" : "left";
    c.fillText(`${t} h`, X(t), top - 8);
  });

  // the orders
  const thin: [number, number, number, number][] = [];
  const work: [number, number, number, number, number][] = [];
  const ticks: [number, number][] = [];
  orders.forEach((o, row) => {
    const y = Y(row);
    if (y < -8 || y > f.h + 8) return;
    const p2 = wave(at, 1, row);
    const p3 = wave(at, 2, row);
    const p4 = wave(at, 3, row);
    const { work: w, waits, back } = pieces(o, p2, p3, p4);
    // the opening draws each line in from the left
    const reach = settled >= 1 ? Infinity : HOURS * ease(clamp(settled * 1.6 - (row % 40) / 60));
    let h = 0;
    const put = (long: number, kind: "work" | "wait") => {
      const from = Math.min(h, reach);
      const to = Math.min(h + long, reach);
      h += long;
      if (to <= from) return;
      if (kind === "work") work.push([X(from), y, X(to) - X(from), o.stock ? 0 : p4, clear(X(from))]);
      else thin.push([X(from), y, X(to) - X(from), clear(X(from))]);
    };
    w.forEach((piece, k) => {
      put(piece, "work");
      if (k === 1 && isSentBack(o) && p3 > 0) ticks.push([X(h - CHECK * p3), y]);
      if (k < 4) put(waits[k], "wait");
    });
    if (back[0] > 0.01) {
      put(back[0], "wait");
      put(back[1], "work");
    }
  });

  c.fillStyle = colour.wait;
  thin.forEach(([x, y, w, alpha]) => {
    c.globalAlpha = 0.75 * alpha;
    c.fillRect(x, y - thread / 2, w, thread);
  });
  work.forEach(([x, y, w, change, alpha]) => {
    if (change < 1) {
      c.globalAlpha = 0.8 * alpha * (1 - change);
      c.fillStyle = colour.ink;
      c.fillRect(x, y - bar / 2, Math.max(0.5, w - 0.6), bar);
    }
    if (change > 0) {
      c.globalAlpha = alpha * change;
      c.fillStyle = colour.change;
      c.fillRect(x, y - bar / 2, Math.max(0.5, w - 0.6), bar);
    }
  });
  // the check at picking, on each order that used to come back
  c.fillStyle = colour.change;
  c.globalAlpha = clamp((at - 2.2) / 0.4);
  ticks.forEach(([x, y]) => c.fillRect(x - 1, y - bar, 2, bar * 2));

  // the scale, the key and the measures
  c.globalAlpha = labels;
  c.fillStyle = colour.quiet;
  c.textAlign = "left";
  const head = top - (f.wide ? 30 : 26);
  c.fillText(monthOfOrders.scale, X(0), head);
  const [workName, waitName] = monthOfOrders.legend;
  c.textAlign = "right";
  const right = X(HOURS);
  const waitW = c.measureText(waitName).width;
  c.fillText(waitName, right, head);
  c.fillStyle = colour.wait;
  c.fillRect(right - waitW - 26, head - 5, 18, thread + 0.5);
  c.fillStyle = colour.quiet;
  const workX = right - waitW - 42;
  c.fillText(workName, workX, head);
  c.fillStyle = colour.ink;
  c.fillRect(workX - c.measureText(workName).width - 26, head - 6, 18, 3);

  const now = measure(wave(at, 1, N / 2), wave(at, 2, N / 2), wave(at, 3, N / 2));
  c.textAlign = "left";
  c.fillStyle = colour.quiet;
  const foot = bottom + (f.wide ? 26 : 22);
  const first = `${monthOfOrders.nextDay}  `;
  c.fillText(first, X(0), foot);
  c.fillStyle = colour.text;
  const count = `${now.inDay} of ${N}`;
  c.fillText(count, X(0) + c.measureText(first).width, foot);
  c.textAlign = "right";
  c.fillText(`${Math.round(now.average)} h`, right, foot);
  c.fillStyle = colour.quiet;
  c.fillText(`${monthOfOrders.average}  `, right - c.measureText(`${Math.round(now.average)} h`).width, foot);
  c.globalAlpha = 1;
}
