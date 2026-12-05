import { monthOfRequests } from "../../../../content/services/approval-workflow-system";

/**
 * One month of requests, as slips on a plane measured in slip spacings (0.4 apart).
 * They start in a heap on the left, run along three lanes past the approvers' columns and land in the record on the right.
 * Lane 1 stops at the head of department, lane 2 also at accounts, lane 3 also at the owner.
 */
const { routes } = monthOfRequests;
const N = routes.reduce((n, [, c]) => n + c, 0);
const STEP = 0.4;
const HEAP = { x: 0, y: 0.4, cols: 12 };
const ENTRY = 6.2;
const EXIT = 25;
const STATIONS = [11.4, 16.6, 21.8];
const LANES = [2.2, 6.9, 11.6];
const RECORD = { x: 26.4, y: 1.4, cols: 14 };
const STAND_IN = { x: 16.6, y: 15.2 };
const WIDTH = RECORD.x + (RECORD.cols - 1) * STEP;

const rand = (n: number) => {
  const v = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return v - Math.floor(v);
};

type Slip = {
  route: number;
  /** opening field, heap, record */
  ox: number;
  oy: number;
  hx: number;
  hy: number;
  rx: number;
  ry: number;
  /** when it leaves the heap, 0 to 1 */
  leave: number;
  /** waits a day at this station (index), or -1 */
  late: number;
  standIn: boolean;
  declined: boolean;
  /** waiting in the heap for more than two days */
  old: boolean;
};

// each slip's route, mixed through the heap
const order = Array.from({ length: N }, (_, i) => i).sort((a, b) => rand(a + 11) - rand(b + 11));
const routeOf: number[] = [];
let k = 0;
routes.forEach(([, count], r) => {
  for (let j = 0; j < count; j++) routeOf[order[k++]] = r;
});

const slips: Slip[] = Array.from({ length: N }, (_, i) => {
  const col = i % HEAP.cols;
  const row = Math.floor(i / HEAP.cols);
  const fc = i % 40;
  const fr = Math.floor(i / 40);
  return {
    route: routeOf[i],
    ox: (fc / 39) * WIDTH + (rand(i + 3) - 0.5) * 0.5,
    oy: 1 + fr * 1.15 + (rand(i + 7) - 0.5) * 0.6,
    hx: HEAP.x + col * STEP,
    hy: HEAP.y + row * STEP,
    rx: 0,
    ry: 0,
    // the front of the heap leaves first
    leave: (1 - row / (N / HEAP.cols)) * 0.75 + rand(i + 5) * 0.25,
    late: -1,
    standIn: false,
    declined: false,
    old: rand(i + 9) < 0.16,
  };
});

// 23 wait a day: 13 at the head of department, 8 at accounts (6 of them go to the stand-in), 2 at the owner
const pick = (route: number[], n: number, at: number, seed: number, standIn = 0) =>
  slips
    .map((s, i) => ({ s, i }))
    .filter(({ s }) => route.includes(s.route) && s.late < 0 && s.leave > 0.25 && s.leave < 0.8)
    .sort((a, b) => rand(a.i + seed) - rand(b.i + seed))
    .slice(0, n)
    .forEach(({ s }, j) => {
      s.late = at;
      s.standIn = j < standIn;
    });
pick([0, 1, 2], 13, 0, 101);
pick([1, 2], 8, 1, 202, 6);
pick([2], 2, 2, 303);

// the record fills in the order requests are decided; 15 declined, spread through it
slips
  .map((s, i) => ({ s, i }))
  .sort((a, b) => a.s.leave - b.s.leave)
  .forEach(({ s, i }, j) => {
    s.rx = RECORD.x + (j % RECORD.cols) * STEP;
    s.ry = RECORD.y + Math.floor(j / RECORD.cols) * STEP;
    s.declined = rand(i + 41) < 15 / N;
  });
// exactly 15 declined, whatever the random draw gave
{
  const declined = slips.filter((s) => s.declined);
  const open = slips.filter((s) => !s.declined).sort((a, b) => rand(a.hx * 13 + a.hy) - rand(b.hx * 13 + b.hy));
  declined.slice(15).forEach((s) => (s.declined = false));
  open.slice(0, Math.max(0, 15 - declined.length)).forEach((s) => (s.declined = true));
}

