import type { JSX } from "preact";
import styles from "./PostIt.module.css";

interface PostItProps {
  text: string;
  /** Resting tilt in degrees. */
  tilt?: number;
  /** Cascade offset (0..0.5): higher values leave later. */
  o?: number;
  className?: string;
  style?: JSX.CSSProperties;
  /** Set when the note sits outside any stage scope (see stageStore). */
  scope?: boolean;
}

/** Decorative sticky note, visible only at the idea stage. */
export function PostIt({ text, tilt = -4, o = 0, className, style, scope }: PostItProps) {
  return (
    <span
      aria-hidden="true"
      data-o
      data-stage-scope={scope ? "" : undefined}
      className={[styles.slot, className].filter(Boolean).join(" ")}
      style={{ ...style, "--o": o, "--tilt": `${tilt}deg` }}
    >
      <span data-postit className={styles.note}>
        {text}
      </span>
    </span>
  );
}
