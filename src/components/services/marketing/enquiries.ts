/**
 * Six months of an industrial water treatment company's enquiries, by the channel they came through.
 * April to June, before a plan: 62 (referrals 48, search 11, LinkedIn 3).
 * July to September, with a plan: 156 (referrals 51, search 34, LinkedIn 27, email 19, search ads 25); 41 asked for a quotation.
 * LinkedIn rises after the three articles (Thu 9 Jul, 6 Aug, 3 Sep), email after the newsletters (Tue 7 Jul, 4 Aug, 1 Sep),
 * search ads start on 15 Jul, and search grows through the quarter.
 */
/** day 0 is 1 April; day 91 is 1 July; 183 days in all */
export const DAYS = 183;
export const PLAN = 91;
export const MONTHS = [0, 30, 61, 91, 122, 153];
/** channels, top to bottom: referrals, search, LinkedIn, email, search ads */
export const LANES = 5;
export const BEFORE = [48, 11, 3, 0, 0];
export const AFTER = [51, 34, 27, 19, 25];
export const QUOTED = [19, 9, 6, 3, 4];
export const ARTICLES = [99, 127, 155];
export const NEWSLETTERS = [97, 125, 153];
const ADS_FROM = 105;

const rand = (n: number) => {
  const v = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return v - Math.floor(v);
};

export type Enquiry = { day: number; lane: number; after: boolean; quoted: boolean };

/** n days spread over [from, to), each in its own share of the span so the spread is even but not regular */
const spread = (n: number, from: number, to: number, seed: number, bend = 1) =>
  Array.from({ length: n }, (_, i) => from + (to - from) * ((i + rand(seed + i * 3)) / n) ** bend);
/** a burst after a send: most enquiries in the first two days */
const burst = (n: number, day: number, seed: number) => Array.from({ length: n }, (_, i) => day + 0.2 + 4 * rand(seed + i * 5) ** 2.2);

const days: number[][][] = [
  [spread(48, 0, PLAN, 1), spread(51, PLAN, DAYS, 2)],
  [spread(11, 0, PLAN, 3), spread(34, PLAN, DAYS, 4, 0.72)],
  [spread(3, 0, PLAN, 5), [...burst(6, ARTICLES[0], 6), ...burst(7, ARTICLES[1], 7), ...burst(6, ARTICLES[2], 8), ...spread(8, PLAN + 10, DAYS, 9)]],
  [[], [...burst(6, NEWSLETTERS[0], 10), ...burst(7, NEWSLETTERS[1], 11), ...burst(6, NEWSLETTERS[2], 12)]],
  [[], spread(25, ADS_FROM, DAYS, 13)],
];

export const enquiries: Enquiry[] = [];
days.forEach(([before, after], lane) => {
  before.forEach((day) => enquiries.push({ day, lane, after: false, quoted: false }));
  // the quoted ones are picked through the quarter, not bunched at one end
  const picks = new Set(
    after
      .map((_, i) => i)
      .sort((a, b) => rand(a * 7 + lane * 31) - rand(b * 7 + lane * 31))
      .slice(0, QUOTED[lane]),
  );
  after.forEach((day, i) => enquiries.push({ day, lane, after: true, quoted: picks.has(i) }));
});
enquiries.sort((a, b) => a.day - b.day);

/** September's enquiries by calendar week (Mon 31 Aug, 7, 14, 21 and 28 Sep), for the content calendar */
export const septemberWeeks = [0, 1, 2, 3, 4].map((w) => {
  const from = Math.max(153, 152 + w * 7);
  const to = Math.min(DAYS, 152 + (w + 1) * 7);
  return enquiries.filter((e) => e.day >= from && e.day < to).length;
});
