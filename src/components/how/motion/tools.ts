import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(DrawSVGPlugin);
export { gsap };
export type TL = gsap.core.Timeline;
export type Q = (name: string) => HTMLElement[];

/** elements inside `el` marked with one attribute: find(el, "a")("row") is [data-a="row"] */
export const find =
  (el: Element, attr: string): Q =>
  (name) => [...el.querySelectorAll<HTMLElement>(`[data-${attr}="${name}"]`)];

/** A timeline built in a context of its own; leaving the page puts the finished markup back. */
export function make(el: Element, build: (tl: TL) => void, signal: AbortSignal) {
  let tl!: TL;
  const ctx = gsap.context(() => {
    tl = gsap.timeline({ paused: true });
    build(tl);
  }, el);
  signal.addEventListener("abort", () => ctx.revert());
  return tl;
}

/** The pause, play and replay button for whichever timeline is current. */
export function control(button: HTMLElement | null, signal: AbortSignal) {
  let tl: TL | undefined;
  let held = false;
  let seen = false;
  const show = () => {
    if (!button) return;
    const s = tl?.progress() === 1 ? "replay" : held ? "play" : "pause";
    button.dataset.s = s;
    button.setAttribute("aria-label", `${s[0].toUpperCase()}${s.slice(1)} animation`);
  };
  const sync = () => {
    if (seen && !held) tl?.play();
    else tl?.pause();
    show();
  };
  button?.setAttribute("data-live", "");
  button?.addEventListener(
    "click",
    () => {
      if (tl?.progress() === 1) {
        held = false;
        tl.restart();
      } else held = !held;
      sync();
    },
    { signal },
  );
  return {
    use(next: TL) {
      tl?.pause();
      tl = next;
      tl.eventCallback("onComplete", show);
      sync();
    },
    see(on: boolean) {
      seen = on;
      sync();
    },
  };
}

/** Prepares a drawing shortly before it is reached, and plays it once when enough of it shows. */
export function once(el: Element, build: (tl: TL) => void, signal: AbortSignal, button: HTMLElement | null = null) {
  const c = control(button, signal);
  const near = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      c.use(make(el, build, signal));
    },
    { rootMargin: "60% 0px" },
  );
  const here = new IntersectionObserver(([e]) => c.see(e.intersectionRatio > 0.4), { threshold: [0, 0.41] });
  near.observe(el);
  here.observe(el);
  signal.addEventListener("abort", () => [near, here].forEach((o) => o.disconnect()));
}
