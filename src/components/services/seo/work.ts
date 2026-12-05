import { gsap } from "@/lib/motion";

type TL = gsap.core.Timeline;
type Q = (name: string) => HTMLElement[];

/** Each scene takes a card from its first picture to the finished one in the markup. Every finished element is hidden at time 0. */
const scene = (play: (tl: TL, q: Q) => void) => (card: HTMLElement) => {
  const tl = gsap.timeline({ paused: true, defaults: { duration: 0.5, ease: "power3.inOut" } });
  play(tl, (name) => [...card.querySelectorAll<HTMLElement>(`[data-a="${name}"]`)]);
  return tl.progress(1).progress(0);
};

/** values arrive in order: each dash gives way to its value */
const arrive = (tl: TL, q: Q, at: number, each: number) => {
  const blanks = q("blank");
  const values = q("value");
  tl.set(blanks, { opacity: 1 }, 0).set(values, { opacity: 0, y: 6 }, 0);
  values.forEach((v, i) => tl.to(blanks[i], { opacity: 0, duration: 0.2 }, at + i * each).to(v, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, at + i * each + 0.05));
  return at + values.length * each;
};

export const scenes = [
  // row by row, each search gets what its buyer wants and the page that answers it; new pages are the change
  scene((tl, q) => {
    arrive(tl, q, 0.5, 0.32);
  }),
  // pharma is picked from the services list and becomes a page, its headings written one by one
  scene((tl, q) => {
    tl.set(q("pick"), { "--on": 0 }, 0)
      .set(q("arrow"), { opacity: 0, x: -6 }, 0)
      .set(q("page"), { opacity: 0, x: -12 }, 0)
      .set(q("heading"), { opacity: 0 }, 0)
      .to(q("pick"), { "--on": 1, duration: 0.4 }, 0.6)
      .to(q("arrow"), { opacity: 1, x: 0, duration: 0.35 }, 1.0)
      .to(q("page"), { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, 1.3)
      .to(q("heading"), { opacity: 1, duration: 0.35, stagger: 0.4 }, 1.9);
  }),
  // the page's facts are set out, a buyer asks, and the answer quotes the page
  scene((tl, q) => {
    tl.set(q("facts"), { opacity: 0, y: 6 }, 0)
      .set(q("ask"), { opacity: 0 }, 0)
      .set(q("answer"), { opacity: 0, y: 8 }, 0)
      .set(q("source"), { opacity: 0, scale: 0.9 }, 0)
      .to(q("facts"), { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, 0.4)
      .to(q("ask"), { opacity: 1, duration: 0.35 }, 1.6)
      .to(q("answer"), { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 2.4)
      .to(q("source"), { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.8)" }, 3.2);
  }),
  // visits and enquiries arrive for each search, then the next action
  scene((tl, q) => {
    const end = arrive(tl, q, 0.5, 0.22);
    tl.set(q("next"), { opacity: 0, y: 6 }, 0).to(q("next"), { opacity: 1, y: 0, duration: 0.4 }, end + 0.4);
  }),
];
