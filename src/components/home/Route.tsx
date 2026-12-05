"use client";

import { useEffect, useRef } from "react";
import { draw, goals, H, type Point, route, START, W } from "@/lib/terrain";
import s from "./Invitation.module.css";

/** A map the reader points at. The way there is found at once, around the hills. `first` is the route drawn on the server. */
export function Route({ first, children }: { first: string; children: React.ReactNode }) {
  const map = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = map.current!;
    const [line, goal] = [svg.querySelector<SVGPathElement>("[data-route]")!, svg.querySelector<SVGGElement>("[data-goal]")!];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    // found only once the map is on screen, so the page loads without the work
    let now: Point[] = [];
    let to = now;
    let raf = 0;
    let timer = 0;

    const show = () => {
      line.setAttribute("d", draw(now));
      const [x, y] = now[now.length - 1];
      goal.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      goal.dataset.side = `${y < 80 ? "below" : "above"} ${x > W * 0.4 ? "left" : "right"}`;
    };
    const step = () => {
      const gap = Math.max(...now.map((p, i) => Math.hypot(to[i][0] - p[0], to[i][1] - p[1])));
      now = gap < 0.3 ? to : now.map((p, i): Point => [p[0] + (to[i][0] - p[0]) * 0.13, p[1] + (to[i][1] - p[1]) * 0.13]);
      show();
      raf = now === to ? 0 : requestAnimationFrame(step);
    };
    const go = (place: Point) => {
      to = route(place);
      if (still.matches || !now.length) {
        now = to;
        show();
      } else raf ||= requestAnimationFrame(step);
    };
    const point = (e: PointerEvent) => {
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM()!.inverse());
      clearTimeout(timer);
      svg.dataset.state = "seen";
      go([Math.min(W, Math.max(0, p.x)), Math.min(H, Math.max(0, p.y))]);
    };

    // on arrival the route draws itself, then the goal moves once and the route follows
    const io = new IntersectionObserver(
      ([e]) => {
        if (still.matches) return;
        if (!e.isIntersecting) {
          clearTimeout(timer);
          cancelAnimationFrame(raf);
          raf = 0;
          svg.dataset.state = "wait";
        } else if (e.intersectionRatio >= 0.5 && svg.dataset.state === "wait") {
          now = to = route(goals[0]);
          show();
          svg.dataset.state = "play";
          timer = window.setTimeout(() => go(goals[1]), 2400);
        }
      },
      { threshold: [0, 0.5] },
    );
    io.observe(svg);
    svg.addEventListener("pointermove", point);
    svg.addEventListener("pointerdown", point);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      svg.removeEventListener("pointermove", point);
      svg.removeEventListener("pointerdown", point);
    };
  }, []);

  return (
    <svg ref={map} className={s.map} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMinYMid slice" role="img" aria-label="A map with one route, from one conversation to where your business is going.">
      <rect width={W} height={H} fill="transparent" />
      {children}
      <path data-route="" pathLength={1} d={first} />
      <g data-start="" transform={`translate(${START.join(" ")})`}>
        <circle r="6" />
        <text x="-6" dy="2.1em">One conversation</text>
      </g>
      <g data-goal="" data-side="above left" transform={`translate(${goals[1].join(" ")})`}>
        <circle r="17" />
        <circle r="6" />
        <text>Where your business is going</text>
      </g>
    </svg>
  );
}
