"use client";

import { useEffect, useState } from "react";
import s from "./doc.module.css";

/** The article's contents; the section being read is marked. */
export function Toc({ items }: { items: { id: string; h2: string }[] }) {
  const [on, setOn] = useState<string | null>(null);
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      let current: string | null = null;
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) current = id;
      }
      setOn(current);
    };
    const onScroll = () => (frame ||= requestAnimationFrame(read));
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [items]);
  return (
    <nav className={s.toc} aria-label="On this page">
      <p>On this page</p>
      <ol>
        {items.map(({ id, h2 }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={on === id ? "location" : undefined}>
              {h2}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
