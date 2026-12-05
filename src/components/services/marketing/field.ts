import { enquiriesByChannel as words } from "../../../../content/services/digital-marketing";
import { AFTER, BEFORE, DAYS, enquiries, LANES, MONTHS, PLAN, QUOTED } from "./enquiries";

/**
 * Six months of enquiries as a beeswarm: each dot one enquiry on the day it arrived, packed so none overlap.
 * First the quarter before the plan in one band, then split by channel, then the axis makes room for the quarter
 * with a plan and its enquiries drop into their channels; last, the ones that asked for a quotation stay filled.
 */
const HEAD = 46;
const FOOT = 34;
const AXIS = 26;

export type Frame = { w: number; h: number; box: { x: number; y: number; w: number; h: number }; under: number; edge: number; wide: boolean };
export type Colours = { ink: string; quiet: string; faint: string; text: string; change: string; line: string; bg: string; font: string };

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const sum = (a: readonly number[]) => a.reduce((m, v) => m + v, 0);

/** Packs dots of radius r along x: each takes the free place nearest its line. Returns the offset from the line for each. */
const swarm = (xs: number[], r: number) => {
  const d = 2 * r + 0.6;
  const placed: [number, number][] = [];
  return xs.map((x) => {
    const near = placed.filter(([px]) => Math.abs(px - x) < d);
    const free = (y: number) => near.every(([px, py]) => (px - x) ** 2 + (py - y) ** 2 >= d * d - 0.01);
    const tries = [0, ...near.flatMap(([px, py]) => {
      const dy = Math.sqrt(Math.max(0, d * d - (px - x) ** 2));
      return [py + dy, py - dy];
    })].sort((a, b) => Math.abs(a) - Math.abs(b));
    const y = tries.find(free) ?? 0;
    placed.push([x, y]);
    return y;
  });
};

type Plot = { left: number; right: number; top: number; bottom: number; lane: number };
type Layout = ReturnType<typeof build>;

const build = (f: Frame) => {
  const label = f.wide ? 92 : 64;
  const count = f.wide ? 76 : 40;
  const top = f.box.y + HEAD + (f.wide ? 4 : 14);
  const bottom = f.box.y + f.box.h - FOOT - AXIS;
  const plot: Plot = { left: f.box.x + label, right: f.box.x + f.box.w - count, top, bottom, lane: (bottom - top) / LANES };
  const r = Math.max(2.2, Math.min(4.4, plot.lane / 15, (plot.right - plot.left) / 150));
  const xA = (day: number) => plot.left + (day / PLAN) * (plot.right - plot.left);
  const xB = (day: number) => plot.left + (day / DAYS) * (plot.right - plot.left);
  const laneY = (l: number) => plot.top + plot.lane * (l + 0.5);
  const mid = (plot.top + plot.bottom) / 2;
  const before = enquiries.filter((e) => !e.after);
  // the opening: one band under the intro, across the page
  const r0 = f.wide ? 5 : 3.4;
  const xO = (day: number) => f.edge + (day / PLAN) * (f.w - 2 * f.edge);
  const yO = f.under + 96;

  const at = new Map<(typeof enquiries)[number], { o: [number, number]; a: [number, number]; b: [number, number]; c: [number, number] }>();
  const band = (xs: number[], rr: number) => swarm(xs, rr);
  const open = band(before.map((e) => xO(e.day)), r0);
  const one = band(before.map((e) => xA(e.day)), r);
  before.forEach((e, i) => at.set(e, { o: [xO(e.day), yO + open[i]], a: [xA(e.day), mid + one[i]], b: [0, 0], c: [0, 0] }));
  for (let l = 0; l < LANES; l++) {
    const inLane = enquiries.filter((e) => e.lane === l);
    const old = inLane.filter((e) => !e.after);
    const split = band(old.map((e) => xA(e.day)), r);
    old.forEach((e, i) => (at.get(e)!.b = [xA(e.day), laneY(l) + split[i]]));
    const all = band(inLane.map((e) => xB(e.day)), r);
    inLane.forEach((e, i) => {
      const c: [number, number] = [xB(e.day), laneY(l) + all[i]];
      if (e.after) at.set(e, { o: c, a: c, b: c, c });
      else at.get(e)!.c = c;
    });
  }
  return { plot, r, r0, xA, xB, laneY, at };
};

