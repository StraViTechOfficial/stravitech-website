import { nearbySearches as words } from "../../../../content/services/google-business-profile";
import { ACTIONS, ACTIONS_BEFORE, actions, BEFORE, AFTER, hexes, KM_PER_STEP, MAX, N, RINGS, searches, shown } from "./searches";

/**
 * A month of searches as hexagons around the showroom, shaded by how many people searched in each.
 * The profile's reach lights the hexagons it showed in, then spreads as its details are completed,
 * and the month's actions leave their hexagons for three columns: calls, direction requests, website visits.
 * Positions are in steps between hexagon centres; a layout gives the centre and the size of a step in pixels.
 */
const HEAD = 46;
const FOOT = 34;
/** the grid is 2 × RINGS + 1 steps wide and a little less tall */
const SPAN_W = 2 * RINGS + 1.2;
const SPAN_H = 2 * RINGS * (Math.sqrt(3) / 2) + 1.4;
const COLS = 10;
const DOT = 5;
const PITCH = 7;

export type Frame = { w: number; h: number; box: { x: number; y: number; w: number; h: number }; under: number; edge: number; wide: boolean };
export type Colours = { ink: string; quiet: string; text: string; change: string; line: string; bg: string; font: string };

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const figure = (n: number) => Math.round(n).toLocaleString("en-IN");

/** how dark each hexagon is, 0 to 1, by its searches */
const shade = searches.map((s) => (s / MAX) ** 0.6);
/** the order each hexagon joins in the reach, 0 to 1 within its wave */
const wave = (() => {
  const out = new Array<number>(N).fill(0);
  [1, 2].forEach((w) => {
    const list = hexes.map((h, i) => [Math.hypot(h.x, h.y), i]).filter(([, i]) => shown[i] === w);
    list.sort((a, b) => a[0] - b[0]).forEach(([, i], k) => (out[i] = k / Math.max(1, list.length - 1)));
  });
  return out;
})();

const hexPath = (c: CanvasRenderingContext2D, x: number, y: number, r: number) => {
  c.beginPath();
  for (let k = 0; k < 6; k++) {
    const a = (Math.PI / 3) * k - Math.PI / 2;
    const px = x + Math.cos(a) * r;
    const py = y + Math.sin(a) * r;
    if (k) c.lineTo(px, py);
    else c.moveTo(px, py);
  }
  c.closePath();
};

const layouts = (f: Frame) => {
  const inner = f.w - 2 * f.edge;
  const top = f.box.y + HEAD;
  const room = f.box.h - HEAD - FOOT;
  const s0 = Math.min(inner / SPAN_W, 38);
  const s1 = Math.min(f.box.w / SPAN_W, room / SPAN_H);
  // the report: three columns of dots beside the grid on wide screens, over the dimmed grid on narrow ones
  const rows = Math.ceil(Math.max(...ACTIONS) / COLS);
  const colW = COLS * PITCH;
  const gap = f.wide ? 30 : 20;
  const stackW = 3 * colW + 2 * gap;
  const s4 = f.wide ? Math.min((f.box.w - stackW - 40) / SPAN_W, room / SPAN_H) : s1;
  const x4 = f.wide ? f.box.x + (s4 * SPAN_W) / 2 : f.box.x + f.box.w / 2;
  const stackX = f.wide ? f.box.x + f.box.w - stackW : f.box.x + (f.box.w - stackW) / 2;
  const stackBase = top + room / 2 + (rows * PITCH) / 2 + (f.wide ? 0 : 6);
  return {
    open: { x: f.w / 2, y: f.under + 56 + (SPAN_H * s0) / 2, s: s0 },
    box: { x: f.box.x + f.box.w / 2, y: top + room / 2, s: s1 },
    report: { x: x4, y: top + room / 2, s: s4 },
    stack: { x: stackX, base: stackBase, colW, gap },
  };
};

