import { dayOfService as words } from "../../../../content/services/mobile-app-development";
import { CALLS, CLOSE, customers, enquiries, FROM, nightReports, REPORTS, rate, siteReports, technicians, TO } from "./day";

/**
 * One working day as a mirrored stream: time runs left to right, from 8 am to 10 pm.
 * Above the axis, the work done by phone and after hours; below it, the work done in the app. Each band's height is how many an hour.
 * As the app arrives, each band slides down through the axis and lands in the app; the night's reports move back into the visits.
 * Whatever is below the axis is drawn in cyan, the change; the reports written at night are amber, the record waiting.
 */
const SAMPLES = 169;
const HEAD = 46;
const FOOT = 34;
const TICKS = [8, 10, 12, 14, 16, 18, 20, 22];

export type Frame = { w: number; h: number; box: { x: number; y: number; w: number; h: number }; under: number; edge: number; wide: boolean };
export type Colours = { ink: string; quiet: string; text: string; change: string; wait: string; line: string; font: string; bg: string };

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const hour = (t: number) => `${t % 12 || 12} ${t < 12 ? "am" : "pm"}`;

/** each kind of work, sampled through the day */
const times = Array.from({ length: SAMPLES }, (_, i) => FROM + ((TO - FROM) * i) / (SAMPLES - 1));
const sample = (k: Parameters<typeof rate>[0]) => times.map((t) => rate(k, t));
const C = sample(customers);
const T = sample(technicians);
const E = sample(enquiries);
const NIGHT = sample(nightReports);
const SITE = sample(siteReports);
const sum = (a: number[]) => a.reduce((n, v) => n + v, 0);
const totals = { c: sum(C), t: sum(T), n: sum(NIGHT) };
/** the tallest the work stands on each side, so one scale serves both */
const ABOVE = Math.max(...times.map((_, i) => C[i] + T[i] + E[i] + NIGHT[i]));
const BELOW = Math.max(...times.map((_, i) => C[i] + T[i] + SITE[i]));
const SHARE = ABOVE / (ABOVE + BELOW * 1.06);

/** One stage's progress at a sample: the change travels through the day, left to right, like a wave */
const wave = (at: number, from: number, x: number) => ease(clamp((at - from) * 1.5 - x * 0.5));

/** Two camera shots: the opening, wide under the intro with only the upper half in view; and the chart fitted into its box */
const shots = ({ h, box, under, edge, w }: Frame) => {
  const top = under + 28;
  const plot = box.h - HEAD - FOOT;
  return [
    { x: edge, w: w - 2 * edge, top, h: Math.max(160, h - top - 36) / SHARE },
    { x: box.x, w: box.w, top: box.y + HEAD, h: plot },
  ];
};

type Span = { lo: number[]; hi: number[] };

