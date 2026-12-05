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

/** counts a figure up to the value it shows in the markup */
const count = (tl: TL, el: HTMLElement, t: number, duration: number) => {
  const to = Number(el.dataset.to!.replace(/,/g, ""));
  const n = { v: 0 };
  tl.set(el, { textContent: "0" }, 0).to(n, { v: to, duration, ease: "power1.out", onUpdate: () => void (el.textContent = Math.round(n.v).toLocaleString("en-IN")) }, t);
};

export const scenes = [
  // reactions gather, two questions come in, and the second becomes an enquiry
  scene((tl, q) => {
    const comments = q("comment");
    tl.set(comments, { opacity: 0, y: 8 }, 0).set(q("enquiry"), { opacity: 0, scale: 0.9 }, 0).set(q("wash"), { opacity: 0 }, 0);
    count(tl, q("count")[0], 0.4, 2.4);
    comments.forEach((c, i) => tl.to(c, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, 1.0 + i * 1.0));
    tl.to(q("enquiry"), { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.6)" }, 3.0)
      .set(q("wash"), { opacity: 1 }, 3.0)
      .to(q("wash"), { opacity: 0, duration: 1.1, ease: "power1.out" }, 3.6);
  }),
  // the issue is sent; opens count up and replies arrive
  scene((tl, q) => {
    const replies = q("reply");
    tl.set(q("was"), { opacity: 1 }, 0).set(q("sent"), { opacity: 0 }, 0).set(replies, { opacity: 0, y: -6 }, 0);
    press(tl, q("press"), 0.5);
    tl.to(q("was"), { opacity: 0, duration: 0.2 }, 0.75).to(q("sent"), { opacity: 1, duration: 0.3 }, 0.85);
    const [opened, replied] = q("stat");
    count(tl, opened, 1.1, 2.2);
    count(tl, replied, 1.6, 2.4);
    replies.forEach((r, i) => tl.to(r, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 1.8 + i * 0.75));
  }),
  // three weeks in, the budget moves towards the ad that brought enquiries
  scene((tl, q) => {
    const share = q("share")[0];
    const from = Number(share.dataset.from) / Number(getComputedStyle(share).getPropertyValue("--share"));
    tl.set(share, { scaleX: from }, 0)
      .set(q("was"), { opacity: 1 }, 0)
      .set(q("now"), { opacity: 0 }, 0)
      .set(q("moved"), { opacity: 0 }, 0)
      .to(share, { scaleX: 1, duration: 1, ease: "power2.inOut" }, 1.2)
      .to(q("was"), { opacity: 0, duration: 0.25 }, 1.5)
      .to(q("now"), { opacity: 1, duration: 0.3 }, 1.6)
      .to(q("moved"), { opacity: 1, duration: 0.35 }, 2.4);
  }),
  // the channels' bars fill; reach steps back
  scene((tl, q) => {
    tl.set(q("bar"), { scaleX: 0 }, 0)
      .set(q("reach"), { opacity: 1 }, 0)
      .set(q("next"), { opacity: 0 }, 0)
      .to(q("bar"), { scaleX: 1, duration: 0.6, stagger: 0.25, ease: "power3.out" }, 0.5)
      .to(q("reach"), { opacity: 0.55, duration: 0.6 }, 1.0)
      .to(q("next"), { opacity: 1, duration: 0.4 }, 2.4);
  }),
];
