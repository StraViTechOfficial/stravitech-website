import { gsap } from "@/lib/motion";

type TL = gsap.core.Timeline;
type Q = (name: string) => HTMLElement[];

/** Each scene takes a card from its first picture to the finished one in the markup. */
const scene = (play: (tl: TL, q: Q) => void) => (card: HTMLElement) => {
  const tl = gsap.timeline({ paused: true, defaults: { duration: 0.5, ease: "power3.inOut" } });
  play(tl, (name) => [...card.querySelectorAll<HTMLElement>(`[data-a="${name}"]`)]);
  return tl.progress(1).progress(0);
};

const press = (tl: TL, el: HTMLElement[], t: number) => tl.to(el, { scale: 0.97, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" }, t);

export const scenes = [
  // two special days are added, and the profile's line for Christmas Day changes with them
  scene((tl, q) => {
    const days = q("day");
    const washes = q("dayWash");
    tl.set(days, { opacity: 0, y: -6 }, 0)
      .set(washes, { opacity: 0 }, 0)
      .set(q("old"), { opacity: 1 }, 0)
      .set(q("new"), { opacity: 0 }, 0)
      .set(q("holiday"), { opacity: 0 }, 0);
    days.forEach((day, i) => {
      const t = 0.6 + i * 1.2;
      press(tl, q("add"), t);
      tl.to(day, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, t + 0.3)
        .set(washes[i], { opacity: 1 }, t + 0.3)
        .to(washes[i], { opacity: 0, duration: 1, ease: "power1.out" }, t + 0.9);
    });
    tl.to(q("old"), { opacity: 0, duration: 0.25 }, 3.1)
      .to(q("new"), { opacity: 1, duration: 0.3 }, 3.2)
      .to(q("holiday"), { opacity: 1, duration: 0.35 }, 3.4);
  }),
  // six services join the category, one at a time, and the count follows
  scene((tl, q) => {
    const chips = q("chip");
    const counts = q("count");
    tl.set(chips, { opacity: 0, scale: 0.85 }, 0).set(counts, { opacity: (i) => +(i === 0) }, 0);
    chips.forEach((chip, i) => {
      const t = 0.5 + i * 0.45;
      tl.to(chip, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.6)" }, t).set(counts[i], { opacity: 0 }, t + 0.1).set(counts[i + 1], { opacity: 1 }, t + 0.1);
    });
  }),
  // the reply is written, approved and sent
  scene((tl, q) => {
    const chars = q("ch");
    tl.set(chars, { opacity: 0 }, 0).set(q("was"), { opacity: 1 }, 0).set(q("sent"), { opacity: 0 }, 0);
    chars.forEach((ch, i) => tl.set(ch, { opacity: 1 }, 0.5 + i * 0.05));
    const end = 0.5 + chars.length * 0.05;
    press(tl, q("press"), end + 0.4);
    tl.to(q("was"), { opacity: 0, duration: 0.2 }, end + 0.65).to(q("sent"), { opacity: 1, duration: 0.3 }, end + 0.75);
  }),
  // Thursday's post goes up: it takes the first place in the updates and the older ones move along
  scene((tl, q) => {
    const newest = q("newest")[0];
    const shift = newest.offsetWidth + parseFloat(getComputedStyle(newest.parentElement!).columnGap || "0");
    tl.set(q("scheduled"), { opacity: 1 }, 0)
      .set(q("posted"), { opacity: 0 }, 0)
      .set(q("track"), { x: -shift }, 0)
      .set(newest, { opacity: 0 }, 0)
      .set(q("postWash"), { opacity: 0 }, 0)
      .to(q("scheduled"), { opacity: 0, duration: 0.25 }, 1.0)
      .to(q("posted"), { opacity: 1, duration: 0.3 }, 1.1)
      .to(q("track"), { x: 0, duration: 0.8 }, 1.6)
      .to(newest, { opacity: 1, duration: 0.5 }, 1.9)
      .set(q("postWash"), { opacity: 1 }, 2.0)
      .to(q("postWash"), { opacity: 0, duration: 1.1, ease: "power1.out" }, 2.6);
  }),
];
