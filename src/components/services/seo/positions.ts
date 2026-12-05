/**
 * A cold-chain logistics company's position for 24 searches, week by week for 26 weeks. 0 means not in the top 30.
 * Week 4 (today):  2 on page 1 (both with the company's name), 2 on page 2, 5 on page 3, 15 not in the top 30.
 * Week 26:        11 on page 1, 8 on page 2, 3 on page 3, 2 not in the top 30 (two guides).
 * 14 existing pages are improved in weeks 5 to 8; 8 new pages and guides go live in weeks 13 to 18.
 */
export const WEEKS = 26;
export const TODAY = 4;

/** 0 the company's name, 1 an improved page, 2 a new page or guide */
export type Kind = 0 | 1 | 2;
/** search, kind, position today (0 none), position in week 26 (0 none) */
const SEARCHES: [string, Kind, number, number][] = [
  ["your company’s name", 0, 1, 1],
  ["your company’s name cold storage", 0, 2, 2],
  ["cold chain logistics company", 1, 16, 3],
  ["reefer truck on hire", 1, 19, 6],
  ["temperature controlled transport", 1, 22, 5],
  ["cold storage warehouse", 1, 24, 9],
  ["frozen food logistics", 1, 25, 7],
  ["dairy cold chain", 1, 28, 12],
  ["refrigerated container transport", 1, 29, 10],
  ["ice cream distribution logistics", 1, 0, 8],
  ["seafood cold chain", 1, 0, 13],
  ["multi temperature warehouse", 1, 0, 15],
  ["cold room on rent", 1, 0, 17],
  ["reefer van for city delivery", 1, 0, 19],
  ["fruit and vegetable cold storage", 1, 0, 23],
  ["cold chain consulting", 1, 0, 27],
  ["pharma cold chain transport", 2, 0, 4],
  ["GDP compliant pharma logistics", 2, 0, 9],
  ["2 to 8 °C transport for medicines", 2, 0, 11],
  ["clinical trial cold chain", 2, 0, 14],
  ["cold chain temperature monitoring", 2, 0, 18],
  ["blast freezing service", 2, 0, 26],
  ["how to choose a cold chain partner", 2, 0, 0],
  ["cold chain audit checklist", 2, 0, 0],
];
export const MARKED = SEARCHES.findIndex(([name]) => name === "pharma cold chain transport");
export const kinds = SEARCHES.map(([, kind]) => kind);

const rand = (n: number) => {
  const v = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return v - Math.floor(v);
};
/** a search with no position sits just below the chart while it climbs */
const BELOW = 42;

/** positions for weeks 1 to 26, index 0 to 25 */
export const positions: number[][] = SEARCHES.map(([, kind, start, end], i) => {
  // each page's place among the pages of its kind sets the week it goes live
  const k = kinds.slice(0, i).filter((x) => x === kind).length;
  const live = kind === 1 ? 5 + (k % 4) : kind === 2 ? 13 + (k % 6) : 0;
  const delay = kind === 2 ? 2 : 1;
  const ramp = Math.min(kind === 2 ? 5 + Math.floor(rand(i * 3) * 3) : 6 + Math.floor(rand(i * 3) * 4), WEEKS - 1 - live - delay);
  const from = start || BELOW;
  const to = end || BELOW + 6;
  return Array.from({ length: WEEKS }, (_, w) => {
    const week = w + 1;
    if (week === TODAY) return start;
    if (week === WEEKS) return end;
    if (kind === 0) return start;
    const t = Math.min(1, Math.max(0, (week - live - delay) / ramp));
    const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
    // climbing in steps that get smaller near the top, as positions do
    let p = from * (to / from) ** eased;
    const wobble = rand(i * 31 + w * 7);
    if (start && week < live + delay) p += wobble < 0.2 ? 1 : wobble > 0.85 ? -1 : 0;
    else if (t > 0 && t < 1) p += wobble < 0.3 ? 1 : wobble > 0.75 ? -1 : 0;
    else if (t >= 1) p += wobble < 0.2 ? 1 : 0;
    const r = Math.max(1, Math.round(p));
    return r > 30 ? 0 : r;
  });
});

/** how many searches are on each page in a week (1 to 26): page 1, 2, 3, not in the top 30 */
export const byPage = (week: number) => {
  const n = [0, 0, 0, 0];
  positions.forEach((p) => {
    const at = p[week - 1];
    n[at === 0 ? 3 : Math.ceil(at / 10) - 1]++;
  });
  return n;
};
