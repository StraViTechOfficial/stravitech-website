"use client";

import { useEffect, useRef } from "react";
import type { Play } from "@/lib/scene";
import { Icon } from "./Icon";
import k from "./kit.module.css";

/**
 * Chapter tabs with the pause control (law 21). The active tab's line fills over the
 * chapter's running time; the reader can pick any chapter or pause the story.
 */
export function Chapters({ names, active, onPick, scene, label }: { names: string[]; active: number; onPick: (i: number) => void; scene: Play; label: string }) {
  const bar = useRef<HTMLDivElement>(null);
  // on a phone the tabs scroll sideways: keep the active one in view
  useEffect(() => {
    const el = bar.current;
    const tab = el?.children[active] as HTMLElement | undefined;
    if (el && tab && el.scrollWidth > el.clientWidth) el.scrollTo({ left: tab.offsetLeft - el.offsetLeft - 60, behavior: "smooth" });
  }, [active]);

  return (
    <div ref={bar} className={k.tabs} role="tablist" aria-label={label}>
      {names.map((n, i) => (
        <button
          key={n}
          role="tab"
          type="button"
          aria-selected={i === active}
          className={k.tab}
          data-still={scene.still ? "" : undefined}
          onClick={() => onPick(i)}
          style={i === active ? ({ "--total": `${scene.total}ms`, "--play": scene.running ? "running" : "paused" } as React.CSSProperties) : undefined}
        >
          {n}
          <i key={i === active ? scene.run : "off"} />
        </button>
      ))}
      <button type="button" className={k.ctl} onClick={scene.toggle} aria-label={scene.paused ? "Play story" : "Pause story"}>
        <Icon name={scene.paused ? "play" : "pause"} size={14} />
      </button>
    </div>
  );
}
