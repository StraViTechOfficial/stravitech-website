import { gsap } from "@/lib/motion";

type TL = gsap.core.Timeline;
type Q = (name: string) => HTMLElement[];

/** Each scene takes a card from its first picture to the finished one in the markup. */
const scene = (play: (tl: TL, q: Q) => void) => (card: HTMLElement) => {
  const tl = gsap.timeline({ paused: true, defaults: { duration: 0.5, ease: "power3.inOut" } });
  play(tl, (name) => [...card.querySelectorAll<HTMLElement>(`[data-a="${name}"]`)]);
  return tl.progress(1).progress(0);
};

export const scenes = [
  // the request passes from one approver to the next; each step shows who has it, then their decision
  scene((tl, q) => {
    const ticks = q("tick");
    const fills = q("fill");
    const since = q("since");
    const state = q("state");
    tl.set(ticks.slice(1), { scale: 0 }, 0)
      .set(fills, { scaleX: 0 }, 0)
      .set(since.slice(1), { opacity: 0 }, 0)
      .set(state.slice(1), { opacity: 0 }, 0)
      .set(state[0], { opacity: 1 }, 0)
      .set(since[0], { opacity: 0 }, 0);
    fills.forEach((fill, i) => {
      const t = 0.3 + i * 1.05;
      tl.to(fill, { scaleX: 1, duration: 0.45, ease: "power2.inOut" }, t)
        .to(since[i + 1], { opacity: 1, duration: 0.25 }, t + 0.35)
        .to(ticks[i + 1], { scale: 1, duration: 0.35, ease: "back.out(1.6)" }, t + 0.8)
        .to(since[i + 1], { opacity: 0, duration: 0.2 }, t + 0.8)
        .to(state[i + 1], { opacity: 1, duration: 0.25 }, t + 0.9);
    });
  }),
  // the facts arrive with the request, then the approver presses Approve
  scene((tl, q) => {
    tl.set(q("fact"), { opacity: 0, y: 10 }, 0)
      .set(q("choose"), { opacity: 1 }, 0)
      .set(q("done"), { opacity: 0 }, 0)
      .to(q("fact"), { opacity: 1, y: 0, duration: 0.4, stagger: 0.45, ease: "power3.out" }, 0.3)
      .to(q("approve"), { scale: 0.95, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" }, 2.1)
      .to(q("choose"), { opacity: 0, duration: 0.2 }, 2.45)
      .to(q("done"), { opacity: 1, duration: 0.3 }, 2.6);
  }),
  // the request waits with someone on leave, is raised again and goes to the stand-in
  scene((tl, q) => {
    const [slip] = q("slip");
    const [standIn] = q("standin");
    const up = -(standIn.offsetTop - (standIn.parentElement!.firstElementChild as HTMLElement).offsetTop);
    tl.set(slip, { y: up }, 0)
      .set(q("wait"), { opacity: 0 }, 0)
      .set(standIn, { opacity: 0.35 }, 0)
      .to(q("wait"), { opacity: 1, duration: 0.3 }, 0.8)
      .to(standIn, { opacity: 1, duration: 0.3 }, 1.7)
      .to(slip, { y: 0, duration: 0.7 }, 2.1);
  }),
  // a search finds three past requests; the first shows who decided and why
  scene((tl, q) => {
    const [typed] = q("typed");
    const letters = typed.textContent?.length ?? 1;
    const typing = letters * 0.07;
    tl.set(q("entry"), { opacity: 0, y: 8 }, 0)
      .set(q("reason"), { opacity: 0, height: 0 }, 0)
      .fromTo(typed, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: typing, ease: `steps(${letters})` }, 0.4)
      .fromTo(q("caret"), { x: -typed.offsetWidth }, { x: 0, duration: typing, ease: `steps(${letters})` }, 0.4)
      .to(q("entry"), { opacity: 1, y: 0, duration: 0.35, stagger: 0.12, ease: "power3.out" }, 0.6 + typing)
      .to(q("reason"), { opacity: 1, height: "auto", duration: 0.4 }, 1.9 + typing);
  }),
];
