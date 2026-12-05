"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

/**
 * The scene player (DESIGN laws 18–22).
 * A scene is a list of named steps with a duration each. The player walks them on a clock
 * while the scene is on screen, stops when it leaves, and restarts from the first step on return.
 * Server render, no JavaScript and reduced motion all show the last step (the finished state).
 */
export type Step = { id: string; ms: number };

export type Scene = {
  /** attach to the element whose visibility starts and stops the clock */
  ref: React.RefObject<HTMLDivElement | null>;
  /** index and id of the current step */
  i: number;
  id: string;
  /** true once the story has reached this step (stays true afterwards) */
  at: (id: string) => boolean;
  /** true only while this step is the current one */
  is: (id: string) => boolean;
  /** true when the scene shows its finished state without playing */
  still: boolean;
  paused: boolean;
  toggle: () => void;
  /** total running time in ms, and a key that changes on every restart (for timer lines) */
  total: number;
  run: number;
  running: boolean;
};

/** A scene without its ref: what the parts of a scene are given. */
export type Play = Omit<Scene, "ref">;

const motionQuery = "(prefers-reduced-motion: reduce)";
const onMotionChange = (changed: () => void) => {
  const mq = window.matchMedia(motionQuery);
  mq.addEventListener("change", changed);
  return () => mq.removeEventListener("change", changed);
};
/** Known from the first client render, so a still scene never flashes its opening step. */
export const useReducedMotion = () => useSyncExternalStore(onMotionChange, () => window.matchMedia(motionQuery).matches, () => false);

export function useScene(steps: readonly Step[], opts: { loop?: boolean; onDone?: () => void; enabled?: boolean; view?: number; hold?: boolean } = {}): Scene {
  const { loop = true, onDone, enabled = true, view = 0.35, hold = false } = opts;
  const last = steps.length - 1;
  const ref = useRef<HTMLDivElement | null>(null);
  const [step, setStep] = useState(0);
  const [inView, setInView] = useState(false);
  // null until the first measurement, so the server render shows the finished state
  const [onScreen, setOnScreen] = useState<boolean | null>(null);
  const [paused, setPaused] = useState(false);
  const [run, setRun] = useState(0);
  const reduced = useReducedMotion();
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  }, [onDone]);

  // on screen?
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setOnScreen(e.isIntersecting);
        if (!hold) setInView(e.isIntersecting && e.intersectionRatio >= view);
      },
      { threshold: [0, view] },
    );
    // full-screen scenes: the one at the middle of the screen plays, so never two at once
    const middle = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "-50% 0px" });
    io.observe(el);
    if (hold) middle.observe(el);
    return () => {
      io.disconnect();
      middle.disconnect();
    };
  }, [view, hold]);

  const live = inView && enabled && !reduced;
  // while the clock is not running the scene shows its finished state;
  // with `hold` it waits where it is and starts over only after leaving the screen
  const drawn = live || (hold && onScreen !== null && !reduced);
  const i = drawn ? Math.min(step, last) : last;
  const started = hold ? onScreen === true && !reduced : live;

  // every time the scene becomes live, or its steps change (a new chapter), start from the first step
  const [seen, setSeen] = useState<{ started: boolean; steps: readonly Step[] }>({ started: false, steps });
  if (seen.started !== started || seen.steps !== steps) {
    setSeen({ started, steps });
    setStep(0);
    if (started) setRun((r) => r + 1);
  }

  // the clock
  useEffect(() => {
    if (!live || paused) return;
    const t = window.setTimeout(() => {
      if (i < last) setStep(i + 1);
      else if (done.current) done.current();
      else if (loop) {
        setStep(0);
        setRun((r) => r + 1);
      }
    }, steps[i].ms);
    return () => window.clearTimeout(t);
  }, [live, paused, i, last, loop, steps]);

  const idx = useCallback((id: string) => steps.findIndex((s) => s.id === id), [steps]);
  const still = !drawn;

  return {
    ref,
    i,
    id: steps[i].id,
    at: (id) => i >= idx(id),
    is: (id) => i === idx(id),
    still,
    paused,
    toggle: () => setPaused((p) => !p),
    total: steps.reduce((n, s) => n + s.ms, 0),
    run,
    running: live && !paused,
  };
}

/** Types `text` out while `on` is true (50–75 ms a character). Shows it whole when the scene is still. */
export function useTyped(text: string, on: boolean, whole: boolean, msPerChar = 60) {
  const [n, setN] = useState(0);
  const [was, setWas] = useState(on);
  if (was !== on) {
    setWas(on);
    setN(0);
  }
  useEffect(() => {
    if (!on || n >= text.length) return;
    const t = window.setTimeout(() => setN(n + 1), msPerChar);
    return () => window.clearTimeout(t);
  }, [on, n, text, msPerChar]);
  return whole ? text : on ? text.slice(0, n) : "";
}
