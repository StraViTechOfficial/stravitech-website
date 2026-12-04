"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/kit/Icon";
import { useReducedMotion } from "@/lib/scene";
import { site } from "@/lib/site";
import s from "./Hero.module.css";

/**
 * Home hero: the headline holds large in the centre, then moves into the left column over the film.
 * The HTML is the finished layout. On a full desktop page load the inline script sets
 * data-phase="intro" before the first paint; phones, reduced motion and no JavaScript never see it.
 */
const DESKTOP = "(min-width: 960px)";
const HOLD = 1500; // the centred headline stays still after first paint
const MOVE = 1000; // it moves into the column
const CTA = 2750; // the buttons appear, counted from the start of the move
const END = 3800; // every reveal has finished

const intro = `(function(e){e.dataset.top="";if(matchMedia("${DESKTOP}").matches&&!matchMedia("(prefers-reduced-motion: reduce)").matches){e.dataset.phase="intro";e.dataset.cta="wait";setTimeout(function(){if(!("ready" in e.dataset)){delete e.dataset.phase;delete e.dataset.cta}},4000)}})(document.currentScript.parentNode)`;

export function Hero() {
  const hero = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  // the header is clear while the page is at the top
  useEffect(() => {
    const el = hero.current!;
    const set = () => el.toggleAttribute("data-top", window.scrollY <= 8);
    set();
    window.addEventListener("scroll", set, { passive: true });
    return () => {
      window.removeEventListener("scroll", set);
      el.removeAttribute("data-top");
    };
  }, []);

  // the opening: centre, then left
  useEffect(() => {
    const el = hero.current!;
    const parts = Array.from(el.querySelectorAll<HTMLElement>(`.${s.part}`));
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
    const mq = window.matchMedia(DESKTOP);
    let live = true;

    const clear = () => parts.forEach((p) => p.removeAttribute("style"));
    const settle = () => {
      timers.forEach(window.clearTimeout);
      clear();
      delete el.dataset.phase;
      delete el.dataset.cta;
    };
    const showCta = () => {
      if (el.dataset.cta === "wait") el.dataset.cta = "in";
    };
    const move = () => {
      const from = parts.map((p) => p.getBoundingClientRect());
      el.dataset.phase = "reveal";
      const to = parts.map((p) => p.getBoundingClientRect());
      parts.forEach((p, i) => {
        p.style.transformOrigin = "0 0";
        p.style.transform = `translate(${from[i].left - to[i].left}px, ${from[i].top - to[i].top}px) scale(${from[i].height / to[i].height})`;
      });
      void el.offsetWidth; // commit the starting positions
      parts.forEach((p) => {
        p.style.transition = `transform ${MOVE}ms var(--ease-move)`;
        p.style.transform = "none";
      });
      later(clear, MOVE + 50);
      later(showCta, CTA);
      later(settle, END);
    };

    el.dataset.ready = "";
    if (el.dataset.phase !== "intro") {
      settle();
      return;
    }
    // the buttons come early for a reader who scrolls on or tabs to them
    const onScroll = () => window.scrollY > 80 && showCta();
    const onResize = () => !mq.matches && settle();
    window.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("focusin", showCta);
    mq.addEventListener("change", onResize);
    document.fonts.ready.then(() => {
      if (!live) return;
      const painted = performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? performance.now();
      later(move, Math.max(300, painted + HOLD - performance.now()));
    });
    return () => {
      live = false;
      timers.forEach(window.clearTimeout);
      window.removeEventListener("scroll", onScroll);
      el.removeEventListener("focusin", showCta);
      mq.removeEventListener("change", onResize);
    };
  }, []);

  // the film: plays only while it is on screen; the poster stays for reduced motion and data saver
  useEffect(() => {
    const el = hero.current!;
    const v = video.current!;
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches || Boolean(saver);
    el.toggleAttribute("data-still", still);
    if (still || paused) {
      v.pause();
      return;
    }
    if (!v.src) v.src = window.innerWidth <= 800 ? "/media/hero/hero-540.mp4" : "/media/hero/hero-1080.mp4";
    v.muted = true;
    let seen = false;
    const sync = () => {
      if (!seen || document.hidden) return v.pause();
      // a browser that blocks autoplay leaves the poster and a play button
      v.play().catch((e: DOMException) => e.name === "NotAllowedError" && setPaused(true));
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      sync();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      v.pause();
    };
  }, [paused, reduced]);

  return (
    <section ref={hero} className={s.hero} data-hero="" aria-labelledby="hero-title" suppressHydrationWarning>
      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: intro }}
      />
      <div className={s.media} aria-hidden="true">
        <picture>
          <source media="(max-width: 800px)" srcSet="/media/hero/poster-sm.jpg" />
          <img className={s.fill} src="/media/hero/poster.jpg" alt="" fetchPriority="high" />
        </picture>
        <video
          ref={video}
          className={`${s.fill} ${s.video}`}
          muted
          loop
          playsInline
          preload="none"
          tabIndex={-1}
          onPlaying={(e) => e.currentTarget.setAttribute("data-on", "")}
        />
        <div className={s.tint} />
        <div className={s.shade} />
        <div className={s.scrim} />
      </div>

      <div className={`wrap ${s.grid}`}>
        <div className={s.text}>
          <h1 className={s.title} id="hero-title">
            <span className={s.part}>Growth does not</span> <span className={s.part}>happen by chance,</span>
            <br className={s.br} /> <span className={s.part}>it is by choice.</span>
          </h1>
          <p className={s.lede}>
            <span className={s.line}>It requires a structured system.</span> <span className={s.line}>We design and build it.</span>
          </p>
          <div className={s.foot}>
            <div className={s.actions}>
              <Link className="btn" href={site.cta.href}>
                {site.cta.label}
              </Link>
              <a className="btn btn--line" href={site.whatsapp.href} target="_blank" rel="noopener">
                <Icon name="whatsapp" size={18} />
                {site.whatsapp.label}
              </a>
            </div>
            <p className={s.micro}>Pick a time that suits you. We confirm within 24 hours.</p>
          </div>
        </div>
      </div>

      <button className={s.pause} type="button" aria-label={paused ? "Play background video" : "Pause background video"} onClick={() => setPaused(!paused)}>
        <Icon name={paused ? "play" : "pause"} />
      </button>
    </section>
  );
}
