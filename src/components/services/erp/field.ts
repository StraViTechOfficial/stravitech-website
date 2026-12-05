import { monthOnOneRecord as words } from "../../../../content/services/custom-erp-development";
import { counts, disagreeing, disagrees, entries, MARKED, N, PO_SIZES, purchases, short, status } from "./orders";

/**
 * A month of orders as squares in circles, one circle for each department's records.
 * Every circle holds the same orders in the same places, so when the circles slide together the copies register as one.
 * Then the short orders reach their purchase orders, and the one circle sorts into the month's report.
 * Positions inside a circle are in circle radii, laid out as a sunflower so every order has its own place.
 */
const D = words.departments.length;
const HEAD = 46;
const FOOT = 34;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const PURCHASE = 1;

export type Frame = { w: number; h: number; box: { x: number; y: number; w: number; h: number }; under: number; edge: number; wide: boolean };
export type Colours = { ink: string; quiet: string; text: string; change: string; wait: string; line: string; bg: string; font: string };

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const figure = (n: number) => Math.round(n).toLocaleString("en-IN");

/** each order's place in a circle of radius 1 */
const spiral = Array.from({ length: N }, (_, i) => {
  const r = Math.sqrt((i + 0.5) / N);
  return [Math.cos(i * GOLDEN - Math.PI / 2) * r, Math.sin(i * GOLDEN - Math.PI / 2) * r];
});
/** a disagreeing copy sits a little off its place */
const off = Array.from({ length: N }, (_, i) => [Math.cos(i * 2.4) * 0.07, Math.sin(i * 2.4) * 0.07]);

/** The report: three sectors clockwise, a small gap between them. Each order keeps its rank from the centre. */
const GAP = 0.06;
const spans = counts.map((n) => (n / N) * Math.PI * 2);
/** invoiced is centred on the right, so the two small sectors meet on the left */
const starts = spans.map((_, s) => -spans[0] / 2 + spans.slice(0, s).reduce((a, b) => a + b, 0));
const sector = (() => {
  const rank = [0, 0, 0];
  return Array.from({ length: N }, (_, i) => {
    const s = status[i];
    const k = rank[s]++;
    const r = Math.sqrt((k + 0.5) / counts[s]);
    const a = starts[s] + GAP / 2 + (spans[s] - GAP) * ((k * 0.6180339887) % 1);
    return [Math.cos(a) * r, Math.sin(a) * r];
  });
})();

/**
 * Each purchase order sits on an arc to the right of the circle. The short orders are grouped from top to bottom,
 * so each one's line runs to the purchase order level with it.
 */
const poAngle = (po: number) => ((-48 + (po / (purchases - 1)) * 96) * Math.PI) / 180;
const purchase = new Map<number, number>();
{
  const byHeight = [...short].sort((a, b) => spiral[a][1] - spiral[b][1]);
  let at = 0;
  PO_SIZES.forEach((size, po) => byHeight.slice(at, (at += size)).forEach((i) => purchase.set(i, po)));
}

const layouts = (f: Frame) => {
  const inner = f.w - 2 * f.edge;
  const r0 = Math.min((inner / D / 2) * 0.74, 112);
  const cx = f.box.x + f.box.w / 2;
  const cy = f.box.y + HEAD + (f.box.h - HEAD - FOOT) / 2;
  const half = Math.min(f.box.w, f.box.h - HEAD - FOOT) / 2;
  // room for the names beside the circles, so none runs off a narrow screen
  const name = f.wide ? 84 : 66;
  const r1 = Math.min((half - (f.wide ? 24 : 18)) / 3.2, (f.box.w / 2 - name - 14) / 2.91);
  return {
    cx,
    cy,
    /** the opening: six circles in a row under the intro */
    row: Array.from({ length: D }, (_, d) => ({ x: f.edge + (inner * (d + 0.5)) / D, y: f.under + 64 + r0, r: r0, dir: -Math.PI / 2 })),
    /** today: six circles in a ring, Sales at the top */
    ring: Array.from({ length: D }, (_, d) => {
      const dir = ((-90 + d * 60) * Math.PI) / 180;
      return { x: cx + Math.cos(dir) * r1 * 2.2, y: cy + Math.sin(dir) * r1 * 2.2, r: r1, dir };
    }),
    /** the shared records */
    R: Math.min(half * (f.wide ? 0.66 : 0.6), f.box.w / 2 - (f.wide ? 130 : 96)),
  };
};

