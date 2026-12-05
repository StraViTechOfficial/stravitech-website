import { gsap } from "@/lib/motion";

type TL = gsap.core.Timeline;
type Q = (name: string) => HTMLElement[];

/** Each scene takes a card from its first picture to the finished one in the markup. Every finished element is hidden at time 0. */
const scene = (play: (tl: TL, q: Q) => void) => (card: HTMLElement) => {
  const tl = gsap.timeline({ paused: true, defaults: { duration: 0.5, ease: "power3.inOut" } });
  play(tl, (name) => [...card.querySelectorAll<HTMLElement>(`[data-a="${name}"]`)]);
  return tl.progress(1).progress(0);
};

const type = (tl: TL, chars: HTMLElement[], at: number, each = 0.045) => chars.forEach((ch, i) => tl.set(ch, { opacity: 1 }, at + i * each));
const press = (tl: TL, el: HTMLElement[], at: number) => tl.to(el, { scale: 0.97, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" }, at);

export const scenes = [
  // the slogan and photo give way; the headline types, then the line under it and the four test groups
  scene((tl, q) => {
    const chars = q("ch");
    tl.set(q("old"), { opacity: 1 }, 0)
      .set(chars, { opacity: 0 }, 0)
      .set(q("sub"), { opacity: 0 }, 0)
      .set(q("group"), { opacity: 0, y: 10 }, 0)
      .to(q("old"), { opacity: 0, duration: 0.35 }, 1.1);
    type(tl, chars, 1.5, 0.03);
    const after = 1.5 + chars.length * 0.03;
    tl.to(q("sub"), { opacity: 1, duration: 0.4 }, after + 0.2).to(q("group"), { opacity: 1, y: 0, duration: 0.4, stagger: 0.15, ease: "power3.out" }, after + 0.6);
  }),
  // the address is typed, the page's preview unfolds under it, and the reply is sent
  scene((tl, q) => {
    const chars = q("u");
    tl.set(chars, { opacity: 0 }, 0)
      .set(q("preview"), { opacity: 0, y: 10 }, 0)
      .set(q("was"), { opacity: 1 }, 0)
      .set(q("now"), { opacity: 0 }, 0);
    type(tl, chars, 0.5, 0.04);
    const after = 0.5 + chars.length * 0.04;
    tl.to(q("preview"), { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, after + 0.3);
    press(tl, q("press"), after + 1.3);
    tl.to(q("was"), { opacity: 0, duration: 0.2 }, after + 1.55).to(q("now"), { opacity: 1, duration: 0.3 }, after + 1.65);
  }),
  // three fields fill, the test is published and joins its group on the site
  scene((tl, q) => {
    const blanks = q("blank");
    const values = q("value");
    tl.set(blanks, { opacity: 1 }, 0)
      .set(values, { opacity: 0, y: 6 }, 0)
      .set(q("was"), { opacity: 1 }, 0)
      .set(q("now"), { opacity: 0 }, 0)
      .set(q("added"), { opacity: 0 }, 0)
      .set(q("row"), { yPercent: -100 }, 0);
    values.forEach((v, i) => {
      tl.to(blanks[i], { opacity: 0, duration: 0.2 }, 0.5 + i * 0.5).to(v, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, 0.55 + i * 0.5);
    });
    press(tl, q("publish"), 2.3);
    tl.to(q("was"), { opacity: 0, duration: 0.2 }, 2.55)
      .to(q("now"), { opacity: 1, duration: 0.3 }, 2.65)
      .to(q("row"), { yPercent: 0, duration: 0.5, ease: "power3.out" }, 2.9)
      .to(q("added"), { opacity: 1, duration: 0.4 }, 3.2);
  }),
  // material and samples are typed; the request is sent and arrives at the top of sales' list
  scene((tl, q) => {
    const material = q("f1");
    const samples = q("f2");
    tl.set([...material, ...samples], { opacity: 0 }, 0)
      .set(q("submit"), { opacity: 1 }, 0)
      .set(q("submit")[0].nextElementSibling as HTMLElement, { opacity: 0 }, 0)
      .set(q("arrive"), { opacity: 0 }, 0)
      .set(q("older"), { yPercent: -100 }, 0)
      .set(q("wash"), { opacity: 0 }, 0);
    type(tl, material, 0.5, 0.05);
    const after = 0.5 + material.length * 0.05;
    type(tl, samples, after + 0.3, 0.12);
    press(tl, q("submit"), after + 0.9);
    tl.to(q("submit"), { opacity: 0, duration: 0.2 }, after + 1.15)
      .to(q("submit")[0].nextElementSibling as HTMLElement, { opacity: 1, duration: 0.3 }, after + 1.25)
      .to(q("older"), { yPercent: 0, duration: 0.5, ease: "power3.out" }, after + 1.6)
      .to(q("arrive"), { opacity: 1, duration: 0.4 }, after + 1.85)
      .set(q("wash"), { opacity: 1 }, after + 1.85)
      .to(q("wash"), { opacity: 0, duration: 1.1, ease: "power1.out" }, after + 2.4);
  }),
];