/** `at`: 0 opening, 1 the searches, 2 where the profile showed, 3 where it shows now, 4 the actions. `settled`: 0 to 1, the opening only. */
export function draw(c: CanvasRenderingContext2D, f: Frame, colour: Colours, at: number, settled: number) {
  const L = layouts(f);
  const p1 = ease(clamp(at));
  const p2 = ease(clamp(at - 1));
  const p3 = clamp(at - 2);
  const p4 = ease(clamp(at - 3));
  const small = f.wide ? 13 : 11;
  const font = (size: number, weight = 500) => `${weight} ${size}px ${colour.font}`;
  const labels = clamp((at - 0.6) / 0.35);

  c.clearRect(0, 0, f.w, f.h);
  c.textBaseline = "middle";

  // where the grid stands now
  const a = L.open;
  const b = L.box;
  const r4 = L.report;
  const gx = mix(mix(a.x, b.x, p1), r4.x, p4);
  const gy = mix(mix(a.y, b.y, p1), r4.y, p4);
  const step = mix(mix(a.s, b.s, p1), r4.s, p4);
  const R = (step / Math.sqrt(3)) * 0.9;
  const dim = f.wide ? mix(1, 0.55, p4) : mix(1, 0.16, p4);

  // distance rings, then the hexagons
  c.lineWidth = 1;
  c.strokeStyle = colour.line;
  c.globalAlpha = labels * dim;
  words.rings.forEach((km) => {
    c.beginPath();
    c.arc(gx, gy, (km / KM_PER_STEP) * step, 0, Math.PI * 2);
    c.stroke();
  });

  for (let i = 0; i < N; i++) {
    const h = hexes[i];
    const grow = settled >= 1 ? 1 : ease(clamp(settled * 1.8 - (h.ring / RINGS) * 0.8));
    if (grow <= 0) continue;
    const x = gx + h.x * step;
    const y = gy + h.y * step;
    hexPath(c, x, y, R * grow);
    const t = shade[i];
    if (!searches[i]) {
      c.globalAlpha = 0.7 * grow * dim;
      c.strokeStyle = colour.line;
      c.stroke();
      continue;
    }
    // the demand map: quiet ink by searches
    let fill = colour.ink;
    let alpha = 0.06 + 0.5 * t;
    // where the profile showed: bright; the rest steps back
    if (p2 > 0) {
      const lit = shown[i] === 1 ? ease(clamp(p2 * 1.6 - wave[i] * 0.6)) : 0;
      if (shown[i] === 1) {
        fill = lit > 0.5 ? colour.text : colour.ink;
        alpha = mix(alpha, 0.28 + 0.66 * t, lit);
      } else alpha = mix(alpha, 0.05 + 0.3 * t, p2);
    }
    // where it shows now: the new reach in cyan, spreading outward
    if (shown[i] === 2 && p3 > 0) {
      const lit = ease(clamp(p3 * 1.7 - wave[i] * 0.7));
      if (lit > 0) {
        fill = colour.change;
        alpha = mix(alpha, 0.24 + 0.7 * t, lit);
      }
    }
    c.globalAlpha = alpha * grow * dim;
    c.fillStyle = fill;
    c.fill();
  }

  // the showroom, at the centre
  {
    c.globalAlpha = clamp(settled * 2) * mix(1, f.wide ? 1 : 0.3, p4);
    hexPath(c, gx, gy, R + 3);
    c.strokeStyle = colour.text;
    c.lineWidth = 1.5;
    c.stroke();
    c.lineWidth = 1;
    c.font = font(small - 1);
    c.textAlign = "left";
    const w = c.measureText(words.showroom).width;
    const lx = gx + R + 9;
    c.fillStyle = colour.bg;
    c.fillRect(lx - 4, gy - small * 0.75, w + 8, small * 1.5);
    c.fillStyle = colour.text;
    c.fillText(words.showroom, lx, gy);
  }

  // ring labels, above each ring
  c.font = font(small - 1);
  c.textAlign = "center";
  words.rings.forEach((km) => {
    const y = gy - (km / KM_PER_STEP) * step;
    const text = `${km} km`;
    const w = c.measureText(text).width;
    c.globalAlpha = labels * dim;
    c.fillStyle = colour.bg;
    c.fillRect(gx - w / 2 - 4, y - small * 0.7, w + 8, small * 1.4);
    c.fillStyle = colour.quiet;
    c.fillText(text, gx, y);
  });

  // the month's actions: each leaves its hexagon for its column
  if (p4 > 0) {
    const S = L.stack;
    const n = actions.length;
    actions.forEach((act, j) => {
      const h = hexes[act.hex];
      const x0 = gx + h.x * step;
      const y0 = gy + h.y * step;
      const col = S.x + act.kind * (S.colW + S.gap);
      const x1 = col + (act.k % COLS) * PITCH + PITCH / 2;
      const y1 = S.base - Math.floor(act.k / COLS) * PITCH - PITCH / 2;
      const t = ease(clamp(p4 * 1.7 - (j / n) * 0.7));
      c.globalAlpha = clamp(p4 * 4);
      c.fillStyle = colour.change;
      c.beginPath();
      c.arc(mix(x0, x1, t), mix(y0, y1, t), DOT / 2, 0, Math.PI * 2);
      c.fill();
    });
    // the columns' names and counts, under them
    c.globalAlpha = clamp(p4 * 2 - 1);
    c.textAlign = "left";
    words.actions.forEach((name, k) => {
      const x = S.x + k * (S.colW + S.gap);
      c.font = font(small - (f.wide ? 0 : 1));
      c.fillStyle = colour.quiet;
      const lines = c.measureText(name).width < S.colW + (k < 2 ? S.gap - 8 : 0) ? [name] : name.split(" ");
      lines.forEach((line, l) => c.fillText(line, x, S.base + 14 + l * (small + 2)));
      c.font = font(small + 2, 600);
      c.fillStyle = colour.text;
      c.fillText(figure(ACTIONS[k]), x, S.base + 16 + lines.length * (small + 2) + 4);
    });
  }

  // the scale, the key and the measures
  const top = f.box.y + 14;
  const left = f.box.x;
  const right = f.box.x + f.box.w;
  c.globalAlpha = labels;
  c.font = font(small);
  c.textAlign = "left";
  c.fillStyle = colour.quiet;
  c.fillText(words.scale, left, top);

  // the key: the shading scale at first, then what the colours mean; on narrow screens it takes a second line
  const sw = f.wide ? 12 : 9;
  const ky = f.wide ? top : top + 20;
  c.textAlign = "right";
  const [fewer, more] = words.legend;
  c.globalAlpha = labels * (1 - p2);
  const moreW = c.measureText(more).width;
  c.fillText(more, right, ky);
  let x = right - moreW - 8;
  for (let k = 4; k >= 0; k--) {
    x -= sw;
    c.fillStyle = colour.ink;
    c.globalAlpha = labels * (1 - p2) * (0.06 + 0.5 * (k / 4));
    c.fillRect(x, ky - sw / 2, sw - 2, sw);
  }
  c.globalAlpha = labels * (1 - p2);
  c.fillStyle = colour.quiet;
  c.fillText(fewer, x - 8, ky);

  if (p2 > 0) {
    const [before, now] = words.key;
    c.fillStyle = colour.quiet;
    const nowW = c.measureText(now).width;
    c.globalAlpha = clamp(p3 * 2);
    c.fillText(now, right, ky);
    c.fillStyle = colour.change;
    c.fillRect(right - nowW - 16, ky - 3, 6, 6);
    const bx = p3 > 0 ? right - nowW - 34 : right;
    c.globalAlpha = p2;
    c.fillStyle = colour.quiet;
    c.fillText(before, bx, ky);
    c.fillStyle = colour.text;
    c.fillRect(bx - c.measureText(before).width - 14, ky - 3, 6, 6);
  }

  const foot = f.box.y + f.box.h - 8;
  const reached = mix(mix(0, BEFORE, p2), AFTER, ease(p3));
  c.globalAlpha = labels * clamp(p2 * 3);
  c.textAlign = "left";
  c.fillStyle = colour.quiet;
  const first = `${words.shown}  `;
  c.fillText(first, left, foot);
  c.fillStyle = colour.text;
  c.fillText(figure(reached), left + c.measureText(first).width, foot);
  if (f.wide) {
    const acted = mix(ACTIONS_BEFORE, ACTIONS.reduce((m, v) => m + v, 0), p4);
    c.globalAlpha = labels * clamp(p2 * 3);
    c.textAlign = "right";
    c.fillText(figure(acted), right, foot);
    c.fillStyle = colour.quiet;
    c.fillText(`${words.acted}  `, right - c.measureText(figure(acted)).width, foot);
  }
  c.globalAlpha = 1;
}
