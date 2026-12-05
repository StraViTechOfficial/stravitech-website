/**
 * One month of a corrugated box maker's orders, SO-0981 to SO-1166, in order-number order.
 * Today each of six departments keeps its own copy of every order: 1,116 entries, 61 of which disagree with the order.
 * 23 orders need more paper than is in stock; nine purchase orders cover them.
 * At the month's end 158 are invoiced (₹2.84 crore), 21 are in production and 7 wait for paper already on order.
 * SO-1093 is one of the 23 and is invoiced.
 */
export const N = 186;
export const FIRST = 981;
export const MARKED = 1093 - FIRST;
/** copies that disagree, by department: sales holds the order itself */
const DISAGREE = [0, 9, 14, 12, 11, 15];
/** orders covered by each of the nine purchase orders */
const PO_SIZES = [3, 3, 3, 3, 3, 2, 2, 2, 2];
const WAITING = 7;
const IN_PRODUCTION = 21;

const rand = (n: number) => {
  const v = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return v - Math.floor(v);
};
const shuffled = (seed: number) =>
  Array.from({ length: N }, (_, i) => i)
    .filter((i) => i !== MARKED)
    .sort((a, b) => rand(a + seed) - rand(b + seed));

/** for each department, the orders whose copy disagrees */
export const disagrees = DISAGREE.map((n, d) => new Set(shuffled(31 + d * 7).slice(0, n)));
export const entries = N * DISAGREE.length;
export const disagreeing = DISAGREE.reduce((a, b) => a + b, 0);

/** the orders that need more paper than is in stock */
export const short = [MARKED, ...shuffled(5).slice(0, PO_SIZES.reduce((a, b) => a + b, 0) - 1)].sort((a, b) => a - b);
export { PO_SIZES };
export const purchases = PO_SIZES.length;

/** 0 invoiced, 1 in production, 2 paper on order */
export type Status = 0 | 1 | 2;
const waiting = new Set(short.filter((i) => i !== MARKED).slice(-WAITING));
const making = new Set(
  Array.from({ length: N }, (_, i) => i)
    .filter((i) => !waiting.has(i))
    .slice(-IN_PRODUCTION),
);
export const status: Status[] = Array.from({ length: N }, (_, i) => (waiting.has(i) ? 2 : making.has(i) ? 1 : 0));
export const counts = [0, 1, 2].map((s) => status.filter((x) => x === s).length);
