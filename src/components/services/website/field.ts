import { monthOfVisits as words } from "../../../../content/services/website-design-development";
import { BANDS, count, dest, enquiries, most, N, read, slot } from "./visits";

/**
 * A month of visits falling through the outline of a website. Each visit falls until it leaves, then rests in a pile
 * beside the band where it left; the few that reach the end land in the enquiry tray under the page.
 * As the site is rewritten band by band, the visits that left there lift out of their pile and fall on.
 */
export type Frame = { w: number; h: number; box: { x: number; y: number; w: number; h: number }; under: number; edge: number; wide: boolean };
export type Colours = { ink: string; quiet: string; text: string; change: string; line: string; bg: string; font: string };

const HEAD = 40;
const FOOT = 32;
/** share of the page each band takes */
const WEIGHTS = [1.3, 1, 1, 0.85];

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const figure = (n: number) => Math.round(n).toLocaleString("en-IN");
const rand = (n: number) => {
  const v = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return v - Math.floor(v);
};

/** what each band shows, as boxes in fractions of the band: x, y, w, h, and whether it is an outline */
type Shape = [number, number, number, number, boolean?];
const OLD: Shape[][] = [
  [[0, 0, 1, 0.6, true], [0.2, 0.7, 0.6, 0.1], [0.36, 0.86, 0.28, 0.07]],
  Array.from({ length: 8 }, (_, i): Shape => [0, 0.02 + i * 0.125, i % 3 ? 0.72 : 0.9, 0.055]),
  [[0, 0.04, 0.46, 0.12], [0, 0.3, 1, 0.07], [0, 0.45, 0.94, 0.07], [0, 0.6, 1, 0.07], [0, 0.75, 0.66, 0.07]],
  Array.from({ length: 12 }, (_, i): Shape => [(i % 3) * 0.35, Math.floor(i / 3) * 0.26, 0.3, 0.17, true]),
];
const NEW: Shape[][] = [
  [[0, 0.02, 0.88, 0.12], [0, 0.19, 0.62, 0.12], [0, 0.38, 0.74, 0.06], ...Array.from({ length: 4 }, (_, i): Shape => [i * 0.26, 0.54, 0.22, 0.24, true]), [0, 0.88, 0.34, 0.1]],
  Array.from({ length: 4 }, (_, i): Shape[] => [[0, 0.04 + i * 0.25, 0.13, 0.16, true], [0.2, 0.07 + i * 0.25, 0.5, 0.09], [0.8, 0.07 + i * 0.25, 0.2, 0.09]]).flat(),
  [[0, 0.06, 0.24, 0.5, true], [0.32, 0.08, 0.6, 0.12], [0.32, 0.3, 0.5, 0.07], [0.32, 0.45, 0.58, 0.07], [0, 0.7, 0.44, 0.22, true], [0.52, 0.7, 0.44, 0.22, true]],
  [[0, 0.02, 1, 0.2, true], [0, 0.29, 1, 0.2, true], [0, 0.56, 1, 0.2, true], [0, 0.84, 0.42, 0.15]],
];
/** the band rewritten in each step: the first screen and services first, then about and contact */
const STEP = [0, 0, 1, 1];

const geometry = (f: Frame) => {
  const b = f.box;
  const top = b.y + HEAD;
  const bottom = b.y + b.h - FOOT;
  const labelW = f.wide ? Math.min(230, b.w * 0.28) : 0;
  const pw = f.wide ? Math.min(190, b.w * 0.22) : Math.max(84, b.w * 0.27);
  const x0 = b.x + labelW;
  const px = x0 + pw + (f.wide ? 18 : 12);
  const pileW = b.x + b.w - (f.wide ? 86 : 62) - px;
  const tp = f.wide ? 8 : 6;
  const sortRow = f.wide ? 13 : 11;
  const trayH = 12 + sortRow * 4;
  const pageBottom = bottom - trayH - (f.wide ? 16 : 12);
  const sum = WEIGHTS.reduce((a, c) => a + c, 0);
  const bands: [number, number][] = [];
  WEIGHTS.reduce((y, w) => {
    const h = ((pageBottom - top) * w) / sum;
    bands.push([y, y + h]);
    return y + h;
  }, top);
  // on phones each band's name sits above its pile
  const lift = f.wide ? 6 : 17;
  const room = bands.map(([a, z]) => z - a - lift - 6);
  const pitch = Math.max(2, Math.min(6.5, ...room.map((h, i) => Math.sqrt((h * pileW) / most[i]) * 0.94)));
  const rows = room.map((h) => Math.max(1, Math.floor(h / pitch)));
  return { top, bottom, labelW, pw, x0, px, pileW, tp, sortRow, trayH, trayTop: pageBottom + (f.wide ? 16 : 12), pageBottom, bands, lift, pitch, rows, trayCols: Math.floor((pw - 10) / tp) };
};
type G = ReturnType<typeof geometry>;

