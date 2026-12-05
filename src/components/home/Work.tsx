"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Icon } from "@/components/kit/Icon";
import { Screen } from "@/components/kit/Stage";
import { clients } from "@/lib/clients";
import { type Play, type Step, useScene } from "@/lib/scene";
import { Krisha, krishaLabel, krishaSteps } from "@/scenes/krisha";
import { Marriotz, marriotzLabel, marriotzSteps } from "@/scenes/marriotz";
import { Offertag, offertagLabel, offertagSteps } from "@/scenes/offertag";
import { Sara, saraLabel, saraSteps } from "@/scenes/sara";
import s from "./Work.module.css";

type Id = "krisha" | "marriotz" | "sara" | "offertag";

const projects: Record<Id, { title: string; what: string }> = {
  krisha: { title: "Every service request, from raised to resolved.", what: "A customer app and an admin panel." },
  marriotz: { title: "The quotation becomes the invoice.", what: "A billing system made for project work." },
  sara: { title: "Billing made for an optical store.", what: "Frames, lenses and cases on one bill." },
  offertag: { title: "Deals from many stores, in one search.", what: "A deals website for shoppers." },
};

type Quote = { text: string; who: string };
/** Quotes in the client's own approved words. Only these go live. */
const approved: Partial<Record<Id, Quote>> = {};
/** Placeholders for layout review, not the clients' words. Production builds drop them, text included. */
const placeholders: Partial<Record<Id, Quote>> =
  process.env.NODE_ENV === "production"
    ? {}
    : {
        krisha: { text: "Service requests used to get lost between calls. StraViTech solved that. Now every ticket has an owner.", who: "Managing Director, Krisha Mechatronics" },
        marriotz: { text: "Our bills run to dozens of items. StraViTech built the system around how we work, so nothing is typed twice.", who: "Director, Marriotz" },
        sara: { text: "Making a bill is quick now, and any old bill is easy to find.", who: "Owner, Sara Optics" },
        offertag: { text: "Shoppers find the deal they want quickly, whichever store it comes from.", who: "Founder, Offertag" },
      };

