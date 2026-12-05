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
  // the clinic picks its unit, writes the problem, adds a photo and sends; the request is raised
  scene((tl, q) => {
    const chars = q("ch");
    tl.set(q("mark"), { opacity: 0 }, 0)
      .set(q("form"), { opacity: 0.45 }, 0)
      .set(q("unit"), { opacity: 0 }, 0)
      .set(chars, { display: "none" }, 0)
      .set(q("caret"), { opacity: 0 }, 0)
      .set(q("photo"), { opacity: 0, scale: 0.8 }, 0)
      .set(q("send"), { opacity: 1 }, 0)
      .set(q("sent"), { opacity: 0, y: 6 }, 0);
    press(tl, q("pick"), 0.5);
    tl.to(q("mark"), { opacity: 1, duration: 0.25 }, 0.6)
      .to(q("form"), { opacity: 1, duration: 0.4 }, 0.9)
      .to(q("unit"), { opacity: 1, duration: 0.35, ease: "power3.out" }, 1)
      .set(q("caret"), { opacity: 1 }, 1.45);
    chars.forEach((ch, i) => tl.set(ch, { display: "inline" }, 1.6 + i * 0.065));
    const typed = 1.6 + chars.length * 0.065;
    tl.set(q("caret"), { opacity: 0 }, typed + 0.3).to(q("photo"), { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.6)" }, typed + 0.5);
    press(tl, q("send"), typed + 1.2);
    tl.to(q("send"), { opacity: 0, duration: 0.2 }, typed + 1.45).to(q("sent"), { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, typed + 1.55);
  }),
  // the later visit makes room, the new one arrives with the unit's history
  scene((tl, q) => {
    const added = q("added")[0];
    const room = added.offsetHeight;
    tl.set(q("after"), { y: -room }, 0)
      .set(added, { opacity: 0, x: -16 }, 0)
      .set(q("history"), { opacity: 0 }, 0)
      .set(q("from"), { opacity: 0 }, 0)
      .to(q("after"), { y: 0, duration: 0.5 }, 0.6)
      .to(added, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, 0.85)
      .to(q("history"), { opacity: 1, duration: 0.4 }, 1.6)
      .to(q("from"), { opacity: 1, duration: 0.4 }, 2.1);
  }),
  // the steps tick in turn, and the line at the top says where the request is
  scene((tl, q) => {
    const steps = q("step");
    const says = q("now");
    tl.set(steps, { opacity: 0.35 }, 0)
      .set(q("tick"), { scale: 0, transformOrigin: "50% 50%" }, 0)
      .set(q("time"), { opacity: 0 }, 0)
      .set(q("fill"), { scaleY: 0 }, 0)
      .set(says, { opacity: (i) => +(i === 0), y: 0 }, 0);
    steps.forEach((step, k) => {
      const t = 0.4 + k * 0.75;
      tl.to(step, { opacity: 1, duration: 0.3 }, t)
        .to(q("tick")[k], { scale: 1, duration: 0.4, ease: "back.out(1.8)" }, t)
        .to(q("time")[k], { opacity: 1, duration: 0.3 }, t + 0.1);
      if (k) {
        tl.to(q("fill"), { scaleY: k / (steps.length - 1), duration: 0.5, ease: "power2.inOut" }, t - 0.4)
          .to(says[k - 1], { opacity: 0, y: -6, duration: 0.2 }, t)
          .fromTo(says[k], { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, t + 0.15);
      }
    });
  }),
  // the checks are ticked, two photos taken, the clinic signs and the report is filed
  scene((tl, q) => {
    const checks = q("check");
    tl.set(checks, { opacity: 0.5 }, 0)
      .set(q("tickbox"), { scale: 0, transformOrigin: "50% 50%" }, 0)
      .set(q("shot"), { opacity: 0, y: 8 }, 0)
      .set(q("ink"), { strokeDashoffset: 1 }, 0)
      .set(q("filed"), { opacity: 0 }, 0);
    checks.forEach((check, i) => {
      const t = 0.5 + i * 0.55;
      tl.to(check, { opacity: 1, duration: 0.25 }, t).to(q("tickbox")[i], { scale: 1, duration: 0.35, ease: "back.out(1.8)" }, t);
    });
    tl.to(q("shot"), { opacity: 1, y: 0, duration: 0.45, stagger: 0.35, ease: "power3.out" }, 2.9)
      .to(q("ink"), { strokeDashoffset: 0, duration: 1, ease: "power1.inOut" }, 3.8)
      .to(q("filed"), { opacity: 1, duration: 0.4 }, 5);
  }),
];
