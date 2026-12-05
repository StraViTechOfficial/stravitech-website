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
  // the conversation arrives, oldest first: each message lands at the top of the history and the rest move down
  scene((tl, q) => {
    const rows = q("entry");
    const last = rows.length - 1;
    const row = rows[0].offsetHeight;
    const counts = q("count");
    tl.set(rows.slice(0, last), { opacity: 0 }, 0)
      .set(rows, { y: -last * row }, 0)
      .set(counts, { opacity: 0 }, 0)
      .set(counts[0], { opacity: 1 }, 0)
      .set(q("wash"), { opacity: 0 }, 0);
    for (let k = last - 1; k >= 0; k--) {
      const t = 0.5 + (last - 1 - k) * 0.85;
      tl.to(rows.slice(k + 1), { y: -k * row, duration: 0.45 }, t)
        .set(rows[k], { y: -k * row - 10 }, t)
        .to(rows[k], { opacity: 1, y: -k * row, duration: 0.45, ease: "power3.out" }, t + 0.2)
        .set(q("wash")[k], { opacity: 1 }, t + 0.2)
        .to(q("wash")[k], { opacity: 0, duration: 0.9, ease: "power1.out" }, t + 0.6)
        .set(counts[last - 1 - k], { opacity: 0 }, t + 0.25)
        .set(counts[last - k], { opacity: 1 }, t + 0.25);
    }
  }),
  // the morning's first follow-up is done, and the next date is set at once
  scene((tl, q) => {
    tl.set(q("tick"), { opacity: 0, scale: 0.6 }, 0)
      .set(q("strike"), { scaleX: 0 }, 0)
      .set(q("done"), { opacity: 1 }, 0)
      .set(q("next"), { opacity: 0, y: -8 }, 0)
      .set(q("wash"), { opacity: 0 }, 0)
      .to(q("box"), { scale: 0.88, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" }, 0.7)
      .to(q("tick"), { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, 0.8)
      .to(q("strike"), { scaleX: 1, duration: 0.45, ease: "power2.out" }, 0.95)
      .to(q("done"), { opacity: 0.5, duration: 0.4 }, 1.1)
      .to(q("next"), { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 1.75)
      .set(q("wash"), { opacity: 1 }, 1.75)
      .to(q("wash"), { opacity: 0, duration: 1, ease: "power1.out" }, 2.2);
  }),
  // the quotation goes out, and its value joins the open quotations
  scene((tl, q) => {
    const olds = q("old");
    const news = q("new");
    tl.set(q("was"), { opacity: 1 }, 0)
      .set(q("now"), { opacity: 0 }, 0)
      .set(q("seg"), { flexGrow: 0, opacity: 0 }, 0)
      .set(olds, { opacity: 1, y: 0 }, 0)
      .set(news, { opacity: 0, y: 10 }, 0)
      .to(q("send"), { scale: 0.96, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" }, 0.7)
      .to(q("was"), { opacity: 0, duration: 0.2 }, 0.95)
      .to(q("now"), { opacity: 1, duration: 0.3 }, 1.05)
      .to(q("seg"), { flexGrow: 18, opacity: 1, duration: 0.9, ease: "power3.inOut" }, 1.5);
    olds.forEach((old, i) => {
      const t = 2.1 + i * 0.35;
      tl.to(old, { opacity: 0, y: -10, duration: 0.3 }, t).to(news[i], { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, t + 0.12);
    });
  }),
  // the account changes hands; what it carries moves across, and the customer hears from the new owner
  scene((tl, q) => {
    const moves = q("move");
    tl.set(q("from"), { opacity: 1 }, 0)
      .set(q("to"), { opacity: 0 }, 0)
      .set(moves, { opacity: 0.35 }, 0)
      .set(q("check"), { opacity: 0, scale: 0.6 }, 0)
      .set(q("msg"), { opacity: 0, y: 10 }, 0)
      .to(q("owner"), { scale: 0.98, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" }, 0.6)
      .to(q("from"), { opacity: 0, duration: 0.2 }, 0.85)
      .to(q("to"), { opacity: 1, duration: 0.3 }, 0.95);
    moves.forEach((move, i) => {
      const t = 1.5 + i * 0.45;
      tl.to(move, { opacity: 1, duration: 0.3 }, t).to(q("check")[i], { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" }, t + 0.05);
    });
    tl.to(q("msg"), { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 3.1);
  }),
];
