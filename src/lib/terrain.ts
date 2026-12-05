/** The land on Home's closing map: its height lines, and the easiest way across it. */
export type Point = readonly [x: number, y: number];
export const W = 900;
export const H = 760;
export const START: Point = [120, 610];
/** where the business is going: first one place, then the other, then wherever the reader points */
export const goals: readonly Point[] = [
  [640, 330],
  [600, 120],
];

/** x, y, half-width, half-height, turn, height */
const hills = [
  [300, 430, 120, 82, -0.5, 1],
  [470, 190, 90, 130, 0.5, 0.9],
  [585, 520, 96, 120, 0.35, 1.05],
  [150, 190, 130, 100, 0.3, 0.8],
  [800, 270, 105, 120, -0.3, 0.95],
  [370, 735, 150, 60, 0.1, 0.7],
  [860, 660, 110, 90, 0.4, 0.8],
] as const;
const height = (x: number, y: number) =>
  hills.reduce((sum, [cx, cy, a, b, turn, top]) => {
    const [dx, dy] = [x - cx, y - cy];
    const u = (dx * Math.cos(turn) + dy * Math.sin(turn)) / a;
    const v = (dy * Math.cos(turn) - dx * Math.sin(turn)) / b;
    return sum + top * Math.exp(-(u * u + v * v) / 1.4);
  }, 0.035 * Math.sin(x / 47 + Math.sin(y / 61)) + 0.035 * Math.cos(y / 53 + x / 90));

const mid = (a: Point, b: Point): Point => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const text = ([x, y]: Point) => `${x.toFixed(1)} ${y.toFixed(1)}`;
/** A soft curve along a line of points. */
function curve(line: Point[], closed: boolean) {
  const last = line.length - 1;
  const by = (l: Point[], i: number) => (closed ? l[(i + l.length) % l.length] : l[Math.min(last, Math.max(0, i))]);
  for (let pass = 0; pass < 3; pass++) line = line.map((p, i, l) => (closed || (i && i < last) ? mid(p, mid(by(l, i - 1), by(l, i + 1))) : p));
  const p = line.filter((_, i) => i % 2 === 0 || (!closed && i === last));
  if (closed) return `M${text(mid(p[p.length - 1], p[0]))}` + p.map((q, i) => `Q${text(q)} ${text(mid(q, p[(i + 1) % p.length]))}`).join("") + "Z";
  return `M${text(p[0])}` + p.slice(1, -1).map((q, i) => `Q${text(q)} ${text(mid(q, p[i + 2]))}`).join("") + `L${text(p[p.length - 1])}`;
}

/** One height line, as an SVG path (marching squares, with the pieces joined up). */
export function heightLine(level: number) {
  const step = 12;
  const [cols, rows] = [W / step, Math.ceil(H / step)];
  const h = Array.from({ length: (cols + 1) * (rows + 1) }, (_, k) => height((k % (cols + 1)) * step, Math.floor(k / (cols + 1)) * step) - level);
  const at = (i: number, j: number) => j * (cols + 1) + i;
  // an edge runs right (0) or down (1) from its corner; each is shared by two cells at most
  const next = new Map<number, number[]>();
  const spot = (edge: number): Point => {
    const [k, down] = [edge >> 1, edge & 1];
    const t = h[k] / (h[k] - h[down ? k + cols + 1 : k + 1]);
    const [x, y] = [k % (cols + 1), Math.floor(k / (cols + 1))];
    return [(x + (down ? 0 : t)) * step, (y + (down ? t : 0)) * step];
  };
  const join = (a: number, b: number) => [[a, b], [b, a]].forEach(([p, q]) => next.set(p, [...(next.get(p) ?? []), q]));
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const [a, b, c, d] = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)];
      const cut = ([[a, b, a * 2], [b, c, b * 2 + 1], [d, c, d * 2], [a, d, a * 2 + 1]] as const).filter(([p, q]) => h[p] > 0 !== h[q] > 0).map((e) => e[2]);
      for (let k = 0; k + 1 < cut.length; k += 2) join(cut[k], cut[k + 1]);
    }
  let path = "";
  const follow = (from: number) => {
    const line: number[] = [];
    for (let e: number | undefined = from; e !== undefined; ) {
      line.push(e);
      const on: number | undefined = next.get(e)!.find((n) => next.has(n) && n !== line.at(-2));
      next.delete(e);
      e = on;
    }
    return line;
  };
  // open lines first, from their ends; what is left are closed rings
  for (const [edge] of [...next].sort((p, q) => p[1].length - q[1].length)) {
    if (!next.has(edge)) continue;
    const closed = next.get(edge)!.length > 1;
    const edges = follow(edge);
    if (edges.length > 9) path += curve(edges.map(spot), closed);
  }
  return path;
}

const CELL = 20;
const COLS = W / CELL + 1;
const ROWS = H / CELL + 1;
let back: Int32Array | undefined;
/** For every place on the map, the place before it on the easiest way from the start. */
function ways() {
  const n = COLS * ROWS;
  const cost = new Float64Array(n).fill(Infinity);
  const from = new Int32Array(n).fill(-1);
  const effort = Array.from({ length: n }, (_, k) => 1 + 14 * Math.max(0, height((k % COLS) * CELL, Math.floor(k / COLS) * CELL)) ** 2);
  cost[cell(START)] = 0;
  // each place that gets easier to reach is looked at again
  const queue = new Set([cell(START)]);
  for (const k of queue) {
    queue.delete(k);
    for (let dy = -2; dy <= 2; dy++)
      for (let dx = -2; dx <= 2; dx++) {
        const [x, y] = [(k % COLS) + dx, Math.floor(k / COLS) + dy];
        if (x < 0 || y < 0 || x >= COLS || y >= ROWS) continue;
        const to = y * COLS + x;
        const c = cost[k] + (Math.hypot(dx, dy) * (effort[k] + effort[to])) / 2;
        if (c >= cost[to] - 1e-9) continue;
        cost[to] = c;
        from[to] = k;
        queue.add(to);
      }
  }
  return from;
}
const cell = ([x, y]: Point) => Math.round(y / CELL) * COLS + Math.round(x / CELL);

/** The easiest way from the start to a place, as evenly spaced points. */
export function route(to: Point, points = 72): Point[] {
  back ??= ways();
  let line: Point[] = [to];
  for (let k = back[cell(to)]; k >= 0; k = back[k]) line.unshift([(k % COLS) * CELL, Math.floor(k / COLS) * CELL]);
  line[0] = START;
  if (line.length < 2) line = [START, to];
  const spread = (l: Point[]) => {
    const far = [0];
    for (let i = 1; i < l.length; i++) far.push(far[i - 1] + Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]));
    let i = 1;
    return Array.from({ length: points }, (_, n): Point => {
      const d = (far[far.length - 1] * n) / (points - 1);
      while (i < l.length - 1 && far[i] < d) i++;
      const t = (d - far[i - 1]) / (far[i] - far[i - 1] || 1);
      return [l[i - 1][0] + (l[i][0] - l[i - 1][0]) * t, l[i - 1][1] + (l[i][1] - l[i - 1][1]) * t];
    });
  };
  line = spread(line);
  for (let pass = 0; pass < 14; pass++) line = line.map((p, i): Point => (i && i < points - 1 ? [(line[i - 1][0] + p[0] * 2 + line[i + 1][0]) / 4, (line[i - 1][1] + p[1] * 2 + line[i + 1][1]) / 4] : p));
  return spread(line);
}
export const draw = (line: Point[]) => "M" + line.map(text).join("L");