const groups = words.tests.map(([, n]) => n as number);
const groupOf = (k: number) => {
  let g = 0;
  let at = k;
  while (at >= groups[g]) at -= groups[g++];
  return [g, at];
};

/** where a visit rests in a state; `sorted` moves the enquiries into rows by test */
const rest = (g: G, r: number, s: number, sorted = 0): [number, number] => {
  const b = dest(r, s);
  const k = slot(r, s);
  if (b < BANDS) {
    const rows = g.rows[b];
    return [g.px + Math.floor(k / rows) * g.pitch + g.pitch / 2, g.bands[b][0] + g.lift + (k % rows) * g.pitch + g.pitch / 2];
  }
  const loose: [number, number] = [g.x0 + 6 + (k % g.trayCols) * g.tp + g.tp / 2, g.trayTop + 7 + Math.floor(k / g.trayCols) * g.tp + g.tp / 2];
  if (!sorted) return loose;
  const [row, i] = groupOf(k);
  const sp = g.tp + 1;
  return [mix(loose[0], g.x0 + 6 + i * sp + sp / 2, sorted), mix(loose[1], g.trayTop + 6 + row * g.sortRow + g.sortRow / 2, sorted)];
};

/** from one resting place to the next: into the page, down through it, then out to the new place */
const travel = (g: G, r: number, a: [number, number], b: [number, number], t: number): [number, number] => {
  const x = g.x0 + g.pw * (0.12 + 0.76 * rand(r * 3 + 1));
  if (t < 0.22) return [mix(a[0], x, ease(t / 0.22)), a[1]];
  if (t < 0.78) return [x, mix(a[1], b[1], ease((t - 0.22) / 0.56))];
  return [mix(x, b[0], ease((t - 0.78) / 0.22)), b[1]];
};