/** `at`: 0 opening, 1 today, 2 customers see the step, 3 visits sent to technicians, 4 reports filed on site. `settled`: 0 to 1, the opening only. */
export function draw(c: CanvasRenderingContext2D, f: Frame, colour: Colours, at: number, settled: number) {
  const [a, b] = shots(f);
  const m = ease(clamp(at));
  const plot = { x: mix(a.x, b.x, m), w: mix(a.w, b.w, m), top: mix(a.top, b.top, m), h: mix(a.h, b.h, m) };
  const axis = plot.top + plot.h * SHARE;
  const k = (plot.h * SHARE) / ABOVE;
  const X = (t: number) => plot.x + ((t - FROM) / (TO - FROM)) * plot.w;
  const labels = clamp((at - 0.6) / 0.35);
  const small = f.wide ? 13 : 11;
  const font = (size: number, weight = 500) => `${weight} ${size}px ${colour.font}`;

  c.clearRect(0, 0, f.w, f.h);
  c.lineJoin = "round";

  // the hours, and the end of the working day
  const bottom = plot.top + plot.h;
  c.font = font(small);
  c.textBaseline = "alphabetic";
  TICKS.forEach((t) => {
    const close = t === CLOSE;
    c.globalAlpha = labels * (close ? 1 : 0.55);
    c.fillStyle = colour.line;
    if (close) for (let y = plot.top - 4; y < bottom; y += 7) c.fillRect(Math.round(X(t)), y, 1, 4);
    else c.fillRect(Math.round(X(t)), plot.top - 4, 1, bottom - plot.top + 4);
    c.globalAlpha = labels;
    c.fillStyle = colour.quiet;
    c.textAlign = t === FROM ? "left" : t === TO ? "right" : "center";
    if (f.wide || t % 4 === 0) c.fillText(hour(t), X(t), bottom + 22);
  });
  c.textAlign = "left";
  c.fillStyle = colour.quiet;
  c.globalAlpha = labels;
  c.textAlign = f.wide ? "left" : "right";
  c.fillText(words.close, X(CLOSE) + (f.wide ? 8 : -8), bottom - 8);

  // where each band stands at each sample; heights above are positive, measured up from the axis
  const bands: Record<"c" | "t" | "e" | "n" | "s", Span> = { c: { lo: [], hi: [] }, t: { lo: [], hi: [] }, e: { lo: [], hi: [] }, n: { lo: [], hi: [] }, s: { lo: [], hi: [] } };
  const moved = { c: 0, t: 0, n: 0 };
  times.forEach((_, i) => {
    const x = i / (SAMPLES - 1);
    const grown = ease(clamp(settled * 1.6 - x * 0.6));
    const ec = wave(at, 1, x);
    const et = wave(at, 2, x);
    // the night's reports drain from the late end; the visits' reports appear from the morning
    const en = wave(at, 3, 1 - x);
    const es = wave(at, 3, x);
    moved.c += C[i] * ec;
    moved.t += T[i] * et;
    moved.n += NIGHT[i] * en;
    const hc = C[i] * k * grown;
    const ht = T[i] * k * grown;
    const he = E[i] * k * grown;
    const hn = NIGHT[i] * k * grown * (1 - en);
    const hs = SITE[i] * k * grown * es;
    const put = (s: Span, lo: number, hi: number) => {
      s.lo.push(lo);
      s.hi.push(hi);
    };
    // a band in transit slides from its place in the upper stack to its place in the lower one
    put(bands.c, mix(0, -hc, ec), mix(hc, 0, ec));
    const up = hc * (1 - ec);
    const down = hc * ec;
    put(bands.t, mix(up, -(down + ht), et), mix(up + ht, -down, et));
    const upper = up + ht * (1 - et);
    put(bands.e, upper, upper + he);
    put(bands.n, upper + he, upper + he + hn);
    const lower = down + ht * et;
    put(bands.s, -(lower + hs), -lower);
  });

  const shape = ({ lo, hi }: Span) => {
    c.beginPath();
    hi.forEach((v, i) => c.lineTo(X(times[i]), axis - v));
    for (let i = lo.length - 1; i >= 0; i--) c.lineTo(X(times[i]), axis - lo[i]);
    c.closePath();
  };
  /** an edge is drawn only where its band has some thickness, so an empty band leaves no line */
  const edge = (line: number[], { lo, hi }: Span) => {
    c.beginPath();
    let on = false;
    line.forEach((v, i) => {
      const thick = hi[i] - lo[i] > 0.4;
      if (thick && on) c.lineTo(X(times[i]), axis - v);
      else if (thick) c.moveTo(X(times[i]), axis - v);
      on = thick;
    });
  };
  const paint = (s: Span, fill: string, alpha: number, stroke: number) => {
    c.globalAlpha = alpha;
    c.fillStyle = fill;
    shape(s);
    c.fill();
    c.globalAlpha = stroke;
    c.strokeStyle = fill;
    c.lineWidth = 1.25;
    edge(s.hi, s);
    c.stroke();
    edge(s.lo, s);
    c.stroke();
  };

  // above the axis in grey and amber, below it in cyan: one pass for each side
  const side = (above: boolean) => {
    c.save();
    c.beginPath();
    if (above) c.rect(0, 0, f.w, axis);
    else c.rect(0, axis, f.w, f.h - axis);
    c.clip();
    const ink = above ? colour.ink : colour.change;
    paint(bands.c, ink, above ? 0.2 : 0.26, 0.8);
    paint(bands.t, ink, above ? 0.11 : 0.15, 0.8);
    if (above) {
      paint(bands.e, colour.ink, 0.06, 0.4);
      paint(bands.n, colour.wait, 0.16, 0.85);
    } else paint(bands.s, colour.change, 0.08, 0.85);
    c.restore();
  };
  side(true);
  side(false);

  // the axis, and what each side stands for
  c.globalAlpha = Math.max(labels, 0.6 * settled);
  c.fillStyle = colour.line;
  c.fillRect(plot.x, Math.round(axis), plot.w, 1);
  c.globalAlpha = labels;
  c.font = font(small);
  c.fillStyle = colour.quiet;
  c.textAlign = "left";
  c.textBaseline = "alphabetic";
  c.fillText(words.above, plot.x, axis - 10);
  c.globalAlpha = labels * clamp((at - 1) / 0.3);
  c.fillStyle = colour.change;
  c.textBaseline = "top";
  c.fillText(words.below, plot.x, axis + 10);

  // each band's name, inside it where it is tall enough, else just outside
  const name = (s: Span, t: number, text: readonly string[], e = 0, lift = 0) => {
    const i = Math.round(((t - FROM) / (TO - FROM)) * (SAMPLES - 1));
    const lo = s.lo[i];
    const hi = s.hi[i];
    const below = e > 0.5;
    const fade = clamp(Math.abs(e - 0.5) * 4);
    if (labels * fade < 0.02 || hi - lo < 0.5) return;
    const inside = hi - lo >= small + 8;
    c.globalAlpha = labels * fade;
    c.font = font(small - 1);
    c.textAlign = "center";
    c.textBaseline = "middle";
    const y = inside ? axis - (lo + hi) / 2 : below ? axis - lo + small : axis - hi - small + lift;
    // a ring of canvas colour keeps the name readable where it crosses an edge
    c.strokeStyle = colour.bg;
    c.lineWidth = 4;
    c.strokeText(text[below ? 1 : 0], X(t), y);
    c.fillStyle = below ? colour.text : colour.quiet;
    c.fillText(text[below ? 1 : 0], X(t), y);
  };
  const progress = (from: number, t: number) => wave(at, from, (t - FROM) / (TO - FROM));
  const { bands: n } = words;
  if (f.wide) {
    name(bands.c, 12.15, n.customers, progress(1, 12.15));
    name(bands.t, 13.1, n.technicians, progress(2, 13.1));
    name(bands.e, 17.7, n.enquiries);
    name(bands.n, 19.4, [n.reports[0]]);
    name(bands.s, 17.75, ["", n.reports[1]], progress(3, 17.75) > 0.5 ? 1 : 0);
  } else name(bands.n, 19.6, [n.reports[0]]);

  // the heading line over the chart
  c.textBaseline = "alphabetic";
  c.fillStyle = colour.quiet;
  c.textAlign = "left";
  c.font = font(small);
  if (f.wide) c.fillText(words.scale, plot.x, plot.top - HEAD + 18);
  // the counts, on the heading line, at the right
  const calls = Math.round(CALLS - (moved.c / totals.c) * customers.total - (moved.t / totals.t) * technicians.total);
  const late = Math.round(REPORTS * (1 - moved.n / totals.n));
  const foot = plot.top - HEAD + 18;
  c.globalAlpha = labels;
  c.font = font(small);
  c.textBaseline = "alphabetic";
  const figure = (label: string, value: number, x: number, right: boolean, hot: boolean) => {
    const v = String(value);
    c.font = font(small);
    const lw = c.measureText(`${label}  `).width;
    const vw = c.measureText(v).width;
    const from = right ? x - lw - vw : x;
    c.textAlign = "left";
    c.fillStyle = colour.quiet;
    c.fillText(label, from, foot);
    c.fillStyle = hot ? colour.wait : colour.text;
    c.fillText(v, from + lw, foot);
  };
  c.font = font(small);
  const gap = 28;
  const lateW = c.measureText(`${words.late}  ${late}`).width;
  figure(words.late, late, plot.x + plot.w, true, late > 0);
  // on a phone the counts take the whole line, so the line's name gives way
  if (f.wide) figure(words.calls, calls, plot.x + plot.w - lateW - gap, true, false);
  else figure(words.calls, calls, plot.x, false, false);

  c.globalAlpha = 1;
}
