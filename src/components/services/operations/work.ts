import { gsap } from "@/lib/motion";
import { jobs, MARKED } from "./jobs";

type TL = gsap.core.Timeline;
type Q = (name: string) => HTMLElement[];

/** Each scene takes a card from its first picture to the finished one in the markup. */
const scene = (play: (tl: TL, q: Q) => void) => (card: HTMLElement) => {
  const tl = gsap.timeline({ paused: true, defaults: { duration: 0.5, ease: "power3.inOut" } });
  play(tl, (name) => [...card.querySelectorAll<HTMLElement>(`[data-a="${name}"]`)]);
  return tl.progress(1).progress(0);
};

const job = jobs[MARKED];
/** the wait on the board, and after the alert */
const [LONG, SHORT] = [job.board[1], job.after[1]];

export const scenes = [
  // the pipes are late: the wait grows and pushes testing past the promise; the alert comes, floors 1 to 3 start from stock, and the date holds
  scene((tl, q) => {
    // the testing bar: neutral on plan, amber while it runs past the promise, cyan once the date is kept
    const testing = q("moves")[1];
    tl.set(testing, { backgroundColor: "var(--ink-2)" }, 0)
      .set(testing, { backgroundColor: "var(--wait)" }, 1.7)
      .set(testing, { backgroundColor: "var(--cyan)" }, 4.05);
    tl.set(q("wait"), { "--len": 0, opacity: 0 }, 0)
      .set(q("moves"), { "--shift": -SHORT }, 0)
      .set(q("over"), { opacity: 0 }, 0)
      .set(q("kept"), { opacity: 0 }, 0)
      .set(q("action"), { opacity: 0 }, 0)
      .to(q("wait"), { opacity: 1, duration: 0.2 }, 0.5)
      .to(q("wait"), { "--len": LONG, duration: 1.2, ease: "power2.inOut" }, 0.5)
      .to(q("moves"), { "--shift": LONG - SHORT, duration: 1.2, ease: "power2.inOut" }, 0.5)
      .to(q("over"), { opacity: 1, duration: 0.35 }, 1.9)
      .to(q("action"), { opacity: 1, duration: 0.35 }, 2.2)
      .to(q("action"), { scale: 0.97, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" }, 3.0)
      .to(q("wait"), { "--len": SHORT, duration: 0.8 }, 3.3)
      .to(q("moves"), { "--shift": 0, duration: 0.8 }, 3.3)
      .to(q("over"), { opacity: 0, duration: 0.25 }, 3.9)
      .to(q("kept"), { opacity: 1, duration: 0.35 }, 4.05);
  }),
  // revision C arrives on top of B; B is marked superseded, and the crew on floor 4 now opens C
  scene((tl, q) => {
    tl.set(q("new"), { x: 70, opacity: 0 }, 0)
      .set(q("old"), { x: 16, y: 16 }, 0)
      .set(q("wasCurrent"), { opacity: 1 }, 0)
      .set(q("superseded"), { opacity: 0 }, 0)
      .set(q("opensOld"), { opacity: 1 }, 0)
      .set(q("opensNew"), { opacity: 0 }, 0)
      .set(q("crewWash"), { opacity: 0 }, 0)
      .to(q("new"), { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, 0.6)
      .to(q("old"), { x: 0, y: 0, duration: 0.8 }, 0.6)
      .to(q("wasCurrent"), { opacity: 0, duration: 0.25 }, 1.5)
      .to(q("superseded"), { opacity: 1, scale: 1, duration: 0.3 }, 1.6)
      .to(q("opensOld"), { opacity: 0, duration: 0.25 }, 2.3)
      .to(q("opensNew"), { opacity: 1, duration: 0.3 }, 2.4)
      .set(q("crewWash"), { opacity: 1 }, 2.4)
      .to(q("crewWash"), { opacity: 0, duration: 1, ease: "power1.out" }, 3.0);
  }),
  // the pressure rises to 13.8 bar and holds; each check is ticked, and the floor is marked tested
  scene((tl, q) => {
    const ticks = q("tick");
    tl.set(q("needle"), { rotation: -135, svgOrigin: "80 80" }, 0)
      .set(q("held"), { strokeDashoffset: 0.69 }, 0)
      .set(ticks, { scale: 0 }, 0)
      .set(q("markWas"), { opacity: 1 }, 0)
      .set(q("marked"), { opacity: 0 }, 0)
      .to(q("needle"), { rotation: -135 + (13.8 / 20) * 270, svgOrigin: "80 80", duration: 1.2, ease: "power2.out" }, 0.4)
      .to(ticks[0], { scale: 1, duration: 0.35, ease: "back.out(1.8)" }, 1.6)
      .to(q("held"), { strokeDashoffset: 0, duration: 1.1, ease: "none" }, 1.9)
      .to(ticks[1], { scale: 1, duration: 0.35, ease: "back.out(1.8)" }, 3.0)
      .to(ticks[2], { scale: 1, duration: 0.35, ease: "back.out(1.8)" }, 3.5)
      .to(q("mark"), { scale: 0.97, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" }, 4.0)
      .to(q("markWas"), { opacity: 0, duration: 0.25 }, 4.25)
      .to(q("marked"), { opacity: 1, duration: 0.3 }, 4.35);
  }),
  // the phone rings; the job opens from the caller's number before it is answered
  scene((tl, q) => {
    tl.set(q("row"), { opacity: 0, y: 6 }, 0)
      .set(q("chip"), { opacity: 0 }, 0)
      .set(q("ringing"), { opacity: 1 }, 0)
      .set(q("talking"), { opacity: 0 }, 0)
      .set(q("answered"), { opacity: 0 }, 0)
      .to(q("ring"), { rotation: 14, duration: 0.08, yoyo: true, repeat: 7, ease: "power1.inOut" }, 0.3)
      .to(q("row"), { opacity: 1, y: 0, duration: 0.35, stagger: 0.18, ease: "power3.out" }, 0.8)
      .to(q("chip"), { opacity: 1, duration: 0.3 }, 1.6)
      .to(q("ring"), { rotation: 14, duration: 0.08, yoyo: true, repeat: 5, ease: "power1.inOut" }, 1.7)
      .to(q("ringing"), { opacity: 0, duration: 0.25 }, 2.5)
      .to(q("talking"), { opacity: 1, duration: 0.3 }, 2.6)
      .to(q("answered"), { opacity: 1, duration: 0.4 }, 3.6);
  }),
];