/** `at`: 0 opening, 1 today, 2 one set of records, 3 shortages raised, 4 the report. `settled`: 0 to 1, the opening only. */
export function draw(c: CanvasRenderingContext2D, f: Frame, colour: Colours, at: number, settled: number) {
  const L = layouts(f);
  const m1 = ease(clamp(at));
  const p3 = ease(clamp(at - 2));
  const p4 = ease(clamp(at - 3));
  const merge = (d: number) => ease(clamp((at - 1) * 1.35 - d * 0.07));
  const small = f.wide ? 13 : 11;
  const font = (size: number, weight = 500) => `${weight} ${size}px ${colour.font}`;
  const labels = clamp((at - 0.6) / 0.35);

  c.clearRect(0, 0, f.w, f.h);
  c.textBaseline = "middle";

  // where each department's circle stands now
  const circles = L.row.map((a, d) => {
    const b = L.ring[d];
    const m2 = merge(d);
    const x = mix(mix(a.x, b.x, m1), L.cx, m2);
    const y = mix(mix(a.y, b.y, m1), L.cy, m2);
    const r = mix(mix(a.r, b.r, m1), L.R, m2);
    return { x, y, r, dir: mix(a.dir, b.dir, m1), m2 };
  });
  const together = Math.min(...circles.map((k) => k.m2));
  const size = (r: number) => Math.max(1.6, Math.min(4.2, r * Math.sqrt(Math.PI / N) * 0.36));

  // the circles' edges
  c.strokeStyle = colour.line;
  c.lineWidth = 1;
  circles.forEach((k) => {
    c.globalAlpha = (1 - together) * clamp(settled * 2);
    c.beginPath();
    c.arc(k.x, k.y, k.r + size(k.r) * 2, 0, Math.PI * 2);
    c.stroke();
  });
  // the shared circle, and the report's sector lines
  if (together > 0) {
    c.globalAlpha = together;
    c.strokeStyle = colour.line;
    c.beginPath();
    c.arc(L.cx, L.cy, L.R + size(L.R) * 2, 0, Math.PI * 2);
    c.stroke();
    c.globalAlpha = p4;
    starts.forEach((a) => {
      c.beginPath();
      c.moveTo(L.cx, L.cy);
      c.lineTo(L.cx + Math.cos(a) * (L.R + size(L.R) * 2), L.cy + Math.sin(a) * (L.R + size(L.R) * 2));
      c.stroke();
    });
  }

  // each department's copies; once the circles meet they fade under the shared record
  const reach = (i: number) => ease(clamp(settled * 1.7 - (i / N) * 0.7));
  circles.forEach((k, d) => {
    const s = size(k.r);
    const fade = 1 - clamp((together - 0.75) / 0.25);
    if (fade <= 0) return;
    for (let i = 0; i < N; i++) {
      const grow = settled >= 1 ? 1 : reach(i);
      if (grow <= 0) continue;
      const odd = disagrees[d].has(i);
      const [ox, oy] = odd ? off[i] : [0, 0];
      const x = k.x + (spiral[i][0] + ox * (1 - k.m2)) * k.r * grow;
      const y = k.y + (spiral[i][1] + oy * (1 - k.m2)) * k.r * grow;
      // a copy that disagrees shows once the drawing is labelled, and settles into place as the circles meet
      c.globalAlpha = fade * mix(0.85, 0.4, k.m2) * (odd ? 1 - k.m2 * 0.6 : 1);
      c.fillStyle = odd && labels > 0 ? colour.wait : colour.ink;
      c.fillRect(x - s / 2, y - s / 2, s, s);
    }
  });

  // the shared record: one square per order
  const S = size(L.R);
  const place = (i: number) => {
    const q = ease(clamp(p4 * 1.4 - Math.hypot(...spiral[i]) * 0.4));
    return [L.cx + mix(spiral[i][0], sector[i][0], q) * L.R, L.cy + mix(spiral[i][1], sector[i][1], q) * L.R];
  };
  if (together > 0.6) {
    const shown = clamp((together - 0.6) / 0.4);
    for (let i = 0; i < N; i++) {
      const [x, y] = place(i);
      const isShort = purchase.has(i);
      const st = status[i];
      // the record is the change; while shortages are raised the rest steps back; in the report, invoiced is the change
      const dim = isShort ? 0 : p3 * (1 - p4);
      let fill = colour.change;
      let alpha = shown * mix(1, 0.32, dim);
      if (p4 > 0) {
        const to = st === 0 ? colour.change : st === 1 ? colour.ink : colour.wait;
        if (p4 > 0.5) fill = to;
        alpha = shown * (st === 0 ? mix(alpha, 1, p4) : mix(alpha, st === 1 ? 0.85 : 1, p4));
      }
      c.globalAlpha = alpha;
      c.fillStyle = fill;
      c.fillRect(x - S / 2, y - S / 2, S, S);
    }
  }

  // shortages: each short order reaches its purchase order
  if (p3 > 0 && p4 < 1) {
    const ring = L.R + S * 2 + (f.wide ? 22 : 16);
    c.lineWidth = 1;
    c.strokeStyle = colour.change;
    c.fillStyle = colour.change;
    purchase.forEach((po, i) => {
      const [x, y] = place(i);
      const a = poAngle(po);
      const px = L.cx + Math.cos(a) * ring;
      const py = L.cy + Math.sin(a) * ring;
      const t = ease(clamp(p3 * 1.6 - po * 0.07));
      c.globalAlpha = 0.6 * (1 - p4);
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(mix(x, px, t), mix(y, py, t));
      c.stroke();
      c.globalAlpha = 1 - p4;
      c.strokeRect(x - S / 2 - 2.5, y - S / 2 - 2.5, S + 5, S + 5);
    });
    for (let po = 0; po < purchases; po++) {
      const a = poAngle(po);
      const t = clamp(p3 * 1.6 - po * 0.07 - 0.5) * 2;
      c.globalAlpha = clamp(t) * (1 - p4);
      const px = L.cx + Math.cos(a) * ring;
      const py = L.cy + Math.sin(a) * ring;
      c.fillRect(px - 3.5, py - 3.5, 7, 7);
    }
    c.globalAlpha = clamp(p3 * 2 - 1) * (1 - p4);
    c.font = font(small);
    c.fillStyle = colour.text;
    c.textAlign = "left";
    const a = poAngle(0);
    const x = Math.min(L.cx + Math.cos(a) * ring - 4, f.box.x + f.box.w - c.measureText(words.raised).width);
    c.fillText(words.raised, x, L.cy + Math.sin(a) * ring - 20);
  }

  // department names, outside each circle; in the report, the sectors take their place
  c.font = font(small);
  circles.forEach((k, d) => {
    const gap = k.r + size(k.r) * 2 + (f.wide ? 16 : 12);
    const x = k.x + Math.cos(k.dir) * gap;
    const y = k.y + Math.sin(k.dir) * gap;
    const cos = Math.cos(k.dir);
    c.textAlign = cos > 0.3 ? "left" : cos < -0.3 ? "right" : "center";
    // Purchase gives way to its nine orders while they are raised
    c.globalAlpha = clamp(settled * 2) * (1 - p4) * (d === PURCHASE ? 1 - clamp(p3 * 3) : 1);
    c.fillStyle = together > 0.5 ? colour.quiet : colour.text;
    c.fillText(words.departments[d], x, y);
  });

  // the report's sectors
  if (p4 > 0) {
    const gap = L.R + S * 2 + (f.wide ? 18 : 12);
    words.report.forEach(([name, value], s) => {
      const a = starts[s] + spans[s] / 2 + (s === 1 ? -0.1 : s === 2 ? 0.12 : 0);
      const x = L.cx + Math.cos(a) * gap;
      const y = L.cy + Math.sin(a) * gap;
      const cos = Math.cos(a);
      c.textAlign = cos > 0.25 ? "left" : cos < -0.25 ? "right" : "center";
      c.globalAlpha = clamp(p4 * 2 - 1);
      c.font = font(small);
      c.fillStyle = colour.quiet;
      const parts = f.wide ? [value] : value.split(" · ");
      const lead = small + 5;
      const y0 = y - (parts.length * lead) / 2;
      c.fillText(name, x, y0);
      c.font = font(small + 1, 600);
      c.fillStyle = s === 0 ? colour.change : s === 2 ? colour.wait : colour.text;
      parts.forEach((part, k) => c.fillText(part, x, y0 + lead * (k + 1)));
    });
  }

  // the marked order
  if (together > 0.9) {
    const [x, y] = place(MARKED);
    c.globalAlpha = clamp((together - 0.9) * 10);
    c.strokeStyle = colour.text;
    c.lineWidth = 1;
    c.strokeRect(x - S / 2 - 2.5, y - S / 2 - 2.5, S + 5, S + 5);
    c.font = font(small - 1);
    c.textAlign = "right";
    // the label sits on the canvas colour so the squares behind it do not show through
    const w = c.measureText(words.marked).width;
    c.fillStyle = colour.bg;
    c.fillRect(x - S - 12 - w, y - small * 0.75, w + 8, small * 1.5);
    c.fillStyle = colour.text;
    c.fillText(words.marked, x - S - 8, y);
  }

  // the scale, the key and the two measures
  const top = f.box.y + 14;
  const left = f.box.x;
  const right = f.box.x + f.box.w;
  c.globalAlpha = labels;
  c.font = font(small);
  c.textAlign = "left";
  c.fillStyle = colour.quiet;
  c.fillText(words.scale, left, top);
  const [orderName, oddName] = words.legend;
  c.textAlign = "right";
  const oddW = c.measureText(oddName).width;
  c.fillText(oddName, right, top);
  c.fillStyle = colour.wait;
  c.fillRect(right - oddW - 18, top - 3, 6, 6);
  const orderX = right - oddW - 36;
  c.fillStyle = colour.quiet;
  c.fillText(orderName, orderX, top);
  c.fillStyle = colour.ink;
  c.fillRect(orderX - c.measureText(orderName).width - 14, top - 3, 6, 6);

  const typed = mix(entries, N, clamp((at - 1) * 1.1));
  const odd = mix(disagreeing, 0, clamp((at - 1) * 1.1));
  const foot = f.box.y + f.box.h - 8;
  c.textAlign = "left";
  c.fillStyle = colour.quiet;
  const first = `${words.entries}  `;
  c.fillText(first, left, foot);
  c.fillStyle = colour.text;
  c.fillText(figure(typed), left + c.measureText(first).width, foot);
  c.textAlign = "right";
  c.fillText(figure(odd), right, foot);
  c.fillStyle = colour.quiet;
  c.fillText(`${words.disagree}  `, right - c.measureText(figure(odd)).width, foot);
  c.globalAlpha = 1;
}
