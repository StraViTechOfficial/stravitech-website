/**
 * One month of searches near a tile and bathware showroom, on a grid of hexagons around it.
 * 331 hexagons in 10 rings, each about 0.8 km across: 9,840 searches for what the showroom sells.
 * Today the profile showed in 1,920 of them; once its details are complete it shows in 4,310.
 * The month's 412 actions: 168 calls, 131 direction requests and 113 website visits (186 before).
 */
export const RINGS = 10;
export const TOTAL = 9840;
export const BEFORE = 1920;
export const AFTER = 4310;
export const ACTIONS = [168, 131, 113];
export const ACTIONS_BEFORE = 186;
/** distance rings drawn on the grid, in hexagon steps (0.8 km each) */
export const KM_PER_STEP = 0.8;

const rand = (n: number) => {
  const v = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return v - Math.floor(v);
};

/** axial coordinates, the showroom at 0, 0; x and y in steps between centres (pointy-top hexagons) */
export const hexes: { q: number; r: number; x: number; y: number; ring: number }[] = [];
for (let q = -RINGS; q <= RINGS; q++)
  for (let r = Math.max(-RINGS, -q - RINGS); r <= Math.min(RINGS, -q + RINGS); r++)
    hexes.push({ q, r, x: q + r / 2, y: (r * Math.sqrt(3)) / 2, ring: Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)) });
export const N = hexes.length;

/** where people live and work around the showroom: dense patches, in steps from it */
const PATCHES = [
  [-3.2, -2.4, 2.6, 1],
  [4.1, 1.2, 2.2, 0.85],
  [-1.5, 4.6, 2.4, 0.7],
  [6.4, -4.8, 1.8, 0.6],
  [-6.8, 1.6, 2, 0.55],
  [1.2, -6.4, 1.6, 0.45],
];
const weight = hexes.map(({ x, y }, i) => {
  let w = 0.07 + 0.2 * rand(i * 3 + 1);
  for (const [px, py, size, k] of PATCHES) w += k * Math.exp(-((x - px) ** 2 + (y - py) ** 2) / (2 * size * size));
  // a few empty patches: open land, a lake
  return rand(i * 7 + 5) < 0.06 ? 0 : w;
});

/** searches per hexagon, adding to TOTAL by largest remainder */
const sum = weight.reduce((a, b) => a + b, 0);
const exact = weight.map((w) => (w / sum) * TOTAL);
export const searches = exact.map(Math.floor);
{
  let left = TOTAL - searches.reduce((a, b) => a + b, 0);
  const order = exact.map((v, i) => [v - Math.floor(v), i]).sort((a, b) => b[0] - a[0]);
  for (let k = 0; left > 0; k++, left--) searches[order[k][1]]++;
}

/** the order in which the profile reaches the hexagons: mostly by distance, with some patches matched sooner */
const reach = hexes.map((h, i) => [Math.hypot(h.x, h.y) + rand(i * 11 + 2) * 2.6, i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i);

/**
 * Takes hexagons in reach order from `from` until their searches reach `target - base`;
 * the last one taken is trimmed or topped up to hit it exactly, the difference moved to the busiest hexagon not reached.
 */
const cut = (from: number, base: number, target: number) => {
  let at = from;
  let total = base;
  while (total + searches[reach[at]] <= target) total += searches[reach[at++]];
  const last = reach[at++];
  const need = target - total;
  const spare = reach.slice(at + 40).sort((a, b) => searches[b] - searches[a])[0];
  searches[spare] += searches[last] - need;
  searches[last] = need;
  return at;
};
const endBefore = cut(0, 0, BEFORE);
const endAfter = cut(endBefore, BEFORE, AFTER);

/** 0 not shown, 1 shown today, 2 shown once the profile is complete */
export const shown = new Array<0 | 1 | 2>(N).fill(0);
reach.slice(0, endBefore).forEach((i) => (shown[i] = 1));
reach.slice(endBefore, endAfter).forEach((i) => (shown[i] = 2));
export const MAX = Math.max(...searches);

/** each action's hexagon, drawn from the reached ones in proportion to their searches; the kind follows ACTIONS */
export const actions = (() => {
  const pool = hexes.map((_, i) => i).filter((i) => shown[i]);
  const total = pool.reduce((a, i) => a + searches[i], 0);
  const n = ACTIONS.reduce((a, b) => a + b, 0);
  const out: { hex: number; kind: number; k: number }[] = [];
  const kindOf = (j: number) => (j < ACTIONS[0] ? 0 : j < ACTIONS[0] + ACTIONS[1] ? 1 : 2);
  const order = Array.from({ length: n }, (_, j) => j).sort((a, b) => rand(a * 5 + 9) - rand(b * 5 + 9));
  const seen = [0, 0, 0];
  order.forEach((j, slot) => {
    let pick = ((slot + 0.5) / n) * total;
    let hex = pool[0];
    for (const i of pool) {
      pick -= searches[i];
      if (pick <= 0) {
        hex = i;
        break;
      }
    }
    const kind = kindOf(j);
    out.push({ hex, kind, k: seen[kind]++ });
  });
  return out;
})();
