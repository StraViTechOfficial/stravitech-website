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
  // each canteen's revenue is taken up by food, staff and other costs; what is left is its margin, and one is thin
  scene((tl, q) => {
    const parts = [0, 1, 2, 3].map((i) => q(`part${i}`));
    parts.flat().forEach((el) => tl.set(el, { width: 0 }, 0));
    tl.set(q("pct"), { opacity: 0 }, 0).set(q("note"), { opacity: 0 }, 0);
    parts.forEach((col, i) => col.forEach((el, r) => tl.to(el, { width: el.style.width, duration: 0.55, ease: "power2.out" }, 0.4 + i * 0.6 + r * 0.06)));
    tl.to(q("pct"), { opacity: 1, duration: 0.3, stagger: 0.08 }, 2.8).to(q("note"), { opacity: 1, duration: 0.4 }, 3.5);
  }),
  // the month's food bill climbs to 90% of its budget, and the alert goes out
  scene((tl, q) => {
    const fill = q("fill")[0];
    tl.set(fill, { width: 0 }, 0)
      .set(q("alert"), { opacity: 0, y: 10 }, 0)
      .to(fill, { width: fill.style.width, duration: 2, ease: "power1.inOut" }, 0.4)
      .to(q("alert"), { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 2.6);
  }),
  // the total opens into what was bought, and dairy into its bills
  scene((tl, q) => {
    const rows = q("rows")[0].children;
    tl.set(rows, { opacity: 0.3 }, 0)
      .set(q("bills"), { opacity: 0 }, 0)
      .to(rows, { opacity: 1, duration: 0.35, stagger: 0.18, ease: "power3.out" }, 0.4)
      .to(q("bills"), { opacity: 1, duration: 0.4 }, 2.0);
  }),
  // at eight the message fills with three figures; the lowest point ahead is under the floor
  scene((tl, q) => {
    tl.set(q("figure"), { opacity: 0, y: 8 }, 0)
      .set(q("open"), { opacity: 0 }, 0)
      .to(q("figure"), { opacity: 1, y: 0, duration: 0.45, stagger: 0.7, ease: "power3.out" }, 0.5)
      .to(q("open"), { opacity: 1, duration: 0.3 }, 3.2);
  }),
];
