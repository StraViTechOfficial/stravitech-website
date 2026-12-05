"use client";

import { useEffect, useRef, useState } from "react";
import { type Play, type Step, useReducedMotion } from "./scene";

/**
 * The clock for How we work. A scene starts as soon as about a third of it shows, keeps going while any of it is on screen,
 * and starts over only after it has left completely. `once` never starts over.
 * Server render, no JavaScript and reduced motion all show the finished state.
 */
export function useStory(steps: readonly Step[], { loop = false, once = false }: { loop?: boolean; once?: boolean } = {}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const last = steps.length - 1;
  const [ready, setReady] = useState(false);
  const [on, setOn] = useState(false);
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(1);
  const [paused, setPaused] = useState(false);
  /** the story has been told at least once */
  const [told, setTold] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        setReady(true);
        if (e.intersectionRatio >= 0.3) setOn(true);
        else if (!e.isIntersecting && !once) {
          setOn(false);
          setStep(0);
        }
      },
      { threshold: [0, 0.3] },
    );
    io.observe(ref.current!);
    return () => io.disconnect();
  }, [once]);

  const still = reduced || !ready;
  const i = still ? last : step;
  const running = on && !still && !paused;

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => {
      if (step < last) return setStep(step + 1);
      setTold(true);
      if (loop) {
        setStep(0);
        setRun((r) => r + 1);
      }
    }, steps[step].ms);
    return () => window.clearTimeout(t);
  }, [running, step, last, loop, steps]);

  const at = (id: string) => i >= steps.findIndex((s) => s.id === id);
  const is = (id: string) => steps[i].id === id;
  const toggle = () => setPaused((p) => !p);
  const scene: Play = { i, id: steps[i].id, at, is, still, paused, toggle, total: steps.reduce((n, s) => n + s.ms, 0), run, running };
  const over = told && !loop && step === last;
  return {
    ref,
    scene,
    told,
    ready,
    /** pause and play while it runs; replay once it is over */
    control: {
      icon: over ? ("reload" as const) : paused ? ("play" as const) : ("pause" as const),
      label: over ? "Replay" : paused ? "Play" : "Pause",
      press: () => {
        if (!over) return toggle();
        setTold(false);
        setPaused(false);
        setStep(0);
      },
    },
  };
}
export type Control = ReturnType<typeof useStory>["control"];

/**
 * Follows the reader through the parts marked `data-read` inside `root`: returns the one at the middle of the screen,
 * and writes how far each has been read (0 to 1) to `--read-0`, `--read-1`… on the root.
 */
export function useReading(root: React.RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const el = root.current!;
    const parts = [...el.querySelectorAll<HTMLElement>("[data-read]")];
    let raf = 0;
    const read = () => {
      raf = 0;
      const line = window.innerHeight / 2;
      let now = 0;
      parts.forEach((p, i) => {
        const r = p.getBoundingClientRect();
        if (r.top <= line) now = i;
        el.style.setProperty(`--read-${i}`, Math.min(1, Math.max(0, (line - r.top) / r.height)).toFixed(3));
      });
      setActive(now);
    };
    const onScroll = () => {
      raf ||= requestAnimationFrame(read);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [root]);
  return active;
}
