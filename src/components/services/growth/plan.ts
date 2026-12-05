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
  // the frame considers each option, then settles on one
  scene((tl, q) => {
    const to = (i: number) => ({ xPercent: i * 100, x: i * 12 }); // 12px between options
    tl.set(q("frame"), { ...to(0), opacity: 0 }, 0)
      .set(q("lock"), { opacity: 0 }, 0)
      .set(q("other"), { opacity: 1 }, 0)
      .to(q("frame"), { opacity: 1, duration: 0.3 }, 0.1)
      .to(q("frame"), to(1), 0.7)
      .to(q("frame"), to(3), 1.4)
      .to(q("frame"), to(2), 2.2)
      .to(q("lock"), { opacity: 1, duration: 0.35 }, 2.8)
      .to(q("other"), { opacity: 0.55 }, 2.8);
  }),
  // a person leaves the team row and takes the goal
  scene((tl, q) => {
    tl.set(q("person"), { x: 144, y: 118 }, 0)
      .set(q("owner"), { opacity: 0 }, 0)
      .set(q("open"), { opacity: 1 }, 0)
      .to(q("person"), { x: 0, duration: 0.9, ease: "power2.inOut" }, 0.6)
      .to(q("person"), { y: 0, duration: 0.9, ease: "power3.inOut" }, 0.6)
      .to(q("open"), { opacity: 0, duration: 0.2 }, 1.4)
      .to(q("owner"), { opacity: 1, duration: 0.3 }, 1.6);
  }),
  // three tasks are done
  scene((tl, q) => {
    tl.set(q("tick"), { scale: 0 }, 0).set(q("task"), { opacity: 1 }, 0);
    q("tick").forEach((tick, i) => {
      tl.to(tick, { scale: 1, duration: 0.4, ease: "back.out(1.6)" }, 0.5 + i * 0.7).to(q("task")[i], { opacity: 0.6, duration: 0.4 }, 0.5 + i * 0.7);
    });
  }),
  // the weeks pass; one is late, is put right, and the goal is reached
  scene((tl, q) => {
    const weeks = q("week");
    const late = weeks.findIndex((w) => w.parentElement!.contains(q("late")[0]));
    const says = q("say");
    const say = (i: number, t: number) => tl.to(says[i - 1], { opacity: 0, duration: 0.2 }, t).to(says[i], { opacity: 1, duration: 0.3 }, t + 0.2);
    const pass = (list: HTMLElement[], t: number) => tl.to(list, { opacity: 1, scale: 1, duration: 0.35, stagger: 0.28, ease: "power3.out" }, t);
    tl.set(weeks, { opacity: 0, scale: 0.6 }, 0)
      .set(q("late"), { opacity: 0 }, 0)
      .set(says, { opacity: (i) => +(i === 0) }, 0);
    pass(weeks.slice(0, late), 0.4);
    tl.to(q("late"), { opacity: 1, duration: 0.3 }, 1.4);
    say(1, 1.4);
    say(2, 2.7);
    tl.to(q("late"), { opacity: 0, duration: 0.3 }, 3);
    pass([weeks[late]], 3);
    pass(weeks.slice(late + 1), 3.6);
    say(3, 4.7);
  }),
];

/** One card plays at a time: first those not seen yet, then round again. Pointing at a card plays it. */
export function takeTurns(cards: HTMLElement[], tls: TL[], button: HTMLElement, signal: AbortSignal) {
  const visible = new Set<number>();
  const seen = new Set<number>();
  let now = -1;
  let held = false;
  let wait: gsap.core.Animation | undefined;

  const play = (i: number) => {
    wait?.kill();
    if (now >= 0 && now !== i) tls[now].pause().progress(1, true);
    now = i;
    const tl = tls[i];
    // a card that has played winds back before it starts again
    if (seen.has(i)) wait = gsap.to(tl, { progress: 0, duration: 0.6, ease: "power2.inOut", onComplete: () => void tl.play() });
    else tl.play();
    seen.add(i);
  };
  const next = () => {
    const here = cards.map((_, i) => i).filter((i) => visible.has(i));
    if (here.length) return play(here.find((i) => !seen.has(i)) ?? here.find((i) => i > now) ?? here[0]);
    wait?.kill();
    if (now >= 0) tls[now].pause().progress(1, true);
    now = -1;
  };
  tls.forEach((tl) => tl.eventCallback("onComplete", () => void (wait = gsap.delayedCall(seen.size < cards.length ? 0.4 : 2.5, next))));

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) visible[e.isIntersecting ? "add" : "delete"](cards.indexOf(e.target as HTMLElement));
      if (!held && !visible.has(now)) next();
    },
    { threshold: 0.55 },
  );
  cards.forEach((card, i) => {
    io.observe(card);
    card.addEventListener("pointerenter", (e) => void (e.pointerType === "mouse" && !held && now !== i && play(i)), { signal });
  });
  button.dataset.live = "";
  button.addEventListener(
    "click",
    () => {
      held = !held;
      button.dataset.s = held ? "play" : "pause";
      button.setAttribute("aria-label", held ? "Play animation" : "Pause animation");
      wait?.kill();
      if (held) tls[now]?.pause();
      else if (visible.has(now) && tls[now].progress() < 1) tls[now].play();
      else next();
    },
    { signal },
  );
  signal.addEventListener("abort", () => {
    io.disconnect();
    delete button.dataset.live;
    wait?.kill();
  });
}
