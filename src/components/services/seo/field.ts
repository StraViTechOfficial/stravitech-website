import { searchPositions as words } from "../../../../content/services/seo";
import { byPage, kinds, MARKED, positions, TODAY, WEEKS } from "./positions";

/**
 * 24 searches as a bump chart: one line per search, the site's position each week, page 1 at the top.
 * A search with no position in the top 30 rests in the strip below the chart. The weeks draw in as the reader scrolls,
 * and the lines touched by each step's work are the change while that work goes live.
 */
export type Frame = { w: number; h: number; box: { x: number; y: number; w: number; h: number }; under: number; edge: number; wide: boolean };
export type Colours = { ink: string; quiet: string; text: string; change: string; line: string; bg: string; font: string };

const HEAD = 40;
const FOOT = 32;
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
/** the weeks shown at each step: today, then the improved pages, the new pages and the last weeks */
const SHOWN = [TODAY, 12, 20, WEEKS];

const geometry = (f: Frame) => {
  const b = f.box;
  const left = b.x + (f.wide ? 120 : 58);
  const right = b.x + b.w - (f.wide ? 12 : 4);
  const top = b.y + HEAD + (f.wide ? 30 : 26);
  const axis = f.wide ? 26 : 22;
  const floorH = f.wide ? 46 : 34;
  const floorBottom = b.y + b.h - FOOT - axis;
  const bottom = floorBottom - floorH - (f.wide ? 10 : 8);
  return { left, right, top, bottom, floorTop: bottom + (f.wide ? 10 : 8), floorBottom, floorH };
};
type G = ReturnType<typeof geometry>;

const x = (g: G, week: number) => g.left + ((week - 1) / (WEEKS - 1)) * (g.right - g.left);
const y = (g: G, pos: number, i: number) => (pos ? g.top + ((pos - 0.5) / 30) * (g.bottom - g.top) : g.floorTop + 7 + ((i * 5) % 9) * ((g.floorH - 14) / 8));

