/**
 * One working day of an air-conditioning service company: 24 technicians, four visits each, 96 visits.
 * Each kind of work is a sum of bumps through the day, in hours from midnight; each bump is [time, how many, spread in hours].
 * Totals: 92 customers calling to ask, 72 calls for the next visit (after each technician's first three visits),
 * 14 new enquiries, so 178 calls to the office; 96 reports, written up at night today and filed at each visit with the app.
 */
export const FROM = 8;
export const TO = 22;
export const CLOSE = 18;
/** visits end around these times; the visit in the next section (SR-3184) is the third */
const VISITS = [10.75, 13, 15.5, 17.75];

type Bump = readonly [number, number, number];
const kind = (bumps: Bump[]) => ({ bumps, total: bumps.reduce((n, [, k]) => n + k, 0) });

export const customers = kind([
  [10.4, 30, 0.85],
  [12.2, 22, 0.9],
  [15, 26, 0.85],
  [16.9, 14, 0.7],
]);
export const technicians = kind(VISITS.slice(0, 3).map((t) => [t + 0.1, 24, 0.42] as const));
export const enquiries = kind([9.5, 11, 12.5, 14, 15.5, 17].map((t) => [t, 14 / 6, 0.75] as const));
export const nightReports = kind([
  [19.1, 60, 0.6],
  [20.4, 36, 0.5],
]);
export const siteReports = kind(VISITS.map((t) => [t, 24, 0.4] as const));

export const CALLS = customers.total + technicians.total + enquiries.total;
export const REPORTS = siteReports.total;

/** how many an hour, at a time of day */
export const rate = ({ bumps }: { bumps: Bump[] }, t: number) => bumps.reduce((n, [at, k, s]) => n + (k / (s * Math.sqrt(2 * Math.PI))) * Math.exp(-(((t - at) / s) ** 2) / 2), 0);
