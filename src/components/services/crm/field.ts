import { quarterOfEnquiries as words } from "../../../../content/services/custom-crm-development";
import { CHANNELS, flow, TOTAL } from "./enquiries";

/**
 * A quarter of enquiries as one flow, left to right through the five stages. Band height is the number of enquiries.
 * Three channels feed the flow; between the stages some enquiries leave it and drop to the floor: grey when someone decided, amber when they just went quiet.
 * As the pipeline arrives the stages appear, the quiet ones come back into the flow, and those still open stop at their stage with a date.
 */
export type Frame = { w: number; h: number; box: { x: number; y: number; w: number; h: number }; under: number; edge: number; wide: boolean };
export type Colours = { ink: string; quiet: string; faint: string; text: string; change: string; wait: string; line: string; font: string };

const HEAD = 92;
const FOOT = 64;
const GAPS = 4;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const figure = (n: number) => Math.round(n).toLocaleString("en-IN");

/** A step's progress at one place in the flow: the change travels left to right */
const wave = (at: number, from: number, i: number, n: number) => ease(clamp((at - from) * 1.6 - (i / n) * 0.6));

type Shot = { x0: number; x1: number; top: number; k: number; floor: number };

/** Two camera shots: the opening, the flow large under the intro; and the flow fitted into its box */
const shots = ({ h, box, under, wide }: Frame): [Shot, Shot] => {
  const left = wide ? 132 : 92;
  const right = wide ? 150 : 22;
  const room = box.h - HEAD - FOOT;
  const k = Math.min((room * 0.5) / TOTAL, (box.w * 0.42) / TOTAL);
  const b = { x0: box.x + left, x1: box.x + box.w - right, top: box.y + HEAD, k, floor: box.y + HEAD + room };
  const big = Math.max(k * 1.25, (h - under - 120) / 1.3 / TOTAL);
  const x0 = box.x + left + (wide ? 0 : 20);
  const a = { x0, x1: x0 + (b.x1 - b.x0) * (big / k), top: under + 72, k: big, floor: h + 80 };
  return [a, b];
};

