"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "@/components/kit/Icon";
import { Stage } from "@/components/kit/Stage";
import type { Control } from "@/lib/story";
import s from "./Frame.module.css";

const small = "(max-width: 699px)";
const onSmall = (changed: () => void) => {
  const mq = window.matchMedia(small);
  mq.addEventListener("change", changed);
  return () => mq.removeEventListener("change", changed);
};

/** A scene's window, with its pause control in the title bar. `device` scenes have a phone in front: small screens close in on it. */
export function Frame({ control, box, device, children, ...stage }: { control: Control; box: React.RefObject<HTMLDivElement | null>; w: number; h: number; narrow?: number; device?: boolean; label: string; children: React.ReactNode }) {
  const close = useSyncExternalStore(onSmall, () => window.matchMedia(small).matches, () => false);
  return (
    <div ref={box} className={s.frame} data-device={device || undefined}>
      <Stage {...stage} min={device && close ? 0.66 : 0} focus={1}>
        {children}
      </Stage>
      <PlayButton control={control} className={s.control} />
    </div>
  );
}

export const PlayButton = ({ control, className }: { control: Control; className: string }) => (
  <button type="button" className={className} onClick={control.press} aria-label={`${control.label} animation`}>
    <Icon name={control.icon} size={14} />
  </button>
);
