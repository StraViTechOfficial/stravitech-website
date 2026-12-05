/**
 * 90 days of a contract catering company's money, 1 October to 29 December, in ₹ lakh. It runs the canteens of 14 client offices.
 * Money in: each client's monthly payment on its usual day, and the canteen counters' daily takings.
 * Money out: food bought each working day, suppliers' bills each Monday, rent on the 5th, salaries on the 7th, GST on the 20th,
 * and a new kitchen line due on 15 December.
 * Today is 30 November. Before it the days are recorded; after it they are expected.
 * The fix: two late-paying clients are followed up now, so they pay on 8 December, and the kitchen line is paid in two halves.
 */
export const DAYS = 90;
export const TODAY = 60;
/** 1 October 2026 is a Thursday */
const FIRST_WEEKDAY = 4;
const START_CASH = 58.4;
export const FLOOR = 15;

const rand = (n: number) => {
  const v = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return v - Math.floor(v);
};
const round = (n: number) => Math.round(n * 10) / 10;
/** day index of a date: month 0 October, 1 November, 2 December */
export const day = (month: number, date: number) => [0, 31, 61][month] + date - 1;
const weekday = (d: number) => (FIRST_WEEKDAY + d) % 7;

/** each client: monthly payment in ₹ lakh and the usual day of the month it arrives */
const CLIENTS: [number, number][] = [
  [15.6, 9], [11.5, 24], [10.4, 3], [9.2, 12], [8.8, 27], [8.6, 24], [7.8, 26],
  [7.1, 11], [6.7, 28], [5.9, 5], [5.2, 4], [4.6, 13], [4.4, 24], [3.8, 21],
];
/** the two late payers followed up in the last step */
export const LATE = [5, 12];
export const FOLLOWED_UP = day(2, 8);
const KITCHEN = day(2, 15);
const KITCHEN_COST = 20;

export type Flow = { inn: number; out: number; moved: boolean; counter: number; food: number; supplies: number };

const flows = (fixed: boolean): Flow[] =>
  Array.from({ length: DAYS }, (_, d) => {
    const w = weekday(d);
    const date = d < 31 ? d + 1 : d < 61 ? d - 30 : d - 60;
    const month = d < 31 ? 0 : d < 61 ? 1 : 2;
    const counter = w === 0 ? 0 : round(0.35 + rand(d * 3 + 1) * 0.3);
    const food = w === 0 ? 0 : round(1.5 + rand(d * 5 + 2) * 0.8);
    const supplies = w === 1 ? round(3.0 + rand(d * 7 + 3) * 1.2) : 0;
    let inn = counter;
    let out = round(food + supplies);
    let moved = false;
    CLIENTS.forEach(([amount, on], k) => {
      const late = month === 2 && LATE.includes(k);
      const arrives = late && fixed ? d === FOLLOWED_UP : date === on;
      if (arrives) {
        inn = round(inn + amount);
        if (late && fixed) moved = true;
      }
    });
    if (date === 5) out = round(out + 5.2);
    if (date === 7) out = round(out + 44);
    if (date === 20) out = round(out + 6.8);
    if (d === KITCHEN) {
      out = round(out + (fixed ? KITCHEN_COST / 2 : KITCHEN_COST));
      if (fixed) moved = true;
    }
    return { inn, out, moved, counter, food, supplies };
  });

/** 0 as planned today, 1 after the follow-up and the split payment */
export const plans = [flows(false), flows(true)];
/** the cash at the end of each day */
export const cash = plans.map((p) => {
  let c = START_CASH;
  return p.map((f) => (c = round(c + f.inn - f.out)));
});
export const low = cash.map((c) => {
  const ahead = c.slice(TODAY + 1);
  const min = Math.min(...ahead);
  return { min, at: TODAY + 1 + ahead.indexOf(min) };
});
