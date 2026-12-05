/**
 * One month of a road freight company's trips: 240 delivered in December, one invoice each, LR-5001 to LR-5240.
 * Each invoice's wait is the days from delivery to payment, in four states:
 * 0 today: billed together in the first week of January, paid on the customer's habit, 31 held up by a disputed rate or charge;
 * 1 billed the day the delivery receipt comes back; 2 rates and charges from the contract, so 26 disputes never start;
 * 3 reminders before each due date and receipts matched to their bills.
 * LR-5031 (delivered 4 Dec, ₹64,000, invoice INV-2611) is the marked one; it is paid on 2 Jan in the last state.
 */
export const N = 240;
export const FIRST = 5001;
export const MARKED = 5031 - FIRST;
const DISPUTED = 31;
const STILL_DISPUTED = 5;
/** the billing run: 5 January, day 36 counted from 1 December */
const RUN = 36;

const rand = (n: number) => {
  const v = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return v - Math.floor(v);
};

const ids = Array.from({ length: N }, (_, i) => i);
const shuffled = (seed: number) => ids.filter((i) => i !== MARKED).sort((a, b) => rand(a + seed) - rand(b + seed));
const disputedList = shuffled(11).slice(0, DISPUTED);
export const disputed = new Set(disputedList);
/** damage claims: disputes that do not come from the rate */
export const stillDisputed = new Set(disputedList.slice(0, STILL_DISPUTED));

/** delivery day in December, 1 to 31, in LR order */
const delivered = ids.map((i) => 1 + Math.floor((i / N) * 31));
/** days from invoice to payment, as the customer pays today */
const habit = ids.map((i) => (i === MARKED ? 44 : 24 + Math.round(rand(i * 3 + 1) ** 1.6 * 36)));
const quarrel = ids.map((i) => (disputed.has(i) ? 18 + Math.round(rand(i * 5 + 2) * 24) : 0));
const lagToday = ids.map((i) => RUN - delivered[i] + Math.round(rand(i * 7 + 3) * 3));
const lagNow = ids.map((i) => (i === MARKED ? 0 : Math.round(rand(i * 9 + 4) * 1.4)));
const reminded = ids.map((i) => (i === MARKED ? 29 : habit[i] <= 30 ? habit[i] : 27 + Math.round(rand(i * 13 + 5) * 13)));

/** days from delivery to payment, for each invoice in each state */
export const wait: number[][] = [
  ids.map((i) => lagToday[i] + habit[i] + quarrel[i]),
  ids.map((i) => lagNow[i] + habit[i] + quarrel[i]),
  ids.map((i) => lagNow[i] + habit[i] + (stillDisputed.has(i) ? quarrel[i] : 0)),
  ids.map((i) => lagNow[i] + reminded[i] + (stillDisputed.has(i) ? quarrel[i] : 0)),
];

/** invoice values in rupees, from ₹18,000 to ₹96,000 in hundreds */
export const value = ids.map((i) => (i === MARKED ? 64000 : 18000 + Math.round(rand(i * 17 + 6) ** 1.3 * 780) * 100));

export const BIN = 5;
export const BINS = 21;
/** the column an invoice stands in: five days each, the last holds 100 days and more */
export const bin = (days: number) => Math.min(BINS - 1, Math.floor(days / BIN));
export const average = (s: number) => wait[s].reduce((a, b) => a + b, 0) / N;
export const disputes = [DISPUTED, DISPUTED, STILL_DISPUTED, STILL_DISPUTED];
