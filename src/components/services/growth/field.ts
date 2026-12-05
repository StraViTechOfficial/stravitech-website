/**
 * One year of orders as a calendar of dots, filmed by one camera.
 * Distances are in dots: a day is a row of 16, a week is 6 rows, months stand in two rows of six (April to March).
 */
const months = ["April", "May", "June", "July", "August", "September", "October", "November", "December", "January", "February", "March"];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const weeksIn = (m: number) => (m % 3 === 2 ? 5 : 4);
const monthX = (m: number) => (m % 6) * 19.6;
const monthY = (m: number) => Math.floor(m / 6) * 42;
const thisMonth = 8;
const left = monthX(thisMonth);
const top = monthY(thisMonth);
const unfinished = [22, 41, 58, 77, 90];

type Dot = { x: number; y: number; quarter: boolean; /** place in this week, or -1 */ week: number; lift: number };
const dots: Dot[] = months.flatMap((_, m) =>
  Array.from({ length: weeksIn(m) * 96 }, (_, i) => {
    const week = Math.floor(i / 96);
    const x = monthX(m) + (i % 16);
    const y = monthY(m) + week * 7 + Math.floor((i % 96) / 16);
    const noise = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
    return { x, y, quarter: m >= 6 && m <= 8, week: m === thisMonth && week === 0 ? i : -1, lift: Math.sin(x / 9 + y / 14) * 5 + (noise - Math.floor(noise)) * 9 };
  }),
);

type Shot = { x: number; y: number; scale: number; atX: number; atY: number; tilt: number };
export type Frame = { w: number; h: number; /** where the calendar may stand once the opening has passed */ box: { x: number; y: number; w: number; h: number }; /** bottom of the opening text */ under: number; wide: boolean };
export type Colours = { ink: string; quiet: string; change: string; wait: string; font: string };

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const depth = 62;

const shots = ({ w, h, box, under }: Frame): Shot[] => {
  const atX = box.x + box.w / 2;
  const atY = box.y + box.h / 2;
  const ground = Math.max(w / 88, 8.5, Math.min((h - under) / 22, w / 50));
  const week = Math.min((box.w - 52) / 15.6, box.h / 9.6);
  return [
    { x: 50, y: 58, scale: ground, atX: w / 2, atY: under + 13 * ground, tilt: 1.16 },
    { x: 56.5, y: 36, scale: Math.min(box.w / 114, box.h / 80), atX, atY, tilt: 0 },
    { x: 27.1, y: 57, scale: Math.min(box.w / 55.5, box.h / 39), atX, atY, tilt: 0 },
    { x: left + 7.5, y: top + 3.6, scale: week, atX: atX + 26, atY, tilt: 0 },
  ];
};

/** Zooms evenly: the point travels with the scale, so the shot never swings. */
const between = (a: Shot, b: Shot, t: number): Shot => {
  const scale = a.scale * (b.scale / a.scale) ** t;
  const even = Math.abs(b.scale / a.scale - 1) > 0.05 && !a.tilt ? (1 / scale - 1 / a.scale) / (1 / b.scale - 1 / a.scale) : t;
  return { x: mix(a.x, b.x, even), y: mix(a.y, b.y, even), scale, atX: mix(a.atX, b.atX, t), atY: mix(a.atY, b.atY, t), tilt: mix(a.tilt, b.tilt, t) };
};

