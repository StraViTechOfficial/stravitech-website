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
  // the picker ticks each line; one is short, is found at the check and put right before packing
  scene((tl, q) => {
    const ticks = q("tick");
    const rows = q("row");
    const short = rows.findIndex((r) => r.querySelector('[data-a="first"]'));
    tl.set(ticks, { scale: 0 }, 0)
      .set(rows, { opacity: 0.55 }, 0)
      .set(q("first"), { opacity: 1 }, 0)
      .set(q("right"), { opacity: 0 }, 0)
      .set(q("checked"), { opacity: 0 }, 0);
    let t = 0.4;
    rows.forEach((row, i) => {
      tl.to(row, { opacity: 1, duration: 0.25 }, t);
      if (i === short) {
        // held: the count does not match
        t += 1.3;
        tl.to(q("first"), { opacity: 0, duration: 0.25 }, t).to(q("right"), { opacity: 1, duration: 0.3 }, t + 0.2);
        t += 0.4;
      }
      tl.to(ticks[i], { scale: 1, duration: 0.35, ease: "back.out(1.6)" }, t + 0.25);
      t += 0.55;
    });
    tl.to(q("checked"), { opacity: 1, duration: 0.35 }, t + 0.2);
  }),
  // two packers, one with six years and one on the first day, follow the same six steps
  scene((tl, q) => {
    const a = q("seg0");
    const b = q("seg1");
    tl.set([...a, ...b], { scaleX: 0 }, 0)
      .set(q("time"), { opacity: 0 }, 0)
      .set(q("packed"), { opacity: 0 }, 0);
    a.forEach((seg, k) => tl.to(seg, { scaleX: 1, duration: 0.3, ease: "power1.out" }, 0.4 + k * 0.42));
    b.forEach((seg, k) => tl.to(seg, { scaleX: 1, duration: 0.3, ease: "power1.out" }, 0.5 + k * 0.45));
    tl.to(q("time")[0], { opacity: 1, duration: 0.3 }, 0.4 + 6 * 0.42)
      .to(q("time")[1], { opacity: 1, duration: 0.3 }, 0.5 + 6 * 0.45)
      .to(q("packed"), { opacity: 1, duration: 0.35 }, 3.5);
  }),
  // each detail is confirmed; only then can the order pass to dispatch
  scene((tl, q) => {
    tl.set(q("ok"), { scale: 0 }, 0)
      .set(q("field"), { opacity: 0.5 }, 0)
      .set(q("button"), { opacity: 0.4 }, 0)
      .set(q("sent"), { opacity: 0 }, 0);
    q("field").forEach((field, i) => {
      const t = 0.4 + i * 0.55;
      tl.to(field, { opacity: 1, duration: 0.25 }, t).to(q("ok")[i], { scale: 1, duration: 0.35, ease: "back.out(1.6)" }, t + 0.15);
    });
    tl.to(q("button"), { opacity: 1, duration: 0.25 }, 2.7)
      .to(q("button"), { scale: 0.96, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" }, 3.2)
      .to(q("button"), { opacity: 0, duration: 0.2 }, 3.5)
      .to(q("sent"), { opacity: 1, duration: 0.3 }, 3.6);
  }),
  // six weeks of the measure, one bar a week, falling under the next-day line
  scene((tl, q) => {
    tl.set(q("bar"), { scaleY: 0 }, 0)
      .set(q("bar").map((b) => b.previousElementSibling), { opacity: 0 }, 0)
      .set(q("measure"), { opacity: 0, y: 8 }, 0);
    q("bar").forEach((bar, i) => {
      const t = 0.4 + i * 0.45;
      tl.to(bar, { scaleY: 1, duration: 0.45, ease: "power2.out" }, t).to(bar.previousElementSibling, { opacity: 1, duration: 0.25 }, t + 0.3);
    });
    tl.to(q("measure"), { opacity: 1, y: 0, duration: 0.4, stagger: 0.3, ease: "power3.out" }, 3.4);
  }),
];