let cache: { key: string; layout: Layout } | undefined;
const layout = (f: Frame) => {
  const key = [f.w, f.h, f.box.x, f.box.y, f.box.w, f.box.h, f.under, f.edge].join();
  if (cache?.key !== key) cache = { key, layout: build(f) };
  return cache.layout;
};

/** `at`: 0 opening, 1 the quarter before, 2 split by channel, 3 the quarter with a plan, 4 quotations. `settled`: 0 to 1, the opening only. */
export function draw(c: CanvasRenderingContext2D, f: Frame, colour: Colours, at: number, settled: number) {
  const L = layout(f);
  const P = L.plot;
  const p1 = ease(clamp(at));
  const p2 = ease(clamp(at - 1));
  const p3 = ease(clamp(at - 2));
  const p4 = ease(clamp(at - 3));
  const small = f.wide ? 13 : 11;
  const font = (size: number, weight = 500) => `${weight} ${size}px ${colour.font}`;
  const labels = clamp((at - 0.6) / 0.35);

  c.clearRect(0, 0, f.w, f.h);
  c.textBaseline = "middle";
  c.lineWidth = 1;

  // lanes: a hairline between channels, and their names
  c.strokeStyle = colour.line;
  for (let l = 1; l < LANES; l++) {
    c.globalAlpha = p2 * 0.7;
    const y = P.top + P.lane * l;
    c.beginPath();
    c.moveTo(f.box.x, y);
    c.lineTo(f.box.x + f.box.w, y);
    c.stroke();
  }
  c.font = font(small);
  c.textAlign = "left";
  words.channels.forEach((name, l) => {
    c.globalAlpha = p2;
    c.fillStyle = l === 0 ? colour.text : colour.quiet;
    c.fillText(name, f.box.x, L.laneY(l));
  });

  // the axis: months under the plot, and the day the plan began
  const axisY = P.bottom + AXIS / 2 + 4;
  c.globalAlpha = labels;
  c.strokeStyle = colour.line;
  c.beginPath();
  c.moveTo(P.left, P.bottom);
  c.lineTo(P.right, P.bottom);
  c.stroke();
  c.font = font(small - 1);
  c.textAlign = "left";
  words.months.forEach((m, k) => {
    const day = MONTHS[k];
    const x = mix(L.xA(day), L.xB(day), p3);
    c.globalAlpha = labels * (k < 3 ? 1 : p3);
    c.fillStyle = colour.quiet;
    c.fillText(m, x + 4, axisY);
    c.strokeStyle = colour.line;
    c.beginPath();
    c.moveTo(x, P.bottom);
    c.lineTo(x, P.bottom + 6);
    c.stroke();
  });
  if (p3 > 0) {
    const x = L.xB(PLAN);
    c.globalAlpha = p3;
    c.strokeStyle = colour.change;
    c.setLineDash([3, 4]);
    c.beginPath();
    c.moveTo(x, P.top - 6);
    c.lineTo(x, P.bottom);
    c.stroke();
    c.setLineDash([]);
    c.fillStyle = colour.change;
    c.textAlign = "left";
    c.font = font(small - 1);
    c.fillText(words.plan, x + 6, P.top - 4);
  }

  // the enquiries
  const reach = (day: number) => ease(clamp(settled * 1.6 - (day / PLAN) * 0.6));
  for (const e of enquiries) {
    const k = L.at.get(e)!;
    let x: number;
    let y: number;
    let alpha: number;
    const r = mix(L.r0, L.r, p1);
    if (!e.after) {
      x = mix(mix(mix(k.o[0], k.a[0], p1), k.b[0], p2), k.c[0], p3);
      y = mix(mix(mix(k.o[1], k.a[1], p1), k.b[1], p2), k.c[1], p3);
      alpha = (settled >= 1 ? 1 : reach(e.day)) * mix(0.9, 0.38, p4);
    } else {
      const t = ease(clamp(p3 * 1.6 - ((e.day - PLAN) / (DAYS - PLAN)) * 0.6));
      if (t <= 0) continue;
      x = k.c[0];
      y = k.c[1] - (1 - t) * 18;
      alpha = t;
    }
    const fresh = e.after && e.lane > 0;
    c.globalAlpha = alpha;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    // in the end, enquiries that asked for a quotation stay filled; the rest become rings
    const ring = e.after && !e.quoted ? p4 : 0;
    c.fillStyle = fresh ? colour.change : colour.ink;
    if (ring < 0.5) c.fill();
    else {
      c.globalAlpha = alpha * 0.7;
      c.strokeStyle = fresh ? colour.change : colour.ink;
      c.beginPath();
      c.arc(x, y, r - 0.5, 0, Math.PI * 2);
      c.stroke();
    }
  }

  // each channel's count at the right: the quarter shown, then quotations of enquiries
  c.textAlign = "right";
  const right = f.box.x + f.box.w;
  for (let l = 0; l < LANES; l++) {
    const y = L.laneY(l);
    const n = Math.round(mix(BEFORE[l], AFTER[l], p3));
    c.globalAlpha = p2 * (1 - p4);
    c.font = font(small + 1, 600);
    c.fillStyle = colour.text;
    c.fillText(String(n), right, y);
    if (p4 > 0) {
      c.globalAlpha = p4;
      const of = f.wide ? ` of ${AFTER[l]}` : `/${AFTER[l]}`;
      c.font = font(small - 1);
      c.fillStyle = colour.quiet;
      c.fillText(of, right, y);
      const w = c.measureText(of).width;
      c.font = font(small + 1, 600);
      c.fillStyle = l === 0 ? colour.text : colour.change;
      c.fillText(String(QUOTED[l]), right - w, y);
    }
  }

  // the scale and the key
  const top = f.box.y + 14;
  const left = f.box.x;
  c.globalAlpha = labels;
  c.font = font(small);
  c.textAlign = "left";
  c.fillStyle = colour.quiet;
  c.fillText(words.scale, left, top);
  const ky = f.wide ? top : top + 20;
  const dot = (x: number, fill: string, ring = false) => {
    c.beginPath();
    c.arc(x, ky, 3.5, 0, Math.PI * 2);
    if (ring) {
      c.strokeStyle = fill;
      c.stroke();
    } else {
      c.fillStyle = fill;
      c.fill();
    }
  };
  const pair = (names: readonly [string, string], fills: [string, string], rings: [boolean, boolean], alpha: number, second: number) => {
    if (alpha <= 0) return;
    c.textAlign = "right";
    c.font = font(small);
    const w1 = c.measureText(names[1]).width;
    c.globalAlpha = alpha * second;
    c.fillStyle = colour.quiet;
    c.fillText(names[1], right, ky);
    dot(right - w1 - 10, fills[1], rings[1]);
    const x0 = second > 0 ? right - w1 - 28 : right;
    c.globalAlpha = alpha;
    c.fillStyle = colour.quiet;
    c.fillText(names[0], x0, ky);
    dot(x0 - c.measureText(names[0]).width - 10, fills[0], rings[0]);
  };
  pair(words.key, [colour.ink, colour.change], [false, false], labels * (1 - p4), p3);
  pair(words.quotedKey, [colour.text, colour.text], [false, true], p4, 1);

  // the two measures
  const foot = f.box.y + f.box.h - 8;
  const total = Math.round(mix(sum(BEFORE), sum(AFTER), p3));
  const share = Math.round(mix((BEFORE[0] / sum(BEFORE)) * 100, (AFTER[0] / sum(AFTER)) * 100, p3));
  c.globalAlpha = labels;
  c.font = font(small);
  c.textAlign = "left";
  c.fillStyle = colour.quiet;
  const first = `${words.total}  `;
  c.fillText(first, left, foot);
  c.fillStyle = colour.text;
  c.fillText(String(total), left + c.measureText(first).width, foot);
  c.textAlign = "right";
  c.fillText(`${share}%`, right, foot);
  c.fillStyle = colour.quiet;
  c.fillText(`${words.share}  `, right - c.measureText(`${share}%`).width, foot);
  c.globalAlpha = 1;
}
