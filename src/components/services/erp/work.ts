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
  // the order looks for two days of machine time; the paper is not in until Tuesday, so it settles on Wednesday and Thursday, and the date follows
  scene((tl, q) => {
    const chars = q("ch");
    // two days to the left, past the gap between days
    const early = { xPercent: -100, x: -8 };
    tl.set(q("slot"), { ...early, opacity: 0 }, 0)
      .set(q("waiting"), { opacity: 1 }, 0)
      .set(q("paper"), { opacity: 0 }, 0)
      .set(q("empty"), { opacity: 1 }, 0)
      .set(chars, { opacity: 0 }, 0)
      .set(q("wash"), { opacity: 0 }, 0)
      .to(q("slot"), { opacity: 1, duration: 0.35 }, 0.4)
      .to(q("paper"), { opacity: 1, duration: 0.35 }, 1.2)
      .to(q("slot"), { xPercent: 0, x: 0, duration: 0.8 }, 1.9)
      .to(q("waiting"), { opacity: 0, duration: 0.4 }, 2.2)
      .to(q("empty"), { opacity: 0, duration: 0.2 }, 2.9);
    chars.forEach((ch, i) => tl.set(ch, { opacity: 1 }, 3.0 + i * 0.06));
    tl.set(q("wash"), { opacity: 1 }, 3.0).to(q("wash"), { opacity: 0, duration: 1, ease: "power1.out" }, 3.8);
  }),
  // five reels are reserved, two are missing, and the purchase order covers them
  scene((tl, q) => {
    tl.set(q("have"), { opacity: 0, scale: 0.7 }, 0)
      .set(q("gap"), { opacity: 0 }, 0)
      .set(q("short"), { opacity: 1 }, 0)
      .set(q("ordered"), { opacity: 0 }, 0)
      .set(q("shortNote"), { opacity: 0 }, 0)
      .set(q("onOrder"), { opacity: 0 }, 0)
      .set(q("po"), { opacity: 0, y: 12 }, 0)
      .set(q("after"), { opacity: 0 }, 0)
      .to(q("have"), { opacity: 1, scale: 1, duration: 0.35, stagger: 0.14, ease: "back.out(1.6)" }, 0.4)
      .to(q("gap"), { opacity: 1, duration: 0.3, stagger: 0.14 }, 1.3)
      .to(q("shortNote"), { opacity: 1, duration: 0.3 }, 1.5)
      .to(q("po"), { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 2.4)
      .to(q("short"), { opacity: 0, duration: 0.35, stagger: 0.12 }, 3.0)
      .to(q("ordered"), { opacity: 1, duration: 0.35, stagger: 0.12 }, 3.0)
      .to(q("shortNote"), { opacity: 0, duration: 0.3 }, 3.0)
      .to(q("onOrder"), { opacity: 1, duration: 0.3 }, 3.15)
      .to(q("after"), { opacity: 1, duration: 0.35 }, 3.5);
  }),
  // the floor marks die-cutting done; sales and accounts see the same stage at the same moment
  scene((tl, q) => {
    const was = q("was");
    tl.set(q("fill"), { scaleX: 0 }, 0)
      .set(was, { opacity: 1 }, 0)
      .set(q("now"), { opacity: 0 }, 0)
      .set(q("flash"), { opacity: 0 }, 0)
      .to(q("press"), { scale: 0.97, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" }, 0.9)
      .to(q("fill"), { scaleX: 1, duration: 0.5, ease: "power2.out" }, 1.2)
      .to(was, { opacity: 0, duration: 0.25 }, 1.4)
      .to(q("now"), { opacity: 1, duration: 0.3 }, 1.5)
      .set(q("flash"), { opacity: 1 }, 1.4)
      .to(q("flash"), { opacity: 0, duration: 1.1, ease: "power1.out" }, 1.9);
  }),
  // the dispatch is confirmed; the invoice fills from it, each line matched to the order and the challan, and it is posted
  scene((tl, q) => {
    const blanks = q("blank");
    const values = q("value");
    tl.set(q("confirmWas"), { opacity: 1 }, 0)
      .set(q("sent"), { opacity: 0 }, 0)
      .set(blanks, { opacity: 1 }, 0)
      .set(values, { opacity: 0, y: 6 }, 0)
      .set([...q("tick1"), ...q("tick2")], { opacity: 0, scale: 0.4 }, 0)
      .set(q("posted"), { opacity: 0 }, 0)
      .to(q("confirm"), { scale: 0.97, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" }, 0.7)
      .to(q("confirmWas"), { opacity: 0, duration: 0.25 }, 1.0)
      .to(q("sent"), { opacity: 1, duration: 0.3 }, 1.1);
    values.forEach((v, i) => {
      const t = 1.5 + i * 0.45;
      tl.to(blanks[i], { opacity: 0, duration: 0.2 }, t)
        .to(v, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, t + 0.05)
        .to([q("tick1")[i], q("tick2")[i]], { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.8)" }, t + 0.3);
    });
    tl.to(q("posted"), { opacity: 1, duration: 0.4 }, 3.2);
  }),
];
