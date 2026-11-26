import type { ComponentChildren } from "preact";

interface InkProps {
  children: ComponentChildren;
  /** Cascade offset (0..0.5): higher values ship later as the stage advances. */
  o?: number;
  className?: string;
  /** Ships with the split-flap fold used for single letters of big type. */
  flap?: boolean;
}

/**
 * Stage-aware text: a grey placeholder bar at the mockup stage, real ink in
 * prod (see styles/stage.css). The text itself is always in the DOM.
 */
export function Ink({ children, o = 0, className, flap }: InkProps) {
  return (
    <span data-t data-l={flap ? "" : undefined} className={className} style={{ "--o": o }}>
      {children}
    </span>
  );
}