/** `at`: 0 opening, 1 today, 2 pages improved, 3 new pages, 4 week 26. `settled`: 0 to 1, the first weeks drawing in. */
export function draw(c: CanvasRenderingContext2D, f: Frame, colour: Colours, at: number, settled: number) {
  const g = geometry(f);
  const m1 = ease(clamp(at));
  const labels = clamp((at - 0.6) / 0.35);
  const small = f.wide ? 13 : 11;
  const font = (size: number, weight = 500) => `${weight} ${size}px ${colour.font}`;
  const inner = f.w - 2 * f.edge;
  const shown = at < 1 ? mix(1, TODAY, settled) : at < 2 ? mix(SHOWN[0], SHOWN[1], ease(at - 1)) : at < 3 ? mix(SHOWN[1], SHOWN[2], ease(at - 2)) : mix(SHOWN[2], SHOWN[3], ease(clamp(at - 3)));
  const p4 = ease(clamp(at - 3));
  // the improved pages are the change while they go live, then the new pages
  const tint = [0, clamp((at - 1) * 3) * (1 - clamp(at - 2)), clamp((at - 2) * 3) * (1 - clamp(at - 3))];

  c.clearRect(0, 0, f.w, f.h);
  c.save();
  const dx = f.wide ? f.edge + inner / 2 - (f.box.x + f.box.w / 2) : 0;
  const dy = f.under + 40 - g.top;
  c.translate(dx * (1 - m1), dy * (1 - m1));
  c.textBaseline = "middle";
  c.lineWidth = 1;

  // the three pages of results and the strip below them
  c.globalAlpha = clamp(settled * 3);
  c.strokeStyle = colour.line;
  [0.5, 10.5, 20.5, 30.5].forEach((pos) => {
    const yy = Math.round(g.top + ((pos - 0.5) / 30) * (g.bottom - g.top)) + 0.5;
    c.beginPath();
    c.moveTo(g.left - (f.wide ? 12 : 6), yy);
    c.lineTo(g.right, yy);
    c.stroke();
  });
  c.setLineDash([2, 3]);
  c.beginPath();
  c.moveTo(g.left - (f.wide ? 12 : 6), Math.round(g.floorTop) + 0.5);
  c.lineTo(g.right, Math.round(g.floorTop) + 0.5);
  c.moveTo(g.left - (f.wide ? 12 : 6), Math.round(g.floorBottom) + 0.5);
  c.lineTo(g.right, Math.round(g.floorBottom) + 0.5);
  c.stroke();
  c.setLineDash([]);

  // page names on the left, positions beside the first and last rows
  c.font = font(f.wide ? small : 10);
  c.textAlign = "left";
  const names = f.wide ? words.pages : words.short;
  [5.5, 15.5, 25.5].forEach((pos, k) => {
    c.globalAlpha = labels;
    c.fillStyle = colour.text;
    c.fillText(names[k], f.box.x, g.top + ((pos - 0.5) / 30) * (g.bottom - g.top));
  });
  c.fillStyle = colour.quiet;
  c.fillText(names[3], f.box.x, (g.floorTop + g.floorBottom) / 2);
  if (f.wide) {
    c.font = font(small - 2);
    c.textAlign = "right";
    [1, 10, 20, 30].forEach((pos) => c.fillText(String(pos), g.left - 18, g.top + ((pos - 0.5) / 30) * (g.bottom - g.top)));
  }

  // the weeks
  c.font = font(f.wide ? small - 1 : 10);
  c.fillStyle = colour.quiet;
  const axisY = g.floorBottom + (f.wide ? 16 : 13);
  (f.wide ? [1, 5, 9, 13, 17, 21, 26] : [1, 13, 26]).forEach((week, k) => {
    c.globalAlpha = labels;
    c.textAlign = week === 1 ? "left" : week === WEEKS ? "right" : "center";
    c.fillText(k ? String(week) : `${words.week} 1`, x(g, week) - (week === 1 ? 2 : 0), axisY);
  });

  // where each kind of work goes live
  words.marks.forEach(([week, name]) => {
    const show = clamp((shown - week + 0.6) * 1.5) * labels;
    if (show <= 0) return;
    const xx = Math.round(x(g, week)) + 0.5;
    c.globalAlpha = show;
    c.strokeStyle = colour.line;
    c.setLineDash([2, 3]);
    c.beginPath();
    c.moveTo(xx, g.top - (f.wide ? 22 : 18));
    c.lineTo(xx, g.floorBottom);
    c.stroke();
    c.setLineDash([]);
    c.font = font(f.wide ? small - 1 : 10);
    c.textAlign = "left";
    c.fillStyle = colour.quiet;
    if (f.wide || week < 21) c.fillText(f.wide ? name : name.split(" ").slice(0, 2).join(" "), xx + 5, g.top - (f.wide ? 14 : 11));
  });

  // the lines: each search up to the week shown
  const last = Math.floor(shown);
  const part = shown - last;
  const trace = (i: number, from = 1) => {
    const p = positions[i];
    if (from > last) return;
    c.beginPath();
    for (let w = from; w <= last; w++) {
      const xx = x(g, w);
      const yy = y(g, p[w - 1], i);
      if (w === from) c.moveTo(xx, yy);
      else c.lineTo(xx, yy);
    }
    if (part > 0 && last < WEEKS) c.lineTo(mix(x(g, last), x(g, last + 1), part), mix(y(g, p[last - 1], i), y(g, p[last], i), part));
    c.stroke();
  };
  const r = f.wide ? 1.7 : 1.3;
  // weeks outside the top 30 get no dot, so the strip reads as a quiet bundle
  const dots = (i: number) => {
    const p = positions[i];
    for (let w = 1; w <= last; w++) if (p[w - 1]) c.fillRect(x(g, w) - r, y(g, p[w - 1], i) - r, r * 2, r * 2);
  };
  c.lineJoin = "round";
  positions.forEach((_, i) => {
    const t = tint[kinds[i]];
    const fade = clamp(settled * 3);
    c.lineWidth = f.wide ? 1.25 : 1;
    if (t < 1) {
      c.globalAlpha = fade * 0.42 * (1 - t);
      c.strokeStyle = colour.ink;
      c.fillStyle = colour.ink;
      trace(i);
      dots(i);
    }
    if (t > 0) {
      c.globalAlpha = fade * 0.85 * t;
      c.strokeStyle = colour.change;
      c.fillStyle = colour.change;
      trace(i);
      dots(i);
    }
  });
  // the search followed through the page, once it climbs out of the strip
  const climbs = positions[MARKED].findIndex((p) => p > 0);
  c.globalAlpha = clamp(settled * 3);
  c.lineWidth = f.wide ? 2 : 1.5;
  c.strokeStyle = colour.text;
  c.fillStyle = colour.text;
  trace(MARKED, climbs);
  dots(MARKED);

  // in week 26, where each search stands; the first page is the change
  if (p4 > 0) {
    positions.forEach((p, i) => {
      const end = p[WEEKS - 1];
      const xx = x(g, Math.min(shown, WEEKS));
      const at26 = shown >= WEEKS - 0.01;
      if (!at26) return;
      c.globalAlpha = p4;
      c.fillStyle = end && end <= 10 ? colour.change : colour.ink;
      c.beginPath();
      c.arc(xx, y(g, end, i), f.wide ? 3.2 : 2.6, 0, Math.PI * 2);
      c.fill();
    });
  }

  // the marked search's name beside its newest point, once it is in the top 30
  const now = positions[MARKED][Math.max(0, last - 1)];
  if (now) {
    const xx = x(g, last);
    const yy = y(g, now, MARKED);
    c.globalAlpha = labels * clamp((last - 16) * 0.7);
    c.font = font(small - 1);
    const label = `${words.marked} · ${now}`;
    const w = c.measureText(label).width;
    const lx = Math.max(g.left + 4, xx - w - 10);
    c.fillStyle = colour.bg;
    c.fillRect(lx - 4, yy - small - 9, w + 8, small + 4);
    c.fillStyle = colour.text;
    c.textAlign = "left";
    c.fillText(label, lx, yy - small / 2 - 6);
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
  if (f.wide) {
    const [one, work] = words.legend;
    c.textAlign = "right";
    const wW = c.measureText(work).width;
    c.fillText(work, right, top);
    c.fillStyle = colour.change;
    c.fillRect(right - wW - 22, top - 0.75, 14, 1.5);
    const oX = right - wW - 40;
    c.fillStyle = colour.quiet;
    c.fillText(one, oX, top);
    c.globalAlpha = labels * 0.6;
    c.fillStyle = colour.ink;
    c.fillRect(oX - c.measureText(one).width - 22, top - 0.75, 14, 1.5);
  }

  const n = byPage(Math.max(1, last));
  const foot = f.box.y + f.box.h - 8;
  c.globalAlpha = labels;
  c.textAlign = "left";
  c.fillStyle = colour.quiet;
  const first = `${words.first}  `;
  c.fillText(first, left, foot);
  c.fillStyle = colour.text;
  c.fillText(String(n[0]), left + c.measureText(first).width, foot);
  c.textAlign = "right";
  c.fillText(String(n[3]), right, foot);
  c.fillStyle = colour.quiet;
  c.fillText(`${words.none}  `, right - c.measureText(String(n[3])).width, foot);
  c.restore();
}