export type Frame = { w: number; h: number; box: { x: number; y: number; w: number; h: number }; under: number; wide: boolean };
export type Colours = { ink: string; quiet: string; change: string; wait: string; font: string };

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** The plane runs from -1.8 (the approvers' names) to 13.4 (the stand-in's name) */
const TOP = -1.8;
const BOTTOM = 16.6;
const shots = ({ w, box, under }: Frame) => {
  const open = Math.max(w / (WIDTH + 2), 9);
  const fit = Math.min(box.w / (WIDTH + 1), box.h / (BOTTOM - TOP));
  return [
    { scale: open, x: (w - WIDTH * open) / 2, y: under + 1.2 * open },
    { scale: fit, x: box.x + (box.w - WIDTH * fit) / 2, y: box.y + (box.h - (BOTTOM - TOP) * fit) / 2 - TOP * fit },
  ];
};

/** A slip's place along its lane, from the heap (0) to the record (1) */
const along = (s: Slip, u: number) => {
  const y = LANES[s.route];
  const legs: [number, number][] = [
    [s.hx, s.hy],
    [ENTRY, y],
    [EXIT, y],
    [s.rx, s.ry],
  ];
  const lengths = legs.slice(1).map(([x, yy], i) => Math.hypot(x - legs[i][0], yy - legs[i][1]));
  let d = u * lengths.reduce((a, b) => a + b, 0);
  for (let i = 0; i < lengths.length; i++) {
    if (d <= lengths[i] || i === lengths.length - 1) {
      const t = lengths[i] ? Math.min(1, d / lengths[i]) : 1;
      return { x: mix(legs[i][0], legs[i + 1][0], t), y: mix(legs[i][1], legs[i + 1][1], t), total: lengths.reduce((a, b) => a + b, 0), first: lengths[0] };
    }
    d -= lengths[i];
  }
  return { x: s.rx, y: s.ry, total: 1, first: 0 };
};