/** `at`: 0 opening, 1 today, 2 one pipeline, 3 follow-ups on their date, 4 the forecast. `settled`: 0 to 1, the opening only. */
export function draw(c: CanvasRenderingContext2D, f: Frame, colour: Colours, at: number, settled: number) {
  const [a, b] = shots(f);
  const m = ease(clamp(at));
  const L = { x0: mix(a.x0, b.x0, m), x1: mix(a.x1, b.x1, m), top: mix(a.top, b.top, m), k: a.k * (b.k / a.k) ** m, floor: mix(a.floor, b.floor, m) };
  const dx = (L.x1 - L.x0) / GAPS;
  const X = (i: number) => L.x0 + i * dx;
  const Y = (n: number) => L.top + n * L.k;
  const gate = [0, 1, 2, 3, 4].map((i) => wave(at, 1, i, 5));
  const back = [0, 1, 2, 3].map((g) => wave(at, 2, g, GAPS));
  const { reach, gaps } = flow(back);
  const labels = clamp((at - 0.8) / 0.2);
  const report = clamp((at - 3.15) / 0.5);
  const small = f.wide ? 13 : 11;
  const font = (size: number, weight = 500) => `${weight} ${size}px ${colour.font}`;
  const r0 = 6 + L.k * 3;

  c.clearRect(0, 0, f.w, f.h);
  c.save();
  // the flow arrives from the left
  c.beginPath();
  c.rect(0, 0, f.w * ease(settled), f.h);
  c.clip();

  const band = (path: () => void, fill: string, fillAlpha: number, edge: string, edgeAlpha: number, edges?: () => void) => {
    if (fillAlpha <= 0.003 && edgeAlpha <= 0.003) return;
    c.beginPath();
    path();
    c.globalAlpha = fillAlpha;
    c.fillStyle = fill;
    c.fill();
    if (edges) {
      c.beginPath();
      edges();
    }
    c.globalAlpha = edgeAlpha;
    c.strokeStyle = edge;
    c.lineWidth = 1;
    c.stroke();
  };
  // at the forecast, everything but what was won and what is open steps back
  const rest = 1 - 0.55 * report;
  /** a band that leaves the flow at `x` and turns down to the floor, on circles round (x, cy) */
  const drop = (x: number, cy: number, inner: number, outer: number) => () => {
    c.moveTo(x, cy - outer);
    c.arc(x, cy, outer, -Math.PI / 2, 0);
    c.lineTo(x + outer, L.floor);
    c.lineTo(x + inner, L.floor);
    c.arc(x, cy, inner, 0, -Math.PI / 2, true);
    c.closePath();
  };

  // the three channels, apart where they arrive and side by side in the flow
  const lead = Math.min(f.wide ? 92 : 40, dx * 0.7);
  const spread = Math.max(12, TOTAL * L.k * 0.16);
  let held = 0;
  const inlets = CHANNELS.map((n, ch) => {
    const y0 = Y(held) + (ch - 1) * spread;
    const y1 = Y(held);
    held += n;
    const x0 = X(0) - lead;
    const t = n * L.k;
    band(
      () => {
        c.moveTo(x0, y0);
        c.bezierCurveTo(x0 + lead / 2, y0, X(0) - lead / 2, y1, X(0), y1);
        c.lineTo(X(0), y1 + t);
        c.bezierCurveTo(X(0) - lead / 2, y1 + t, x0 + lead / 2, y0 + t, x0, y0 + t);
        c.closePath();
      },
      colour.ink,
      0.08 * rest,
      colour.faint,
      0.6 * rest,
    );
    return { x: x0, y: y0 + t / 2, n };
  });

  // between the stages: the flow that goes on, the open ones that stop with a date, and the ones that leave
  gaps.forEach(({ lost, quiet, open }, g) => {
    const x = X(g);
    const on = back[g];
    const h = reach[g + 1] * L.k;
    const go = () => c.rect(x, L.top, dx, h);
    // only the top and bottom edges are drawn, so the flow reads as one piece
    const edges = () => {
      c.moveTo(x, L.top + 0.5);
      c.lineTo(x + dx, L.top + 0.5);
      c.moveTo(x, L.top + h - 0.5);
      c.lineTo(x + dx, L.top + h - 0.5);
    };
    const keep = g === GAPS - 1 ? 1 : rest;
    band(go, colour.ink, 0.08 * (1 - on) * keep, colour.faint, 0.7 * (1 - on) * keep, edges);
    band(go, colour.change, 0.14 * on * keep, colour.change, 0.8 * on * keep, edges);

    const bottom = Y(reach[g]);
    const cy = bottom + r0;
    const q = quiet * L.k;
    const l = lost * L.k;
    if (q > 0.4) band(drop(x, cy, r0, r0 + q), colour.wait, 0.2, colour.wait, 0.75);
    if (l > 0.4) band(drop(x, cy, r0 + q, r0 + q + l), colour.ink, 0.05 * rest, colour.faint, 0.55 * rest);

    // what dropped, counted on the floor
    c.font = font(small - 1);
    c.textAlign = "center";
    c.textBaseline = "top";
    if (l > 0.4) {
      c.globalAlpha = labels * rest;
      c.fillStyle = colour.quiet;
      c.fillText(figure(lost), x + r0 + q + l / 2, L.floor + 10);
    }
    if (quiet > 0.5) {
      c.globalAlpha = labels * clamp(quiet / 4);
      c.fillStyle = colour.wait;
      c.fillText(figure(quiet), x + r0 + q / 2 - (l > 0.4 ? 4 : 0), L.floor + 10);
    }

    // the open ones stop part way, each with its next date
    const o = open * L.k;
    if (o > 0.4) {
      const y = Y(reach[g + 1]);
      const end = x + dx * 0.4;
      const keep = g === GAPS - 1 ? 1 : rest;
      band(() => c.rect(x, y, end - x, o), colour.change, 0.3 * keep, colour.change, 0.9 * keep);
      c.globalAlpha = clamp(open) * keep;
      c.fillStyle = colour.change;
      c.beginPath();
      c.arc(end + 5, y + o / 2, Math.max(2.2, L.k * 1.4), 0, Math.PI * 2);
      c.fill();
    }
  });

  // the stages, once there is a pipeline to hold them
  c.textAlign = "left";
  c.textBaseline = "alphabetic";
  reach.forEach((n, i) => {
    const x = X(i);
    c.globalAlpha = gate[i] * (i >= GAPS - 1 ? 1 : rest);
    c.fillStyle = colour.change;
    c.fillRect(x - 1.5, L.top, 3, n * L.k);
    c.globalAlpha = labels * mix(0.55, 1, gate[i]);
    c.fillStyle = colour.quiet;
    c.font = font(small - (f.wide ? 1 : 1.5));
    c.fillText(words.stages[i], x - 1.5, L.top - 34);
    c.globalAlpha = labels * gate[i];
    c.fillStyle = colour.text;
    c.font = font(f.wide ? 20 : 15, 400);
    c.fillText(figure(n), x - 2, L.top - 10);
  });

  // the channel names, beside where each arrives
  c.font = font(small - (f.wide ? 1 : 1.5));
  c.textAlign = "right";
  c.textBaseline = "middle";
  inlets.forEach(({ x, y, n }, ch) => {
    c.globalAlpha = labels;
    c.fillStyle = colour.quiet;
    if (f.wide) {
      const count = ` ${n}`;
      c.fillStyle = colour.text;
      c.fillText(count, x - 8, y);
      c.fillStyle = colour.quiet;
      c.fillText(words.channels[ch], x - 8 - c.measureText(count).width, y);
    } else {
      c.fillText(words.channels[ch], x - 6, y - 7);
      c.fillStyle = colour.text;
      c.fillText(String(n), x - 6, y + 7);
    }
  });

  // the forecast: what was won, and what is open with a date
  if (report > 0) {
    c.globalAlpha = report;
    c.textBaseline = "middle";
    c.textAlign = "left";
    c.fillStyle = colour.text;
    c.font = font(small - 1);
    const g = GAPS - 1;
    const y = Y(reach[g + 1]) + (gaps[g].open * L.k) / 2;
    if (f.wide) {
      c.fillText(words.report[0], X(GAPS) + 14, Y(reach[GAPS] / 2));
      c.fillText(words.report[1], X(g) + dx * 0.4 + 16, y);
    }
  }
  c.restore();

  // the key, above the flow
  c.globalAlpha = labels;
  c.font = font(f.wide ? small : small - 1);
  c.textBaseline = "alphabetic";
  c.textAlign = "left";
  const head = L.top - (f.wide ? 74 : 70);
  const keyLeft = f.wide ? X(0) - lead : f.box.x;
  const swatch = (x: number, fill: string, alpha: number, edge: string) => {
    c.globalAlpha = labels * alpha * 0.25;
    c.fillStyle = fill;
    c.fillRect(x, head - 9, 14, 9);
    c.globalAlpha = labels * alpha;
    c.strokeStyle = edge;
    c.lineWidth = 1;
    c.strokeRect(x + 0.5, head - 8.5, 13, 8);
  };
  const shown = clamp(back.reduce((n, t) => n + t, 0) / 2);
  let kx = keyLeft;
  ([
    [colour.wait, colour.wait, 1],
    [colour.ink, colour.faint, 1],
    [colour.change, colour.change, shown],
  ] as const).forEach(([fill, edge, alpha], i) => {
    swatch(kx, fill, alpha, edge);
    c.globalAlpha = labels * alpha;
    c.fillStyle = colour.quiet;
    c.fillText(words.legend[i], kx + 20, head);
    kx += 20 + c.measureText(words.legend[i]).width + (f.wide ? 26 : 10);
  });

  // the measures, under the floor
  const foot = L.floor + 50;
  const quiet = gaps.reduce((n, g) => n + g.quiet, 0);
  c.globalAlpha = labels;
  c.fillStyle = colour.quiet;
  const first = `${words.quiet}  `;
  c.fillText(first, keyLeft, foot);
  c.fillStyle = colour.text;
  c.fillText(figure(quiet), keyLeft + c.measureText(first).width, foot);
  c.textAlign = "right";
  const won = figure(reach[GAPS]);
  c.fillText(won, X(GAPS) + 1.5, foot);
  c.fillStyle = colour.quiet;
  c.fillText(`${words.won}  `, X(GAPS) + 1.5 - c.measureText(won).width, foot);
  // on a phone the forecast stands under the measures
  if (!f.wide && report > 0) {
    c.globalAlpha = report;
    c.fillStyle = colour.text;
    c.fillText(words.report[0], X(GAPS) + 1.5, foot + 18);
    c.fillText(words.report[1], X(GAPS) + 1.5, foot + 36);
  }
  c.globalAlpha = 1;
}
