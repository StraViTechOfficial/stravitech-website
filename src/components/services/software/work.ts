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
  // each line of the survey sheet is selected and lands in the job's Site section; then the sheet is done with
  scene((tl, q) => {
    const lines = q("line");
    const sel = q("sel");
    const fields = q("field");
    const wash = q("wash");
    tl.set(lines, { opacity: 1 }, 0)
      .set(q("sheet"), { opacity: 1 }, 0)
      .set(sel, { opacity: 0 }, 0)
      .set(fields, { opacity: 0, x: -14 }, 0)
      .set(wash, { opacity: 0 }, 0)
      .set(q("moved"), { opacity: 0 }, 0);
    lines.forEach((line, i) => {
      const t = 0.5 + i * 0.75;
      tl.to(sel[i], { opacity: 1, duration: 0.15, ease: "none" }, t)
        .to(fields[i], { opacity: 1, x: 0, duration: 0.45, ease: "power3.out" }, t + 0.3)
        .set(wash[i], { opacity: 1 }, t + 0.3)
        .to(wash[i], { opacity: 0, duration: 0.9, ease: "power1.out" }, t + 0.7)
        .to(sel[i], { opacity: 0, duration: 0.2 }, t + 0.6)
        .to(line, { opacity: 0.4, duration: 0.3 }, t + 0.6);
    });
    tl.to(q("sheet"), { opacity: 0.55, duration: 0.4 }, 3.7).to(q("moved"), { opacity: 1, duration: 0.35 }, 3.8);
  }),
  // the size is typed once; the line down to the documents fills each one in turn
  scene((tl, q) => {
    const chars = q("ch");
    tl.set(chars, { display: "none" }, 0)
      .set(q("caret"), { opacity: 1 }, 0)
      .set(q("rail"), { scaleY: 0 }, 0)
      .set(q("blank"), { opacity: 1 }, 0)
      .set(q("value"), { opacity: 0, y: 6 }, 0)
      .set(q("flash"), { opacity: 0 }, 0);
    chars.forEach((ch, i) => tl.set(ch, { display: "inline" }, 0.6 + i * 0.075));
    tl.to(q("caret"), { opacity: 0, duration: 0.2 }, 1.4).to(q("rail"), { scaleY: 1, duration: 1.4, ease: "power1.inOut" }, 1.3);
    q("doc").forEach((_, i) => {
      const t = 1.6 + i * 0.45;
      tl.to(q("blank")[i], { opacity: 0, duration: 0.2 }, t)
        .to(q("value")[i], { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, t + 0.1)
        .set(q("flash")[i], { opacity: 1 }, t + 0.1)
        .to(q("flash")[i], { opacity: 0, duration: 0.9, ease: "power1.out" }, t + 0.5);
    });
  }),
  // each choice adds the step its rule requires, and the steps below make room
  scene((tl, q, card) => {
    const rows = [...card.querySelectorAll<HTMLElement>("li")];
    const added = q("added");
    const row = rows[0].offsetHeight;
    const before = (li: HTMLElement) => added.filter((a) => rows.indexOf(a) < rows.indexOf(li)).length;
    tl.set(q("choose"), { opacity: 1 }, 0)
      .set(q("chosen"), { opacity: 0 }, 0)
      .set(added, { opacity: 0, x: -12 }, 0);
    rows.forEach((li) => {
      if (!added.includes(li)) tl.set(li, { y: -before(li) * row }, 0);
    });
    q("select").forEach((select, k) => {
      const t = 0.6 + k * 1.7;
      tl.to(select, { scale: 0.97, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" }, t)
        .to(q("choose")[k], { opacity: 0, duration: 0.2 }, t + 0.25)
        .to(q("chosen")[k], { opacity: 1, duration: 0.3 }, t + 0.35);
      rows.forEach((li) => {
        if (!added.includes(li) && rows.indexOf(li) > rows.indexOf(added[k])) tl.to(li, { y: -(before(li) - k - 1) * row, duration: 0.45 }, t + 0.6);
      });
      tl.to(added[k], { opacity: 1, x: 0, duration: 0.45, ease: "power3.out" }, t + 0.85);
    });
  }),
  // the job is commissioned, and the month's counts and figures move with it
  scene((tl, q) => {
    const olds = q("old");
    const news = q("new");
    tl.set(q("was"), { opacity: 1 }, 0)
      .set(q("now"), { opacity: 0 }, 0)
      .set(olds, { opacity: 1, y: 0 }, 0)
      .set(news, { opacity: 0, y: 10 }, 0)
      .to(q("job"), { scale: 0.98, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" }, 0.7)
      .to(q("was"), { opacity: 0, duration: 0.2 }, 0.95)
      .to(q("now"), { opacity: 1, duration: 0.3 }, 1.05);
    olds.forEach((old, i) => {
      const t = 1.7 + i * 0.4;
      tl.to(old, { opacity: 0, y: -10, duration: 0.3 }, t).to(news[i], { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, t + 0.12);
    });
  }),
];
