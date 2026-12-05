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
  // the signed receipt comes back and is stamped; the bill waiting for it goes out with it attached
  scene((tl, q) => {
    tl.set(q("slip"), { opacity: 0, y: 18 }, 0)
      .set(q("stamp"), { opacity: 0, scale: 1.5 }, 0)
      .set(q("waiting"), { opacity: 1 }, 0)
      .set(q("sent"), { opacity: 0 }, 0)
      .set(q("attach"), { opacity: 0 }, 0)
      .set(q("wash"), { opacity: 0 }, 0)
      .to(q("slip"), { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 0.3)
      .to(q("stamp"), { opacity: 1, scale: 1, duration: 0.25, ease: "power4.in" }, 1.2)
      .to(q("waiting"), { opacity: 0, duration: 0.25 }, 2.0)
      .to(q("sent"), { opacity: 1, duration: 0.3 }, 2.1)
      .set(q("wash"), { opacity: 1 }, 2.1)
      .to(q("wash"), { opacity: 0, duration: 1.1, ease: "power1.out" }, 2.6)
      .to(q("attach"), { opacity: 1, duration: 0.4 }, 2.3);
  }),
  // the truck and the distance find their price on the rate card; the contract's charges follow, and the total
  scene((tl, q) => {
    const lines = q("line");
    tl.set([...q("colKey"), ...q("rowKey")], { opacity: 0.4 }, 0)
      .set(q("plain"), { opacity: 1 }, 0)
      .set(q("pick"), { opacity: 0 }, 0)
      .set(lines, { opacity: 0, y: 6 }, 0)
      .set(q("total"), { opacity: 0 }, 0)
      .to(q("colKey"), { opacity: 1, duration: 0.3 }, 0.5)
      .to(q("rowKey"), { opacity: 1, duration: 0.3 }, 0.9)
      .to(q("plain"), { opacity: 0, duration: 0.2 }, 1.3)
      .to(q("pick"), { opacity: 1, duration: 0.3 }, 1.3)
      .to(lines, { opacity: 1, y: 0, duration: 0.4, stagger: 0.45, ease: "power3.out" }, 1.8)
      .to(q("total"), { opacity: 1, duration: 0.4 }, 3.3);
  }),
  // the days pass; three days before the due date the reminder goes, and the payment arrives a day early
  scene((tl, q) => {
    const cells = q("cell");
    tl.set(cells, { opacity: 0.3 }, 0)
      .set(q("message"), { opacity: 0, y: 10 }, 0)
      .set(q("unpaid"), { opacity: 1 }, 0)
      .set(q("paid"), { opacity: 0 }, 0);
    [0.3, 0.8, 1.4, 2.5, 3.0, 3.6].forEach((t, i) => tl.to(cells[i], { opacity: 1, duration: 0.3 }, t));
    tl.to(q("message"), { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 1.6)
      .to(q("unpaid"), { opacity: 0, duration: 0.2 }, 3.0)
      .to(q("paid"), { opacity: 1, duration: 0.3 }, 3.05);
  }),
  // one receipt comes in and settles the bills in order of their due dates, the last in part
  scene((tl, q) => {
    const was = q("was");
    const now = q("now");
    tl.set(q("bank"), { opacity: 0, y: -10 }, 0)
      .set(was, { opacity: 1 }, 0)
      .set(now, { opacity: 0 }, 0)
      .to(q("bank"), { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 0.3);
    now.forEach((n, i) => {
      const t = 1.1 + i * 0.5;
      tl.to(was[i], { opacity: 0, duration: 0.2 }, t).to(n, { opacity: 1, duration: 0.3 }, t + 0.1);
    });
  }),
];