/** `at`: 0 opening, 1 year, 2 quarter, 3 week, 4 weekly review. `settled`: 0 to 1, the opening only. */
export function draw(c: CanvasRenderingContext2D, f: Frame, colour: Colours, at: number, settled: number) {
  const all = shots(f);
  const from = Math.min(2, Math.floor(at));
  const cam = between(all[from], all[from + 1], clamp(at - from));
  const sin = Math.sin(cam.tilt);
  const cos = Math.cos(cam.tilt);
  const toQuarter = clamp(at - 1);
  const toWeek = clamp(at - 2);
  const done = clamp(at - 3);
  const moved = clamp((done - 0.8) / 0.2);
  const place = (x: number, y: number, up = 0) => {
    const near = 1 / Math.max(0.2, 1 - ((y - cam.y) * sin) / depth);
    const size = cam.scale * near;
    return { x: cam.atX + (x - cam.x) * size, y: cam.atY + ((y - cam.y) * cos - up * sin) * size, size, near };
  };
  // the calendar never runs under the words beside it (or above it, on a phone)
  const clear = (x: number, y: number) => mix(1, f.wide ? clamp((x - f.box.x + 50) / 50) : clamp((y - f.box.y + 40) / 30), clamp(at * 1.6 - 0.6));

  c.clearRect(0, 0, f.w, f.h);
  const greys = Array.from({ length: 12 }, () => new Path2D());
  const week: (Dot & { sx: number; sy: number; r: number })[] = [];
  for (const d of dots) {
    const p = place(d.x, d.y, settled < 1 ? d.lift * (1 - settled) : 0);
    const r = Math.max(0.6, p.size * mix(0.24, 0.3, toWeek));
    if (d.week >= 0) {
      week.push({ ...d, sx: p.x, sy: p.y, r });
      continue;
    }
    if (p.x < -r || p.x > f.w + r || p.y < -r || p.y > f.h + r) continue;
    const far = sin > 0 ? mix(1, clamp((p.near - 0.42) / 0.5), clamp(sin * 1.2)) : 1;
    const a = (d.quarter ? 0.69 : mix(0.69, 0.16, toQuarter)) * far * (1 - clamp(toWeek * 1.5)) * clear(p.x, p.y) * mix(0.3, 1, settled);
    const shade = Math.round(a * 16);
    if (shade < 1) continue;
    const path = greys[Math.min(11, shade)];
    if (r < 1.1) path.rect(p.x - r, p.y - r * Math.max(0.5, cos), 2 * r, 2 * r * Math.max(0.5, cos));
    else {
      path.moveTo(p.x + r, p.y);
      path.ellipse(p.x, p.y, r, r * Math.max(0.45, cos), 0, 0, 7);
    }
  }
  c.fillStyle = colour.ink;
  greys.forEach((path, i) => {
    c.globalAlpha = i / 16;
    c.fill(path);
  });

  // this week: planned as rings, filled as the work is done
  c.lineWidth = 1.5;
  for (const d of week) {
    const late = unfinished.indexOf(d.week);
    const isDone = late < 0 && done * 1.25 > (d.week + 1) / 96;
    const to = place(left + late, top + 7.6);
    const x = late < 0 ? d.sx : mix(d.sx, to.x, moved);
    const y = late < 0 ? d.sy : mix(d.sy, to.y, moved);
    c.beginPath();
    c.ellipse(x, y, d.r, d.r * Math.max(0.45, cos), 0, 0, 7);
    c.fillStyle = c.strokeStyle = late >= 0 && done > 0.8 ? colour.wait : colour.change;
    c.globalAlpha = isDone ? 1 : 1 - clamp(toWeek * 2 - 1);
    c.fill();
    if (toWeek > 0.5) {
      c.globalAlpha = 1;
      c.stroke();
    }
  }

  // labels
  c.fillStyle = colour.quiet;
  c.font = `500 ${f.wide ? 13 : 11}px ${colour.font}`;
  const write = (text: string, x: number, y: number, a: number) => {
    if (a <= 0) return;
    c.globalAlpha = a;
    c.fillText(text, x, y);
  };
  const named = clamp(at * 4 - 3) * (1 - clamp(toWeek * 3));
  months.forEach((name, m) => {
    const inQuarter = m >= 6 && m <= 8;
    const p = place(monthX(m), monthY(m));
    const a = named * (inQuarter ? 1 : 1 - clamp(toQuarter * 2)) * clear(p.x + 2, p.y);
    const y = p.y - cam.scale * 0.3 - (f.wide ? 10 : 7);
    c.textAlign = "left";
    write(f.wide ? name : name.slice(0, 3), p.x - cam.scale * 0.24, y, a);
    c.textAlign = "right";
    if (inQuarter) write(String(weeksIn(m) * 96), place(monthX(m) + 15, 0).x + cam.scale * 0.24, y, a * clamp(toQuarter * 4 - 3));
  });
  c.textAlign = "right";
  const daily = clamp(toWeek * 5 - 4);
  days.forEach((name, d) => {
    const p = place(left, top + d);
    write(name, p.x - cam.scale * 0.3 - 14, p.y + 4, daily);
  });
  c.textAlign = "left";
  const next = place(left + 5, top + 7.6);
  write("Next week", next.x, next.y + 4, moved);
  c.globalAlpha = 1;
}
