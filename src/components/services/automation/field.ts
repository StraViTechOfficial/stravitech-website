import { monthOfSteps as words } from "../../../../content/services/business-process-automation";
import { automatic, byHand, HELD } from "./steps";

/**
 * A month of hand steps as loose wires between the tools, each carrying its policies as dots.
 * As the tools are connected the wires pull straight into traces, as on a circuit board, and the dots run along them.
 * Then the typing is replaced by reading with AI, with a branch for the cases a person decides, and the Monday report joins last.
 */
export type Frame = { w: number; h: number; box: { x: number; y: number; w: number; h: number }; under: number; edge: number; wide: boolean };
export type Colours = { ink: string; text: string; change: string; wait: string; line: string; edge: string; bg: string; fill: string; font: string };

const HEAD = 44;
const FOOT = 34;
const M = 48;
const STRANDS = 6;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const figure = (n: number) => Math.round(n).toLocaleString("en-IN");
const rand = (n: number) => {
  const v = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return v - Math.floor(v);
};

/** the tools, in the order of words.nodes: where each sits in its box, from 0 to 1 */
const NODES = [
  [0.07, 0.5],
  [0.33, 0.5],
  [0.57, 0.5],
  [0.91, 0.1],
  [0.91, 0.37],
  [0.91, 0.64],
  [0.91, 0.91],
  [0.33, 0.9],
] as const;
const [PDF, AI, SYSTEM, CLIENT, FOLDERS, ACCOUNTS, REPORT, HELD_NODE] = [0, 1, 2, 3, 4, 5, 6, 7];

/** the routes, in the order of words.routes, then the branch to a person: from, to, and the height of each end on its node (-1 to 1) */
const ROUTES = [
  [PDF, SYSTEM, 0, 0],
  [SYSTEM, CLIENT, -0.6, -0.35],
  [SYSTEM, CLIENT, -0.3, 0.35],
  [SYSTEM, FOLDERS, 0, 0],
  [SYSTEM, ACCOUNTS, 0.3, 0],
  [SYSTEM, REPORT, 0.6, 0],
  [AI, HELD_NODE, 0, 0],
] as const;
const BRANCH = 6;

type P = [number, number];
type Box = { x: number; y: number; w: number; h: number };

/** points along a path of straight pieces, evenly spaced by length */
const along = (pts: P[], n: number): P[] => {
  const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = lens.reduce((a, b) => a + b, 0) || 1;
  return Array.from({ length: n }, (_, k) => {
    let d = (k / (n - 1)) * total;
    let i = 0;
    while (i < lens.length - 1 && d > lens[i]) d -= lens[i++];
    const t = lens[i] ? d / lens[i] : 0;
    return [mix(pts[i][0], pts[i + 1][0], t), mix(pts[i][1], pts[i + 1][1], t)];
  });
};
const at = (pts: P[], u: number): P => {
  const f = u * (pts.length - 1);
  const i = Math.min(pts.length - 2, Math.floor(f));
  const t = f - i;
  return [mix(pts[i][0], pts[i + 1][0], t), mix(pts[i][1], pts[i + 1][1], t)];
};

