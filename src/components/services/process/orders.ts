/**
 * One month of a distributor's orders, from the order to dispatch, in hours.
 * Each order is five pieces of work (check, pick, pack, invoice, dispatch) with a wait at each of the four handovers.
 * Four states: today, handovers complete, checks at the step, the agreed standard.
 */
export const N = 286;
/** the standard time of each piece of work, in hours */
const STANDARD = [0.8, 2.2, 1.6, 0.9, 1.5];
/** minutes added to picking by the check */
export const CHECK = 0.2;

const rand = (n: number) => {
  const v = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return v - Math.floor(v);
};

export type Order = {
  work: number[];
  standard: number[];
  waits: number[];
  complete: number[];
  /** sent back after dispatch: the wait, then the work done again; 0 when not */
  back: [number, number];
  /** waits for stock before picking, in every state */
  stock: boolean;
};

const order = Array.from({ length: N }, (_, i) => i).sort((a, b) => rand(a + 17) - rand(b + 17));
const sentBack = new Set(order.slice(0, 41));
const forStock = new Set(order.slice(41, 46));

export const orders: Order[] = Array.from({ length: N }, (_, i) => {
  // how this order's handler works: some quicker, some slower
  const pace = 0.7 + rand(i + 1) * 1.0;
  const stock = forStock.has(i);
  const waits = [0, 1, 2, 3].map((j) => 0.6 + rand(i * 4 + j + 500) ** 1.8 * 9);
  const complete = [0, 1, 2, 3].map((j) => 0.2 + rand(i * 4 + j + 900) * 0.45);
  if (stock) waits[0] = complete[0] = 27 + rand(i + 61) * 6;
  return {
    work: STANDARD.map((m, k) => m * pace * (0.75 + 0.5 * rand(i * 5 + k + 100))),
    standard: STANDARD.map((m, k) => m * (0.92 + 0.16 * rand(i * 5 + k + 300))),
    waits,
    complete,
    back: sentBack.has(i) ? [2.5 + rand(i + 71) * 4, 1.5 + rand(i + 81) * 2] : [0, 0],
    stock,
  };
});

export const isSentBack = (o: Order) => o.back[0] > 0;

/** An order's pieces at progress p2 (handovers), p3 (checks), p4 (standard), each 0 to 1 */
export function pieces(o: Order, p2: number, p3: number, p4: number) {
  const mix = (a: number, b: number, t: number) => a + (b - a) * t;
  const work = o.work.map((w, k) => mix(w, o.standard[k], p4) + (k === 1 ? CHECK * p3 : 0));
  const waits = o.waits.map((w, j) => mix(w, o.complete[j], p2));
  const back: [number, number] = [o.back[0] * (1 - p3), o.back[1] * (1 - p3)];
  const total = work.reduce((a, b) => a + b, 0) + waits.reduce((a, b) => a + b, 0) + back[0] + back[1];
  return { work, waits, back, total };
}

/** average hours and orders dispatched within 24 hours */
export function measure(p2: number, p3: number, p4: number) {
  let sum = 0;
  let inDay = 0;
  orders.forEach((o) => {
    const { total } = pieces(o, p2, p3, p4);
    sum += total;
    if (total <= 24) inDay++;
  });
  return { average: sum / N, inDay };
}

export const longest = Math.max(...orders.map((o) => pieces(o, 0, 0, 0).total));
