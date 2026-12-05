/**
 * One month of a solar installation company's jobs, JOB-2377 to JOB-2440, in job-number order.
 * Each: the system size in kW and the special case it carries, if any.
 * Totals: 64 jobs, 1,284 kW, ₹5.78 crore at ₹45,000 a kW. The first 42 are commissioned (860 kW), JOB-2418 last among them.
 * Eleven are special cases: six need net meter approval, four a structural check, two part payments (JOB-2418 needs two).
 */
const KW = [28, 30, 16, 15, 25, 24, 40, 24, 16, 25, 24, 25, 24, 12, 15, 10, 18, 25, 36, 25, 18, 18, 18, 10, 12, 8, 22, 18, 10, 25, 20, 20, 10, 32, 16, 16, 10, 15, 20, 12, 25, 48, 18, 8, 24, 8, 15, 15, 30, 22, 18, 25, 20, 8, 22, 22, 16, 32, 18, 8, 15, 32, 40, 8];
const SPECIAL: Record<number, string> = { 2380: "board", 2386: "roof", 2392: "board", 2399: "payments", 2407: "roof", 2414: "board", 2418: "roof board", 2422: "board", 2428: "roof", 2434: "payments", 2438: "board" };

export const FIRST = 2377;
export const COMMISSIONED = 42;
export const TOOLS = 5;

export type Job = { id: number; kw: number; special: boolean };
export const jobs: Job[] = KW.map((kw, i) => ({ id: FIRST + i, kw, special: FIRST + i in SPECIAL }));
export const N = jobs.length;
export const totalKw = jobs.reduce((n, j) => n + j.kw, 0);
export const specials = jobs.filter((j) => j.special).length;
