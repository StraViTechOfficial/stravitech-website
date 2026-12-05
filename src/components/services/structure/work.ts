import { gsap } from "@/lib/motion";

type TL = gsap.core.Timeline;
type Q = (name: string) => HTMLElement[];

/** Each scene takes a card from its first picture to the finished one in the markup. */
const scene = (play: (tl: TL, q: Q, card: HTMLElement) => void) => (card: HTMLElement) => {
  const tl = gsap.timeline({ paused: true, defaults: { duration: 0.5, ease: "power3.inOut" } });
  play(tl, (name) => [...card.querySelectorAll<HTMLElement>(`[data-a="${name}"]`)], card);
  return tl.progress(1).progress(0);
};

export const scenes = [
  // a request comes in at the lowest level, is beyond its limit, rises one level and is approved there
  scene((tl, q) => {
    const [request] = q("request");
    const [decider] = q("decider");
    const levels = [...request.parentElement!.children].slice(0, -1) as HTMLElement[];
    const rowAt = (el: HTMLElement) => el.offsetTop - decider.offsetTop;
    tl.set(request, { y: rowAt(levels.at(-1)!), opacity: 0, x: -24 }, 0)
      .set(q("done"), { opacity: 0 }, 0)
      .set(q("detail"), { opacity: 1 }, 0)
      .set(decider, { "--on": 0 }, 0)
      .to(request, { opacity: 1, x: 0, duration: 0.45, ease: "power3.out" }, 0.3)
      .to(levels.at(-1)!, { "--no": 1, duration: 0.25, yoyo: true, repeat: 1 }, 1.1)
      .to(request, { y: 0, duration: 0.7 }, 1.7)
      .to(decider, { "--on": 1, duration: 0.35 }, 2.3)
      .to(q("detail"), { opacity: 0, duration: 0.2 }, 2.6)
      .to(q("done"), { opacity: 1, duration: 0.3 }, 2.8);
  }),
  // two departments both hold the task; one becomes consulted and the other is accountable
  scene((tl, q) => {
    const [clash] = q("clash");
    const [owner] = q("owner");
    const under = clash.nextElementSibling as HTMLElement;
    tl.set(clash, { opacity: 1 }, 0)
      .set(under, { opacity: 0 }, 0)
      .set([clash, owner], { "--clash": 1 }, 0)
      .set(owner, { "--on": 0 }, 0)
      .to(clash, { opacity: 0, duration: 0.3 }, 1.6)
      .to(under, { opacity: 1, duration: 0.3 }, 1.8)
      .to(owner, { "--clash": 0, "--on": 1, duration: 0.4 }, 1.9);
  }),
  // the page is written line by line, then the person arrives
  scene((tl, q) => {
    tl.set(q("value"), { opacity: 0 }, 0)
      .set(q("bar"), { opacity: 1, scaleX: 0 }, 0)
      .set(q("person"), { opacity: 0, scale: 0.5 }, 0);
    q("bar").forEach((bar, i) => {
      const t = 0.4 + i * 0.75;
      tl.to(bar, { scaleX: 1, duration: 0.4, ease: "power2.out" }, t)
        .to(bar, { opacity: 0, duration: 0.2 }, t + 0.45)
        .to(q("value")[i], { opacity: 1, duration: 0.3 }, t + 0.45);
    });
    tl.to(q("person"), { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(1.6)" }, 2.9);
  }),
  // each head gives their number in turn; one is behind and leaves with an action
  scene((tl, q) => {
    const rows = q("row");
    tl.set(q("result"), { opacity: 0 }, 0)
      .set(q("state"), { opacity: 0, scale: 0.4 }, 0)
      .set(q("action"), { opacity: 0, y: 6 }, 0)
      .set(rows, { "--on": 0 }, 0);
    rows.forEach((row, i) => {
      const t = 0.4 + i * 0.8;
      tl.to(row, { "--on": 1, duration: 0.25 }, t)
        .to(q("result")[i], { opacity: 1, duration: 0.3 }, t + 0.15)
        .to(q("state")[i], { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.6)" }, t + 0.4)
        .to(row, { "--on": 0, duration: 0.25 }, t + 0.75);
    });
    tl.to(q("action"), { opacity: 1, y: 0, duration: 0.4 }, 0.4 + rows.length * 0.8);
  }),
];
