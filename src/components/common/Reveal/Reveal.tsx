import { type CSSProperties, type ComponentChildren, type JSX, h } from "preact";
import { useRef } from "preact/hooks";
import { useInViewOnce } from "../../../hooks/useInViewOnce/useInViewOnce";
import styles from "./Reveal.module.css";

/**
 * - `rise`: fades in while moving up (blocks of text).
 * - `mask`: slides up from behind its own baseline (headings, one line each).
 * - `rule`: a hairline that draws from left to right.
 * - `grow`: scales out from its left edge (bars).
 */
export type RevealVariant = "rise" | "mask" | "rule" | "grow";

interface RevealProps {
  children?: ComponentChildren;
  as?: keyof JSX.IntrinsicElements;
  variant?: RevealVariant;
  /** Milliseconds to wait after entering view, to stagger siblings. */
  delay?: number;
  className?: string;
  style?: CSSProperties;
}

// Triggers a little after the element's top edge crosses the bottom of the viewport.
const OBSERVER_OPTIONS: IntersectionObserverInit = { rootMargin: "0px 0px -10% 0px" };

/** Plays a one-shot entrance the first time its content scrolls into view. */
export function Reveal({
  children,
  as = "div",
  variant = "rise",
  delay = 0,
  className,
  style,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const visible = useInViewOnce(ref, OBSERVER_OPTIONS);
  const classes = [styles.reveal, styles[variant], visible && styles.visible, className]
    .filter(Boolean)
    .join(" ");

  return h(
    as,
    { ref, className: classes, style: { ...style, "--reveal-delay": `${delay}ms` } },
    variant === "mask" ? <span className={styles.inner}>{children}</span> : children,
  );
}
