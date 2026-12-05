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
  // each detail is marked on the PDF and lands in its field; one click saves the policy
  scene((tl, q) => {
    const marks = q("mark");
    const blanks = q("blank");
    const values = q("value");
    tl.set(marks, { opacity: 0 }, 0)
      .set(blanks, { opacity: 1 }, 0)
      .set(values, { opacity: 0, x: -6 }, 0)
      .set(q("unsaved"), { opacity: 1 }, 0)
      .set(q("pol"), { opacity: 0 }, 0)
      .set(q("saved"), { opacity: 0 }, 0);
    values.forEach((v, i) => {
      const t = 0.5 + i * 0.42;
      tl.to(marks[i], { opacity: 1, duration: 0.15 }, t)
        .to(blanks[i], { opacity: 0, duration: 0.2 }, t + 0.15)
        .to(v, { opacity: 1, x: 0, duration: 0.35, ease: "power3.out" }, t + 0.15)
        .to(marks[i], { opacity: 0, duration: 0.5, ease: "power1.out" }, t + 0.45);
    });
    tl.to(q("confirm"), { scale: 0.97, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" }, 3.4)
      .to(q("unsaved"), { opacity: 0, duration: 0.2 }, 3.65)
      .to(q("pol"), { opacity: 1, duration: 0.3 }, 3.7)
      .to(q("saved"), { opacity: 1, duration: 0.35 }, 3.75);
  }),
  // the message goes out with both documents, then shows as read
  scene((tl, q) => {
    tl.set(q("bubble"), { opacity: 0, y: 12 }, 0)
      .set(q("file"), { opacity: 0, scale: 0.9 }, 0)
      .set(q("sent"), { opacity: 0 }, 0)
      .set(q("readAt"), { opacity: 0 }, 0)
      .to(q("bubble"), { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 0.5)
      .to(q("file"), { opacity: 1, scale: 1, duration: 0.3, stagger: 0.2, ease: "back.out(1.6)" }, 1.0)
      .to(q("sent"), { opacity: 1, duration: 0.3 }, 1.6)
      .to(q("sent"), { opacity: 0, duration: 0.25 }, 3.0)
      .to(q("readAt"), { opacity: 1, duration: 0.3 }, 3.1);
  }),
  // a policy arrives in the held list with its reason; the account manager reads the note and approves it
  scene((tl, q) => {
    tl.set(q("item"), { opacity: 0, y: 14 }, 0)
      .set(q("reason"), { opacity: 0 }, 0)
      .set(q("note"), { opacity: 0 }, 0)
      .set(q("decideWas"), { opacity: 1 }, 0)
      .set(q("decided"), { opacity: 0 }, 0)
      .to(q("item"), { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 0.4)
      .to(q("reason"), { opacity: 1, duration: 0.3 }, 1.1)
      .to(q("note"), { opacity: 1, duration: 0.4 }, 1.9)
      .to(q("decide"), { scale: 0.97, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" }, 3.0)
      .to(q("decideWas"), { opacity: 0, duration: 0.25 }, 3.25)
      .to(q("decided"), { opacity: 1, duration: 0.3 }, 3.35);
  }),
  // two minutes to eight; at eight the report arrives and its figures fill in
  scene((tl, q) => {
    tl.set(q("minute"), { rotation: -12, svgOrigin: "60 60" }, 0)
      .set(q("early"), { opacity: 1 }, 0)
      .set(q("eight"), { opacity: 0 }, 0)
      .set(q("mail"), { opacity: 0, y: -10 }, 0)
      .set(q("sheet"), { opacity: 0, y: 10 }, 0)
      .set(q("figure"), { opacity: 0 }, 0)
      .to(q("minute"), { rotation: 0, svgOrigin: "60 60", duration: 1.4, ease: "none" }, 0.4)
      .to(q("early"), { opacity: 0, duration: 0.15 }, 1.8)
      .to(q("eight"), { opacity: 1, duration: 0.2 }, 1.85)
      .to(q("mail"), { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, 2.0)
      .to(q("sheet"), { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 2.5)
      .to(q("figure"), { opacity: 1, duration: 0.3, stagger: 0.25 }, 2.9);
  }),
];
