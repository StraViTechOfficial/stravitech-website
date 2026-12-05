"use client";

import { useEffect, useRef } from "react";
import s from "./site.module.css";

/** The header steps out of the way while the page is scrolled down, and returns on the first small scroll up. */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current!;
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y <= el.offsetHeight) delete el.dataset.away;
      else if (y > last + 4) el.dataset.away = "";
      else if (y < last - 4) delete el.dataset.away;
      else return;
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header ref={ref} className={s.hdr}>
      {children}
    </header>
  );
}
