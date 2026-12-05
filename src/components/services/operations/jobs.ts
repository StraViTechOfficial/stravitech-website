/**
 * One quarter of a fire safety contractor's jobs, FS-2192 to FS-2239, on 72 working days (Mon 7 Sep to Sat 28 Nov 2026, Monday to Saturday).
 * Each job runs four stages of work: drawings, material, installation, testing. Between stages it may wait.
 * `p` is the promised handover day, `e` the day the job is handed over; a job is late when its waiting runs past its allowance.
 * Three versions of the waiting: today, unseen (`before`); on one board, seen the day it starts (`board`); after an early alert (`after`).
 * FS-2207 is the job the cards and the board follow.
 */
export const N = 48;
export const D = 72;
export const FIRST = 2192;
export const MARKED = 2207 - FIRST;
/** the job whose date is moved with the customer instead of kept */
export const MOVED = 39;
/** the day the board in the third section shows: Sat 17 Oct */
export const TODAY = 35;

const rand = (n: number) => {
  const v = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return v - Math.floor(v);
};
const sum = (a: readonly number[]) => a.reduce((x, y) => x + y, 0);

export type Job = {
  no: string;
  /** first working day */
  s: number;
  /** days of work in each stage */
  work: number[];
  /** days of waiting after each of the first three stages */
  before: number[];
  board: number[];
  after: number[];
  /** promised handover day, and the day it is promised after the alert */
  p: number;
  p2: number;
  /** the day the alert is raised, or -1 */
  alert: number;
};

const make = (j: number): Job => {
  const r = (k: number) => rand(j * 17 + k);
  let work = [2 + Math.floor(r(1) * 3), 2 + Math.floor(r(2) * 3), 4 + Math.floor(r(3) * 7), 2 + Math.floor(r(4) * 3)];
  let allow = 4 + Math.floor(r(5) * 4);
  let before = [Math.floor(r(6) ** 3 * 4), Math.floor(r(7) ** 3 * 5), Math.floor(r(8) ** 3 * 4)];
  if (r(9) < 0.32) before[1 + Math.floor(r(12) * 2)] += 5 + Math.floor(r(10) * 8);
  const s = Math.round((j * (D - 31)) / N + r(11) * 3);
  let board = before.map((v) => Math.floor(v / 2));
  // FS-2207: the pipes for floors 4 to 6 come late; on the board it would still run two days over
  if (j === MARKED) {
    work = [2, 3, 10, 3];
    allow = 4;
    before = [0, 11, 0];
    board = [0, 6, 0];
  }
  const W = sum(work);
  const p = s + W + allow - 1;
  const over = sum(board) - allow;
  let after = board;
  let alert = -1;
  let p2 = p;
  if (over > 0) {
    // the alert comes the day after the long wait begins
    const k = board.indexOf(Math.max(...board));
    alert = s + sum(work.slice(0, k + 1)) + sum(board.slice(0, k)) + 1;
    if (j === MOVED) p2 = s + W + sum(board) - 1;
    else after = board.map((v, i) => (i === k ? v - over - (j === MARKED ? 0 : j % 2) : v));
  }
  return { no: `FS-${FIRST + j}`, s, work, before, board, after, p, p2, alert };
};

export const jobs = Array.from({ length: N }, (_, j) => make(j));

/** the last working day of a job, for one version of its waiting */
export const end = (job: Job, waits: number[]) => job.s + sum(job.work) + sum(waits) - 1;
const late = (waits: (j: Job) => number[], promise: (j: Job) => number = (j) => j.p) => jobs.filter((j) => end(j, waits(j)) > promise(j)).length;

export const figures = {
  waitBefore: sum(jobs.map((j) => sum(j.before))),
  waitBoard: sum(jobs.map((j) => sum(j.board))),
  waitAfter: sum(jobs.map((j) => sum(j.after))),
  lateBefore: late((j) => j.before),
  lateBoard: late((j) => j.board),
  lateAfter: late((j) => j.after, (j) => j.p2),
  alerts: jobs.filter((j) => j.alert >= 0).length,
};

/** rows in promise order, as the board sorts them */
export const byPromise = jobs.map((_, i) => i).sort((a, b) => jobs[a].p - jobs[b].p || a - b);
export const rankOnBoard = (() => {
  const r: number[] = [];
  byPromise.forEach((j, k) => (r[j] = k));
  return r;
})();

const WEEKDAY = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** the date of a working day, counted from Mon 7 Sep 2026 */
export const dateOf = (day: number) => {
  const d = new Date(Date.UTC(2026, 8, 7 + Math.floor(day / 6) * 7 + (day % 6)));
  return { day: d.getUTCDate(), month: d.getUTCMonth(), label: `${WEEKDAY[day % 6]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}` };
};
/** the first working day of each month in the quarter */
export const monthStarts = Array.from({ length: D }, (_, i) => i).filter((i) => i === 0 || dateOf(i).month !== dateOf(i - 1).month).map((i) => [i, MONTHS[dateOf(i).month]] as const);

/** what a job is doing on a day, after the alerts: 0 to 3 a stage of work, 4 to 6 waiting after a stage, 7 handed over, -1 not begun */
export function stageOn(job: Job, day: number) {
  if (day < job.s) return -1;
  let t = job.s;
  for (let k = 0; k < 4; k++) {
    t += job.work[k];
    if (day < t) return k;
    if (k < 3) {
      t += job.after[k];
      if (day < t) return 4 + k;
    }
  }
  return 7;
}
