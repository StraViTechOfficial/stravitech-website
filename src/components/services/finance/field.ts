import { quarterOfCash as words } from "../../../../content/services/financial-system";
import { cash, DAYS, day, FLOOR, low, plans, TODAY } from "./days";

/**
 * 90 days of money as bars above and below a zero line, money in above and money out below, one bar a day, with the cash line over them.
 * All on one scale in ₹ lakh. Today only October's bars are known; November fills in, December is forecast, and then put right.
 */
const HEAD = 46;
const FOOT = 34;
const AXIS = 30;
const GUTTER = 30;
const UP = 72;
const DOWN = 54;
const MONTHS = [day(0, 1), day(1, 1), day(2, 1)];

export type Frame = { w: number; h: number; box: { x: number; y: number; w: number; h: number }; under: number; edge: number; wide: boolean };
export type Colours = { ink: string; quiet: string; text: string; change: string; wait: string; line: string; bg: string; font: string };

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const lakh = (n: number) => `₹${n.toFixed(1)} lakh`;

type Plot = { left: number; top: number; w: number; h: number };

/** `at`: 0 opening, 1 today, 2 recorded as it happens, 3 the weeks ahead, 4 put right. `settled`: 0 to 1, the opening only. */
export function draw(c: CanvasRenderingContext2D, f: Frame, colour: Colours, at: number, settled: number) {
  const inner = f.w - 2 * f.edge;
  const stripH = Math.max(100, Math.min(230, f.h - f.under - 100));
  const strip: Plot = { left: f.edge, top: f.under + 48, w: inner, h: stripH };
  const box: Plot = { left: f.box.x + GUTTER, top: f.box.y + HEAD, w: f.box.w - GUTTER, h: f.box.h - HEAD - FOOT - AXIS };
  const m1 = ease(clamp(at));
  const P: Plot = { left: mix(strip.left, box.left, m1), top: mix(strip.top, box.top, m1), w: mix(strip.w, box.w, m1), h: mix(strip.h, box.h, m1) };
  const k = P.h / (UP + DOWN);
  const zero = P.top + UP * k;
  const bw = P.w / DAYS;
  const x = (d: number) => P.left + (d + 0.5) * bw;
  const y = (v: number) => zero - v * k;
  const small = f.wide ? 13 : 11;
  const font = (size: number, weight = 500) => `${weight} ${size}px ${colour.font}`;
  const labels = clamp((at - 0.6) / 0.35);
  const p2 = ease(clamp(at - 1));
  const p3 = ease(clamp(at - 2));
  const p4 = ease(clamp(at - 3));
  const grow = (d: number) => (settled >= 1 ? 1 : ease(clamp(settled * 1.7 - (d / DAYS) * 0.7)));

  c.clearRect(0, 0, f.w, f.h);
  c.textBaseline = "middle";
  c.lineWidth = 1;

  // the scale: gridlines every ₹20 lakh, the zero line, the months
  c.font = font(small - 1);
  c.textAlign = "right";
  for (let v = -40; v <= 60; v += 20) {
    c.globalAlpha = v === 0 ? clamp(settled * 2) : labels * 0.6;
    c.strokeStyle = v === 0 ? colour.line : colour.line;
    c.beginPath();
    c.moveTo(P.left, y(v));
    c.lineTo(P.left + P.w, y(v));
    c.stroke();
    c.globalAlpha = labels;
    c.fillStyle = colour.quiet;
    c.fillText(String(v), P.left - 8, y(v));
  }
  c.textAlign = "left";
  words.months.forEach((m, i) => {
    const mx = P.left + MONTHS[i] * bw;
    c.globalAlpha = labels;
    c.strokeStyle = colour.line;
    c.beginPath();
    c.moveTo(mx, P.top + P.h);
    c.lineTo(mx, P.top + P.h + 8);
    c.stroke();
    c.fillStyle = colour.ink;
    c.fillText(m, mx + 4, P.top + P.h + 16);
  });

  // the bars: October is known, November arrives as it is recorded, December is expected
  const plan = plans[0];
  const fixed = plans[1];
  const barW = Math.max(1.2, bw * 0.64);
  for (let d = 0; d < DAYS; d++) {
    const g = grow(d);
    if (g <= 0) continue;
    const nov = d > 30 && d <= TODAY;
    const dec = d > TODAY;
    const shown = nov ? p2 : dec ? p3 : 1;
    if (shown <= 0 || (dec && shown < 0.05)) continue;
    const inn = dec ? mix(plan[d].inn, fixed[d].inn, p4) : plan[d].inn;
    const out = dec ? mix(plan[d].out, fixed[d].out, p4) : plan[d].out;
    const moved = dec && (plan[d].inn !== fixed[d].inn || plan[d].out !== fixed[d].out);
    // the newly visible days are the change until the next step settles them
    const fresh = nov ? 1 - p3 : dec ? (moved ? p4 : 0) : 0;
    const h = g * shown;
    const bx = x(d) - barW / 2;
    if (dec) {
      // expected days are drawn in outline
      c.globalAlpha = moved && p4 > 0.5 ? 1 : 0.9;
      c.strokeStyle = moved && p4 > 0.5 ? colour.change : colour.ink;
      if (inn > 0) c.strokeRect(bx + 0.5, y(inn * h) + 0.5, barW - 1, inn * h * k - 1);
      if (out > 0) c.strokeRect(bx + 0.5, zero + 0.5, barW - 1, out * h * k - 1);
    } else {
      c.globalAlpha = 1;
      c.fillStyle = fresh > 0.5 ? colour.change : colour.ink;
      c.globalAlpha = fresh > 0.5 ? 1 : 0.85;
      c.fillRect(bx, y(inn * h), barW, inn * h * k);
      c.globalAlpha = fresh > 0.5 ? 0.6 : 0.45;
      c.fillRect(bx, zero, barW, out * h * k);
    }
  }

  // the floor
  if (p3 > 0) {
    c.globalAlpha = p3 * 0.8;
    c.strokeStyle = colour.wait;
    c.setLineDash([4, 4]);
    c.beginPath();
    c.moveTo(P.left, y(FLOOR));
    c.lineTo(P.left + P.w, y(FLOOR));
    c.stroke();
    c.setLineDash([]);
    c.globalAlpha = p3;
    c.font = font(small - 1);
    c.fillStyle = colour.wait;
    c.textAlign = "left";
    c.fillText(words.floor, x(11), y(FLOOR) - 9);
  }

  // the cash line: known to today (November only as a bank balance until it is recorded), then expected
  const line = (from: number, to: number, value: (d: number) => number) => {
    c.beginPath();
    for (let d = from; d <= to; d++) {
      const px = x(d);
      const py = y(value(d));
      if (d === from) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.stroke();
  };
  const reach = Math.floor(mix(0, DAYS - 1, clamp(settled * 1.4)));
  c.lineWidth = f.wide ? 2 : 1.5;
  c.strokeStyle = colour.text;
  c.globalAlpha = clamp(settled * 2);
  line(0, Math.min(30, reach), (d) => cash[0][d]);
  c.globalAlpha = clamp(settled * 2) * mix(0.4, 1, p2);
  if (reach > 30) line(30, Math.min(TODAY, reach), (d) => cash[0][d]);
  if (p3 > 0) {
    const ahead = (d: number) => mix(cash[0][d], cash[1][d], p4);
    const end = Math.round(mix(TODAY, DAYS - 1, p3));
    c.setLineDash([5, 4]);
    c.globalAlpha = 1;
    c.strokeStyle = p4 > 0.5 ? colour.change : colour.text;
    line(TODAY, end, ahead);
    // the days below the floor
    c.strokeStyle = colour.wait;
    c.globalAlpha = 1 - p4;
    for (let d = TODAY + 1; d <= end; d++) if (cash[0][d] < FLOOR || cash[0][d - 1] < FLOOR) line(d - 1, d, ahead);
    c.setLineDash([]);
  }
  c.lineWidth = 1;

  // today
  const tx = P.left + (TODAY + 1) * bw;
  c.globalAlpha = labels * 0.8;
  c.strokeStyle = colour.ink;
  c.beginPath();
  c.moveTo(tx, P.top - 4);
  c.lineTo(tx, P.top + P.h);
  c.stroke();
  c.globalAlpha = labels;
  c.font = font(small);
  c.textAlign = "right";
  c.fillStyle = colour.text;
  c.fillText(words.today, tx - 6, P.top + 4);
  c.textAlign = "left";
  c.fillStyle = colour.ink;
  c.globalAlpha = labels * (1 - p3);
  c.fillText(words.unknown, tx + 6, P.top + 4);
  c.globalAlpha = labels * (1 - p2);
  c.fillText(words.bank, x(45) - c.measureText(words.bank).width / 2, y(cash[0][45]) - 16);

  // the low point ahead
  if (p3 > 0.5) {
    const lx = mix(x(low[0].at), x(low[1].at), p4);
    const lv = mix(low[0].min, low[1].min, p4);
    const ly = y(lv);
    c.globalAlpha = clamp(p3 * 2 - 1);
    c.fillStyle = p4 > 0.5 ? colour.change : colour.wait;
    c.beginPath();
    c.arc(lx, ly, 4, 0, Math.PI * 2);
    c.fill();
    const text = `${lakh(lv)}, ${p4 > 0.5 ? words.lowDays[1] : words.lowDays[0]}`;
    c.font = font(small, 600);
    const w = c.measureText(text).width;
    const right = lx + 10 + w > P.left + P.w;
    c.textAlign = right ? "right" : "left";
    const ty = ly + (p4 > 0.5 ? 18 : -18);
    c.fillStyle = colour.bg;
    c.fillRect(right ? lx - 10 - w - 4 : lx + 6, ty - small * 0.75, w + 8, small * 1.5);
    c.fillStyle = p4 > 0.5 ? colour.change : colour.wait;
    c.fillText(text, right ? lx - 10 : lx + 10, ty);
  }

  // the scale, the key and the two measures
  const head = f.box.y + 14;
  const left = f.box.x;
  const right = f.box.x + f.box.w;
  c.globalAlpha = labels;
  c.font = font(small);
  c.textAlign = "left";
  c.fillStyle = colour.ink;
  c.fillText(words.scale, left, head);
  c.textAlign = "right";
  let kx = right;
  [...words.legend].reverse().forEach((name, i) => {
    c.fillStyle = colour.ink;
    c.fillText(name, kx, head);
    kx -= c.measureText(name).width + 8;
    if (i === 0) {
      c.strokeStyle = colour.text;
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(kx - 12, head);
      c.lineTo(kx, head);
      c.stroke();
      c.lineWidth = 1;
      kx -= 26;
    } else {
      c.globalAlpha = labels * (i === 1 ? 0.45 : 0.85);
      c.fillRect(kx - 6, head - 3, 6, 6);
      c.globalAlpha = labels;
      kx -= 20;
    }
  });

  const foot = f.box.y + f.box.h - 8;
  const seen = Math.round(mix(mix(31, TODAY + 1, p2), DAYS, p3));
  const [seenName, lowName] = words.measures;
  c.textAlign = "left";
  c.fillStyle = colour.ink;
  const first = `${seenName}  `;
  c.fillText(first, left, foot);
  c.fillStyle = colour.text;
  c.fillText(String(seen), left + c.measureText(first).width, foot);
  c.textAlign = "right";
  const lowText = p3 < 0.5 ? "—" : lakh(mix(low[0].min, low[1].min, p4));
  c.fillStyle = p3 < 0.5 ? colour.ink : p4 > 0.5 ? colour.text : colour.wait;
  c.fillText(lowText, right, foot);
  c.fillStyle = colour.ink;
  c.fillText(`${lowName}  `, right - c.measureText(lowText).width, foot);
  c.globalAlpha = 1;
}
