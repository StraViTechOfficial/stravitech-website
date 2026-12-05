/**
 * One month of an industrial testing laboratory's visits: the same 2,400 before and after.
 * Each visit has a rank; a visit leaves at the first band whose cut is above its rank, or sends an enquiry.
 * Rewriting the site only lowers the cuts, so a visit never leaves earlier than it did before.
 *
 * Today:         1,560 first screen · 520 services · 230 about · 81 contact · 9 enquiries
 * Pages rewritten: 980 · 640 · 560 · 198 · 22
 * Proof and form:  980 · 640 · 410 · 324 · 46 (17 metals, 12 polymers, 9 calibration, 8 construction)
 */
export const N = 2400;
export const BANDS = 4;
/** for each state, the rank below which a visit leaves at each band */
export const CUTS = [
  [1560, 2080, 2310, 2391],
  [980, 1620, 2180, 2378],
  [980, 1620, 2030, 2354],
] as const;

/** the band a visit leaves at in a state (0 to 2), or BANDS for an enquiry */
export const dest = (r: number, s: number) => {
  const b = CUTS[s].findIndex((cut) => r < cut);
  return b < 0 ? BANDS : b;
};
/** a visit's place among those that end where it ends */
export const slot = (r: number, s: number) => {
  const b = dest(r, s);
  return r - (b ? CUTS[s][b - 1] : 0);
};
export const count = (s: number, b: number) => (b === BANDS ? N : CUTS[s][b]) - (b ? CUTS[s][b - 1] : 0);
/** the most visits that ever rest at each band, so each pile has room */
export const most = Array.from({ length: BANDS }, (_, b) => Math.max(...CUTS.map((_, s) => count(s, b))));
/** visits that read past the first screen, and enquiries, in each state */
export const read = CUTS.map((c) => N - c[0]);
export const enquiries = CUTS.map((c) => N - c[BANDS - 1]);