/** `at`: 0 opening, 1 today, 2 pages rewritten, 3 proof and form, 4 enquiries sorted by test. `settled`: 0 to 1, the visits arriving. */
export function draw(c: CanvasRenderingContext2D, f: Frame, colour: Colours, at: number, settled: number) {
  const g = geometry(f);
  const m1 = ease(clamp(at));
  const p = [ease(clamp(at - 1)), ease(clamp(at - 2))];
  const p4 = ease(clamp(at - 3));
  const labels = clamp((at - 0.6) / 0.35);
  const small = f.wide ? 13 : 11;
  const font = (size: number, weight = 500) => `${weight} ${size}px ${colour.font}`;
  const inner = f.w - 2 * f.edge;

  c.clearRect(0, 0, f.w, f.h);
  c.save();
  // before the first step the drawing waits under the intro, its page centred
  const dx = f.wide ? f.edge + inner / 2 - (f.box.x + f.box.w / 2) : 0;
  const dy = f.under + 40 - g.top;
  c.translate(dx * (1 - m1), dy * (1 - m1));
  c.textBaseline = "middle";

  // the page outline, its bands and what each band shows
  c.strokeStyle = colour.line;
  c.lineWidth = 1;
  c.globalAlpha = clamp(settled * 3);
  c.strokeRect(g.x0 + 0.5, g.top + 0.5, g.pw - 1, g.pageBottom - g.top - 1);
  g.bands.slice(1).forEach(([y]) => {
    c.beginPath();
    c.moveTo(g.x0, Math.round(y) + 0.5);
    c.lineTo(g.x0 + g.pw, Math.round(y) + 0.5);
    c.stroke();
  });
  g.bands.forEach(([y0, y1], b) => {
    const ch = p[STEP[b]];
    const pad = f.wide ? 12 : 7;
    const bx = g.x0 + pad;
    const by = y0 + pad;
    const bw = g.pw - 2 * pad;
    const bh = y1 - y0 - 2 * pad;
    const shapes = (list: Shape[], fill: string, alpha: number) => {
      if (alpha <= 0) return;
      list.forEach(([x, y, w, h, line]) => {
        c.globalAlpha = alpha;
        if (line) {
          c.strokeStyle = fill;
          c.strokeRect(Math.round(bx + x * bw) + 0.5, Math.round(by + y * bh) + 0.5, Math.max(2, w * bw - 1), Math.max(2, h * bh - 1));
        } else {
          c.fillStyle = fill;
          c.fillRect(bx + x * bw, by + y * bh, w * bw, Math.max(1.5, h * bh));
        }
      });
    };
    shapes(OLD[b], colour.quiet, clamp(settled * 3) * 0.32 * (1 - ch));
    // a rewritten band is the change while its step plays, then settles into the page
    const tint = ch * (1 - clamp(at - STEP[b] - 2));
    shapes(NEW[b], colour.ink, 0.42 * ch * (1 - tint));
    shapes(NEW[b], colour.change, 0.6 * tint);
  });

  // the enquiry tray; it widens as the enquiries sort into rows
  const trayW = mix(g.pw, Math.min(g.px + g.pileW - g.x0, 6 + groups[0] * (g.tp + 1) + (f.wide ? 150 : 110)), p4);
  c.globalAlpha = clamp(settled * 3);
  c.strokeStyle = colour.line;
  c.strokeRect(g.x0 + 0.5, g.trayTop + 0.5, trayW - 1, g.trayH - 1);

  // the visits
  const size = Math.max(1.6, g.pitch * 0.62);
  const tsize = g.tp * 0.62;
  for (let r = 0; r < N; r++) {
    let pos: [number, number];
    let moving = false;
    let end = dest(r, 0);
    let alpha = 1;
    if (at < 1 && settled < 1) {
      // arriving: each visit falls from above the page to where it leaves
      const t = clamp(settled * 1.8 - rand(r) * 0.8);
      if (t <= 0) continue;
      const to = rest(g, r, 0);
      pos = travel(g, r, [g.x0 + g.pw * (0.12 + 0.76 * rand(r * 3 + 1)), g.top - 14 - rand(r * 7) * 40], to, mix(0.22, 1, t));
      moving = t < 1;
      alpha = clamp(t * 5);
    } else {
      const s = at < 2 ? 0 : at < 3 ? 1 : 2;
      const from = rest(g, r, s, s === 2 ? p4 : 0);
      end = dest(r, s);
      if (s === 2) pos = from;
      else {
        const to = rest(g, r, s + 1);
        const t = clamp(p[s] * 1.6 - rand(r * 5) * 0.6);
        const leaves = dest(r, s) !== dest(r, s + 1);
        pos = leaves ? travel(g, r, from, to, t) : [mix(from[0], to[0], ease(t)), mix(from[1], to[1], ease(t))];
        moving = leaves && t > 0 && t < 1;
        end = t > 0.5 ? dest(r, s + 1) : dest(r, s);
      }
    }
    const enquiry = end === BANDS;
    const sz = enquiry ? tsize : size;
    c.globalAlpha = alpha * (moving ? 0.95 : enquiry ? 1 : 0.62);
    c.fillStyle = enquiry ? colour.change : moving ? colour.text : colour.ink;
    c.fillRect(pos[0] - sz / 2, pos[1] - sz / 2, sz, sz);
  }

  // how many left at each band, at the end of its pile
  const between = (b: number) => (at < 2 ? mix(count(0, b), count(1, b), p[0]) : mix(count(1, b), count(2, b), p[1]));
  c.font = font(small - 1);
  c.textAlign = "left";
  g.bands.forEach(([y0], b) => {
    const n = between(b);
    const rows = g.rows[b];
    const cols = Math.ceil(n / rows);
    const used = Math.min(rows, Math.ceil(n)) * g.pitch;
    const x = g.px + cols * g.pitch + (f.wide ? 10 : 6);
    const y = y0 + g.lift + used / 2;
    c.globalAlpha = labels;
    c.fillStyle = colour.text;
    const num = figure(n);
    c.fillText(num, x, y);
    c.fillStyle = colour.quiet;
    c.fillText(` ${words.left}`, x + c.measureText(num).width, y);
    if (!f.wide) {
      c.font = font(10);
      c.fillStyle = colour.quiet;
      c.fillText(words.bands[b][0], g.px, y0 + 9);
      c.font = font(small - 1);
    }
  });

  // the page's bands, named on the left: what each shows today, then once rewritten
  if (f.wide) {
    const right = g.x0 - 16;
    const room = g.labelW - 28;
    const wrap = (text: string) => {
      if (c.measureText(text).width <= room) return [text];
      const w = text.split(" ");
      for (let k = w.length - 1; k > 0; k--) {
        const a = w.slice(0, k).join(" ");
        if (c.measureText(a).width <= room) return [a, w.slice(k).join(" ")];
      }
      return [text];
    };
    c.textAlign = "right";
    g.bands.forEach(([y0, y1], b) => {
      const ch = p[STEP[b]];
      const [name, was, now] = words.bands[b];
      const mid = (y0 + y1) / 2;
      c.font = font(small);
      c.globalAlpha = labels;
      c.fillStyle = colour.text;
      c.fillText(name, right, mid - 10);
      c.font = font(small - 1);
      const line = (text: string, fill: string, alpha: number) => {
        if (alpha <= 0) return;
        c.globalAlpha = labels * alpha;
        c.fillStyle = fill;
        wrap(text).forEach((part, k) => c.fillText(part, right, mid + 9 + k * (small + 3)));
      };
      line(was, colour.quiet, 1 - clamp(ch * 2));
      const tint = 1 - clamp(at - STEP[b] - 2);
      line(now, colour.text, clamp(ch * 2 - 1) * (1 - tint));
      line(now, colour.change, clamp(ch * 2 - 1) * tint);
    });
    const mid = g.trayTop + g.trayH / 2;
    c.font = font(small);
    c.globalAlpha = labels;
    c.fillStyle = colour.text;
    c.fillText(words.tray[0], right, mid - 9);
    c.font = font(small - 1);
    c.fillStyle = colour.quiet;
    c.globalAlpha = labels * (1 - clamp(p4 * 2));
    c.fillText(words.tray[1], right, mid + 9);
    c.globalAlpha = labels * clamp(p4 * 2 - 1);
    c.fillText(words.tray[2], right, mid + 9);
  } else {
    c.font = font(10);
    c.textAlign = "left";
    c.globalAlpha = labels * (1 - p4);
    c.fillStyle = colour.quiet;
    c.fillText(words.tray[0], g.x0 + g.pw + 12, g.trayTop + g.trayH / 2);
  }

  // the enquiries by test
  if (p4 > 0) {
    c.textAlign = "left";
    const sp = g.tp + 1;
    words.tests.forEach(([name, n], row) => {
      const y = g.trayTop + 6 + row * g.sortRow + g.sortRow / 2;
      const x = g.x0 + 6 + groups[0] * sp + (f.wide ? 14 : 8);
      c.globalAlpha = clamp(p4 * 2 - 1);
      c.font = font(small - 2);
      c.fillStyle = colour.quiet;
      c.fillText(name, x, y);
      c.fillStyle = colour.change;
      c.font = font(small - 2, 600);
      c.fillText(` ${n}`, x + c.measureText(name).width + 2, y);
    });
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
  const [visit, enquiry] = words.legend;
  c.textAlign = "right";
  const eW = c.measureText(enquiry).width;
  c.fillText(enquiry, right, top);
  c.fillStyle = colour.change;
  c.fillRect(right - eW - 16, top - 3, 6, 6);
  const vX = right - eW - 34;
  c.fillStyle = colour.quiet;
  c.fillText(visit, vX, top);
  c.globalAlpha = labels * 0.62;
  c.fillStyle = colour.ink;
  c.fillRect(vX - c.measureText(visit).width - 14, top - 3, 6, 6);

  const value = (list: number[]) => (at < 2 ? mix(list[0], list[1], p[0]) : mix(list[1], list[2], p[1]));
  const foot = f.box.y + f.box.h - 8;
  c.globalAlpha = labels;
  c.textAlign = "left";
  c.fillStyle = colour.quiet;
  const first = `${words.read}  `;
  c.fillText(first, left, foot);
  c.fillStyle = colour.text;
  c.fillText(figure(value(read)), left + c.measureText(first).width, foot);
  c.textAlign = "right";
  const total = figure(value(enquiries));
  c.fillText(total, right, foot);
  c.fillStyle = colour.quiet;
  c.fillText(`${words.enquiries}  `, right - c.measureText(total).width, foot);
  c.restore();
}
