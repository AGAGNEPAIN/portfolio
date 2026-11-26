import type { RefObject } from "preact";
import { useEffect } from "preact/hooks";
import { FINE_POINTER_QUERY } from "../../lib/constants/constants";

const EASE = 0.12;
const REST_EPSILON = 0.001;

/**
 * Publishes the pointer position over `ref` as two eased CSS variables,
 * `--mx` and `--my` (-1..1 from the element's centre), for CSS-only parallax.
 * Runs outside Preact's render cycle; no-ops on touch and reduced motion.
 */
export function usePointerParallax(ref: RefObject<HTMLElement>): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia(FINE_POINTER_QUERY).matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let frame = 0;

    const tick = () => {
      x += (targetX - x) * EASE;
      y += (targetY - y) * EASE;
      el.style.setProperty("--mx", x.toFixed(4));
      el.style.setProperty("--my", y.toFixed(4));
      const resting = Math.abs(targetX - x) < REST_EPSILON && Math.abs(targetY - y) < REST_EPSILON;
      frame = resting ? 0 : requestAnimationFrame(tick);
    };

    const aim = (nextX: number, nextY: number) => {
      targetX = nextX;
      targetY = nextY;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      aim(
        Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1)),
        Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1)),
      );
    };
    const onLeave = () => aim(0, 0);

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, [ref]);
}
