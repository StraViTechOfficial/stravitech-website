import { Icon } from "./Icon";
import p from "./panel.module.css";

/** Shown only while there is motion to pause. */
export const PauseButton = ({ className = "" }: { className?: string }) => (
  <button type="button" className={`${p.pause} ${className}`} data-pause="" data-s="pause" aria-label="Pause animation">
    <Icon name="pause" size={14} />
    <Icon name="play" size={14} />
    <Icon name="reload" size={14} />
  </button>
);