/** When the picture resizes with the scroll; the same condition gives the section its length in Work.module.css. */
const LIVE = "(scripting: enabled) and (prefers-reduced-motion: no-preference) and (max-height: 1500px)";
/** Every client's app is one picture of this size: the window and the phone scale together. */
const W = 1250;
const H = 680;
/** On a phone the picture starts close up on this part of it, then draws back to the whole. */
type Focus = { x: number; y: number; w: number; h: number };

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** 0 before `from`, 1 after `to`, eased between. */
const ramp = (p: number, from: number, to: number) => {
  const t = Math.min(1, Math.max(0, (p - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/**
 * Scales a client's app with the page scroll, from the whole screen to its place beside the text (`slot`).
 * The top-right corner holds while the bottom-left corner pulls in and the text rises into the space it frees;
 * then the app settles at the centre. The motion glides after the scroll, so a mouse wheel does not make it jump.
 */
function useResize(article: React.RefObject<HTMLElement | null>, focus: Focus) {
  const stage = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const app = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const [art, st, sl, pic, tx] = [article.current!, stage.current!, slot.current!, app.current!, text.current!];
    const live = window.matchMedia(LIVE);
    let shown = 0;
    let raf = 0;
    let then = 0;

    /** how far the reader is through the section, 0 to 1 */
    const target = () => (live.matches ? Math.min(1, Math.max(0, -(art.getBoundingClientRect().top - st.getBoundingClientRect().top) / (art.offsetHeight - st.offsetHeight))) : 1);

    const draw = (p: number) => {
      shown = p;
      const s = st.getBoundingClientRect();
      const end = sl.getBoundingClientRect();
      const size = ramp(p, 0.16, 0.64);
      const close = s.width < 700;
      const settle = close ? size : ramp(p, 0.4, 0.74);
      const full = close ? Math.min((s.width - 48) / focus.w, (s.height - 40) / focus.h) : Math.min((s.width * 0.97) / W, (s.height - 24) / H);
      const [cx, cy] = close ? [focus.x, focus.y] : [W / 2, H / 2];
      // the top-right corner, measured from the slot
      const right = s.left + s.width / 2 + (W - cx) * full - end.left;
      const top = s.top + s.height / 2 - cy * full - end.top;
      const k = mix(full, end.width / W, size);
      pic.style.transform = `translate(${mix(right, end.width, settle) - W * k}px, ${mix(top, 0, settle)}px) scale(${k})`;

      const rise = 1 - ramp(p, 0.3, 0.74);
      tx.style.transform = rise ? `translateY(${rise * (s.height - tx.offsetTop)}px)` : "";
    };

    const glide = (now: number) => {
      const to = target();
      const next = to + (shown - to) * Math.exp(-Math.min(50, now - then) / 90);
      then = now;
      const there = Math.abs(to - next) < 0.0005;
      draw(there ? to : next);
      raf = there ? 0 : requestAnimationFrame(glide);
    };
    const follow = () => {
      if (raf || target() === shown) return;
      then = performance.now();
      raf = requestAnimationFrame(glide);
    };
    const jump = () => draw(target());

    jump();
    const ro = new ResizeObserver(jump);
    for (const el of [st, sl, tx]) ro.observe(el);
    window.addEventListener("scroll", follow, { passive: true });
    live.addEventListener("change", jump);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", follow);
      live.removeEventListener("change", jump);
    };
  }, [article, focus]);

  return { stage, slot, app, text };
}

/**
 * One client. The app arrives filling the view and holds still; scrolling shrinks it to the right
 * while the client's words rise on the left; then both leave with the page. The story plays on its own clock.
 */
function Client({ id, steps, label, focus, App }: { id: Id; steps: readonly Step[]; label: string; focus: Focus; App: (p: { scene: Play }) => React.ReactNode }) {
  const { ref, ...scene } = useScene(steps, { hold: true });
  const { stage, slot, app, text } = useResize(ref, focus);
  const p = projects[id];
  const c = clients.find((x) => x.id === id)!;
  const quote = approved[id] ?? placeholders[id];
  return (
    <article ref={ref} className={s.client} data-wide={id !== "krisha" || undefined} aria-labelledby={`work-${id}`}>
      <div ref={stage} className={s.stage}>
        <div className={`wrap ${s.pair}`}>
          <div ref={text} className={s.text}>
            <div className={s.logo}>
              {/* eslint-disable-next-line @next/next/no-img-element -- small, pre-sized files */}
              <img src={`/img/clients/colour/${c.id}.webp`} alt={"text" in c ? "" : c.name} width={c.w} height={c.ih} style={{ "--h": c.h } as React.CSSProperties} loading="lazy" />
              {"text" in c && <span>{c.name}</span>}
            </div>
            <h3 id={`work-${id}`}>{p.title}</h3>
            <p>{p.what}</p>
            {quote && (
              <figure>
                <blockquote>“{quote.text}”</blockquote>
                <figcaption>
                  {quote.who}
                  {!approved[id] && <em>Placeholder, awaiting the client’s own words</em>}
                </figcaption>
              </figure>
            )}
          </div>
          <div ref={slot} className={s.slot}>
            <div ref={app} className={s.app}>
              <Screen w={W} h={H} label={label}>
                <App scene={scene} />
              </Screen>
              <button type="button" className={s.pause} onClick={scene.toggle} aria-label={`${scene.paused ? "Play" : "Pause"} the ${c.name} story`}>
                <Icon name={scene.paused ? "play" : "pause"} size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/** Krisha's phone; the middle of Marriotz's documents; the bill Sara Optics prints; Offertag's search and the deal it opens. */
const krishaFocus: Focus = { x: 1099, y: 384, w: 286, h: 592 };
const marriotzFocus: Focus = { x: 650, y: 340, w: 540, h: 680 };
const saraFocus: Focus = { x: 625, y: 340, w: 640, h: 680 };
const offertagFocus: Focus = { x: 970, y: 340, w: 560, h: 680 };

export function Work() {
  return (
    <section className={`sec ${s.work}`} aria-labelledby="work-title">
      <h2 id="work-title" className="wrap">
        See what we built for our clients.
      </h2>
      <Client id="krisha" steps={krishaSteps} label={krishaLabel} focus={krishaFocus} App={Krisha} />
      <Client id="marriotz" steps={marriotzSteps} label={marriotzLabel} focus={marriotzFocus} App={Marriotz} />
      <Client id="sara" steps={saraSteps} label={saraLabel} focus={saraFocus} App={Sara} />
      <Client id="offertag" steps={offertagSteps} label={offertagLabel} focus={offertagFocus} App={Offertag} />
      <div className={`wrap ${s.end}`}>
        <Link className={`tlink ${s.more}`} href="/case-studies/">
          See all case studies
          <Icon name="arrow" size={16} />
        </Link>
        <p className="quiet">Screens are redrawn with sample data.</p>
      </div>
    </section>
  );
}