const layout = (box: Box, wide: boolean) => {
  const w = Math.min(wide ? 150 : 84, box.w * 0.19);
  const h = wide ? 40 : 34;
  const nodes = NODES.map(([u, v]) => {
    const cx = Math.min(box.x + box.w - w / 2, Math.max(box.x + w / 2, box.x + u * box.w));
    const cy = Math.min(box.y + box.h - h / 2, Math.max(box.y + h / 2, box.y + v * box.h));
    return { cx, cy, w, h };
  });
  const port = (n: number, side: 1 | -1, y: number): P => [nodes[n].cx + (side * nodes[n].w) / 2, nodes[n].cy + (y * nodes[n].h) / 2];
  /** a wire laid by hand: it sags between its ends, each strand a little differently */
  const wire = (r: number, s: number) => {
    const [a, b, ya, yb] = ROUTES[r];
    const p0 = port(a, 1, ya);
    const p3 = port(b, -1, yb);
    const j = (k: number) => (rand(r * 31 + s * 7 + k) - 0.5) * 2;
    const sag = box.h * (0.1 + 0.08 * rand(r * 13 + s)) * (r === 0 ? 1.4 : 1);
    const dx = p3[0] - p0[0];
    const c1: P = [p0[0] + dx * (0.3 + 0.1 * j(1)), p0[1] + sag + 6 * j(2)];
    const c2: P = [p0[0] + dx * (0.7 + 0.1 * j(3)), p3[1] + sag * 0.8 + 6 * j(4)];
    const q0: P = [p0[0], p0[1] + 3 * j(5)];
    const q3: P = [p3[0], p3[1] + 3 * j(6)];
    return Array.from({ length: M }, (_, k): P => {
      const t = k / (M - 1);
      const u = 1 - t;
      return [u ** 3 * q0[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t ** 3 * q3[0], u ** 3 * q0[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t ** 3 * q3[1]];
    });
  };
  /** a trace: straight runs and 45° corners, as on a board */
  const bend = Math.min(18, box.w * 0.03);
  const trace = (r: number) => {
    const [a, b, ya, yb] = ROUTES[r];
    if (r === 0) return along([port(PDF, 1, 0), port(AI, -1, 0), port(AI, 1, 0), port(SYSTEM, -1, 0)], M);
    if (r === BRANCH) return along([[nodes[AI].cx, nodes[AI].cy + nodes[AI].h / 2], [nodes[HELD_NODE].cx, nodes[HELD_NODE].cy - nodes[HELD_NODE].h / 2]], M);
    const p0 = port(a, 1, ya);
    const p3 = port(b, -1, yb);
    // each trace turns at its own column so they run side by side without crossing: the outermost turns first
    const x = mix(p0[0], p3[0], 0.12 + (0.6 - Math.abs(ya)) * 0.35);
    const dy = p3[1] - p0[1];
    const c = Math.min(bend, Math.abs(dy) / 2) * Math.sign(dy);
    return along([p0, [x - Math.abs(c), p0[1]], [x, p0[1] + c], [x, p3[1] - c], [x + Math.abs(c), p3[1]], p3], M);
  };
  return { nodes, wire, trace };
};

/** `at`: 0 opening, 1 today, 2 connected, 3 read with AI, 4 the report. `settled`: 0 to 1, the opening only. */
export function draw(c: CanvasRenderingContext2D, f: Frame, colour: Colours, now: number, settled: number) {
  const inner = f.w - 2 * f.edge;
  const open: Box = { x: f.edge, y: f.under + 40, w: inner, h: Math.max(f.box.h * 0.8, (f.h - f.under - 40) * 1.25) };
  const fitted: Box = { x: f.box.x, y: f.box.y + HEAD, w: f.box.w, h: f.box.h - HEAD - FOOT };
  const m = ease(clamp(now));
  const box: Box = { x: mix(open.x, fitted.x, m), y: mix(open.y, fitted.y, m), w: mix(open.w, fitted.w, m), h: mix(open.h, fitted.h, m) };
  const L = layout(box, f.wide);
  const labels = clamp((now - 0.6) / 0.35);
  const small = f.wide ? 13 : 11;
  const font = (size: number, weight = 500) => `${weight} ${size}px ${colour.font}`;
  /** how far each route has become a trace */
  const done = ROUTES.map((_, r) => (r === 0 || r === BRANCH ? ease(clamp((now - 2) * 1.5)) : r === 5 ? ease(clamp((now - 3) * 1.5)) : ease(clamp((now - 1) * 1.5 - (r - 1) * 0.12))));
  const ai = done[0];
  const report = done[5];
  /** in the last step the rest steps back while the report joins */
  const back = (r: number) => (r === 5 ? 1 : mix(1, 0.4, report));
  const phase = now * 1.2 + settled * 0.5;
  const grow = (u: number) => (settled >= 1 ? 1 : clamp(settled * 1.6 - u * 0.6));

  c.clearRect(0, 0, f.w, f.h);
  c.textBaseline = "middle";
  c.lineCap = "round";
  c.lineJoin = "round";

  ROUTES.forEach((_, r) => {
    const t = done[r];
    const trace = L.trace(r);
    const branch = r === BRANCH;
    if (branch && t <= 0) return;
    const ink = branch ? colour.wait : colour.change;
    // the strands, pulling together into one trace
    for (let s = 0; s < (branch ? 1 : STRANDS); s++) {
      const wire = branch ? trace : L.wire(r, s);
      const pts = wire.map((p, k): P => [mix(p[0], trace[k][0], t), mix(p[1], trace[k][1], t)]);
      const shown = Math.ceil(M * grow(0));
      if (shown < 2) continue;
      c.globalAlpha = (branch ? t : mix(0.42, s ? 0 : 0.9, t)) * labels * back(r) + (1 - labels) * 0.35 * (1 - t);
      c.strokeStyle = t > 0.5 ? ink : colour.ink;
      c.lineWidth = mix(1, 1.6, t);
      c.beginPath();
      pts.slice(0, shown).forEach(([x, y], k) => (k ? c.lineTo(x, y) : c.moveTo(x, y)));
      c.stroke();
    }
    // the policies passing along: slow by hand, quick once automatic
    const dots = branch ? 6 : 22;
    for (let i = 0; i < dots; i++) {
      const s = i % STRANDS;
      const wire = branch ? trace : L.wire(r, s);
      const speed = mix(0.08, 0.45, t);
      const u = (((rand(r * 97 + i) + phase * speed) % 1) + 1) % 1;
      if (grow(u) < 1) continue;
      const a = at(wire, u);
      const b = at(trace, u);
      const size = mix(2.6, 3, t);
      c.globalAlpha = (branch ? t : 0.9) * back(r);
      c.fillStyle = t > 0.5 ? ink : colour.text;
      c.fillRect(mix(a[0], b[0], t) - size / 2, mix(a[1], b[1], t) - size / 2, size, size);
    }
  });

  // the tools
  const names = f.wide ? words.nodes : words.short;
  L.nodes.forEach((n, i) => {
    const appear = i === AI || i === HELD_NODE ? ai : 1;
    if (appear <= 0) return;
    const x = n.cx - n.w / 2;
    const y = n.cy - n.h / 2;
    c.globalAlpha = appear * clamp(settled * 2) * (i === REPORT ? 1 : mix(1, 0.7, report));
    c.fillStyle = colour.fill;
    c.strokeStyle = i === HELD_NODE ? colour.wait : i === REPORT && report > 0.5 ? colour.change : colour.edge;
    c.lineWidth = 1;
    c.beginPath();
    c.roundRect(x, y, n.w, n.h, 4);
    c.fill();
    c.stroke();
    // pins along the top and bottom edges, as on a chip
    c.fillStyle = colour.edge;
    for (let k = 1; k <= 3; k++) {
      const px = x + (n.w * k) / 4;
      c.fillRect(px - 1, y - 3, 2, 3);
      c.fillRect(px - 1, y + n.h, 2, 3);
    }
    c.fillStyle = colour.text;
    c.font = font(small - 1);
    c.textAlign = "center";
    const label = names[i];
    // a long name takes two lines
    const lines = c.measureText(label).width > n.w - 12 ? split(c, label, n.w - 12) : [label];
    lines.forEach((line, k) => c.fillText(line, n.cx, n.cy + (k - (lines.length - 1) / 2) * (small + 1)));
  });

  // what each route does, beside the tool it reaches
  if (f.wide) {
    c.font = font(small - 2);
    c.fillStyle = colour.ink;
    words.routes.forEach((name, r) => {
      const [, b, , yb] = ROUTES[r];
      const n = L.nodes[b];
      c.globalAlpha = labels * back(r) * (r === 0 ? 1 - ai : 1);
      if (r === 0) {
        c.textAlign = "center";
        c.fillText(name, (L.nodes[PDF].cx + n.cx) / 2, n.cy - 12);
        return;
      }
      c.textAlign = "right";
      c.fillText(name, n.cx - n.w / 2 - 10, n.cy + (yb * n.h) / 2 + (yb > 0 ? 10 : -10));
    });
  }
  // the report's time
  if (report > 0) {
    const n = L.nodes[REPORT];
    c.globalAlpha = report;
    c.font = font(small, 600);
    c.fillStyle = colour.change;
    c.textAlign = "center";
    c.fillText(words.time, n.cx, n.cy + n.h / 2 + small + 4);
  }

  // the scale, the key and the two measures
  const top = f.box.y + 14;
  const left = f.box.x;
  const right = f.box.x + f.box.w;
  c.globalAlpha = labels;
  c.font = font(small);
  c.textAlign = "left";
  c.fillStyle = colour.ink;
  // on a narrow screen the key takes the whole line
  if (f.wide) c.fillText(words.scale, left, top);
  c.textAlign = "right";
  let x = right;
  [colour.wait, colour.change, colour.text].forEach((fill, k) => {
    const name = words.legend[2 - k];
    c.fillStyle = colour.ink;
    c.fillText(name, x, top);
    x -= c.measureText(name).width + 10;
    c.fillStyle = fill;
    c.fillRect(x - 6, top - 3, 6, 6);
    x -= 24;
  });

  const typed = mix(mix(byHand, byHand - automatic, clamp((now - 1) * 1.1)), 0, ai);
  const held = HELD * ai;
  const foot = f.box.y + f.box.h - 8;
  c.textAlign = "left";
  c.fillStyle = colour.ink;
  const first = `${words.typed}  `;
  c.fillText(first, left, foot);
  c.fillStyle = colour.text;
  c.fillText(figure(typed), left + c.measureText(first).width, foot);
  c.textAlign = "right";
  c.fillText(figure(held), right, foot);
  c.fillStyle = colour.ink;
  c.fillText(`${words.held}  `, right - c.measureText(figure(held)).width, foot);
  c.globalAlpha = 1;
}

/** a name broken into lines that fit */
function split(c: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (line && c.measureText(next).width > width) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  return [...lines, line];
}