/** `at`: 0 opening, 1 the heap, 2 on their routes, 3 raised again, 4 on record. `settled`: 0 to 1, the opening only. */
export function draw(c: CanvasRenderingContext2D, f: Frame, colour: Colours, at: number, settled: number) {
  const [a, b] = shots(f);
  const m = ease(clamp(at));
  const cam = { scale: a.scale * (b.scale / a.scale) ** m, x: mix(a.x, b.x, m), y: mix(a.y, b.y, m) };
  const X = (x: number) => cam.x + x * cam.scale;
  const Y = (y: number) => cam.y + y * cam.scale;
  const flow = at - 1.45;
  const lanes = ease(clamp((at - 1.3) / 0.5));
  const raised = clamp((at - 2.65) / 0.3);
  const shown = clamp(settled * 1.4);
  const clear = (x: number) => (f.wide ? mix(1, clamp((x - f.box.x + 30) / 30), m) : 1);

  c.clearRect(0, 0, f.w, f.h);
  const sw = Math.max(1.6, Math.min(cam.scale * 0.3, 9));
  const sh = sw * 0.62;

  // lanes, the approvers' columns and the stand-in
  c.lineWidth = 1;
  c.strokeStyle = colour.ink;
  if (lanes > 0) {
    c.globalAlpha = 0.4 * lanes;
    c.beginPath();
    LANES.forEach((y) => {
      c.moveTo(X(ENTRY), Y(y));
      c.lineTo(X(EXIT), Y(y));
    });
    STATIONS.forEach((x, i) => {
      c.moveTo(X(x), Y(-0.9));
      c.lineTo(X(x), Y(LANES[i] + 0.9));
    });
    c.stroke();
    c.globalAlpha = lanes;
    // a stop where a lane meets an approver
    LANES.forEach((y, r) =>
      STATIONS.slice(0, r + 1).forEach((x) => {
        c.beginPath();
        c.arc(X(x), Y(y), Math.max(3, cam.scale * 0.42), 0, 7);
        c.fillStyle = getBg(c);
        c.fill();
        c.stroke();
      }),
    );
  }
  const cover = clamp((at - 2.75) / 0.3) * (1 - clamp((at - 3.5) / 0.3));
  if (cover > 0) {
    c.globalAlpha = cover;
    c.setLineDash([3, 4]);
    c.beginPath();
    c.moveTo(X(STATIONS[1]), Y(LANES[2] + 0.5));
    c.lineTo(X(STAND_IN.x), Y(STAND_IN.y - 0.5));
    c.stroke();
    c.setLineDash([]);
    c.beginPath();
    c.arc(X(STAND_IN.x), Y(STAND_IN.y), Math.max(3, cam.scale * 0.42), 0, 7);
    c.stroke();
  }

  // the slips
  const rings: { x: number; y: number }[] = [];
  slips.forEach((s, i) => {
    const raw = clamp((flow - s.leave * 1.25) / 1.15);
    let p = along(s, raw);
    let x = p.x;
    let y = p.y;
    let held = false;
    if (s.late >= 0) {
      // stop at the station until the reminder, then catch up
      const stationU = (p.first + (STATIONS[s.late] - ENTRY)) / p.total;
      const release = clamp((at - 3.3) / 0.45);
      if (raw >= stationU && release < 1) {
        held = true;
        const u = mix(stationU, Math.max(raw, stationU), ease(release));
        p = along(s, u);
        const jitter = ((i % 5) - 2) * 0.5;
        x = p.x + (release ? 0 : jitter * 0.6);
        y = p.y + (release ? 0 : 0.8 + (i % 3) * 0.4);
        if (s.standIn) {
          const go = ease(clamp((at - 2.8) / 0.3)) * (1 - ease(release));
          x = mix(x, STAND_IN.x + jitter * 0.7, go);
          y = mix(y, STAND_IN.y - 0.9 - (i % 2) * 0.4, go);
        }
      }
    }
    const lift = (1 - settled) * (20 + rand(i) * 40);
    const ox = mix(s.ox, s.hx, ease(clamp(at)));
    const oy = mix(s.oy, s.hy, ease(clamp(at)));
    if (raw <= 0 && !held) {
      x = ox;
      y = oy;
    }
    const px = X(x);
    const py = Y(y) + lift;
    if (px < -10 || px > f.w + 10 || py < -10 || py > f.h + 10) return;
    const landed = raw >= 1 && !held;
    c.globalAlpha = shown * clear(px) * (landed ? (s.declined ? 0.55 : 1) : 0.7);
    c.fillStyle = landed ? (s.declined ? colour.ink : colour.change) : held ? colour.wait : s.old && at < 1.9 ? colour.wait : colour.ink;
    c.fillRect(px - sw / 2, py - sh / 2, sw, sh);
    if (held && raised > 0 && !s.standIn) rings.push({ x: px, y: py });
  });
  c.strokeStyle = colour.wait;
  c.globalAlpha = raised * (1 - clamp((at - 3.35) / 0.3));
  c.beginPath();
  rings.forEach(({ x, y }) => {
    c.moveTo(x + sw, y);
    c.arc(x, y, sw, 0, 7);
  });
  c.stroke();

  // labels
  const write = (text: string, x: number, y: number, alpha: number, align: CanvasTextAlign = "left") => {
    if (alpha <= 0) return;
    c.globalAlpha = alpha;
    c.textAlign = align;
    c.fillText(text, x, y);
  };
  const small = cam.scale < 14;
  c.font = `500 ${small ? 10 : 13}px ${colour.font}`;
  c.fillStyle = colour.quiet;
  write(monthOfRequests.inbox, X(HEAP.x), Y(-0.6), clamp(at * 2 - 1) * (1 - lanes) * shown);
  monthOfRequests.stations.forEach((name, i) => write(small ? name.replace("Head of department", "Head") : name, X(STATIONS[i]), Y(-1.3), lanes, "center"));
  routes.forEach(([name, count], r) => write(`${name} · ${count}`, X(ENTRY), Y(LANES[r] - 0.75), lanes * clamp((at - 1.6) * 3)));
  write(monthOfRequests.standIn, X(STAND_IN.x), Y(STAND_IN.y + 1.2), cover, "center");
  const landed = slips.filter((s) => clamp((flow - s.leave * 1.25) / 1.15) >= 1).length;
  write(monthOfRequests.record, X(RECORD.x), Y(RECORD.y - 0.9), lanes);
  write(at > 3.9 ? monthOfRequests.outcome.join(" · ") : landed ? String(landed) : "", X(RECORD.x), Y(RECORD.y + 12.4), lanes);
  c.globalAlpha = 1;
}

let bg = "";
const getBg = (c: CanvasRenderingContext2D) => (bg ||= getComputedStyle(c.canvas).getPropertyValue("--bg") || "#0a0f1c");
