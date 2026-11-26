import type { RefObject } from "preact";
import { useEffect } from "preact/hooks";
import { FINE_POINTER_QUERY } from "../../lib/constants/constants";
import { MAGNETIC_RESET, computeMagneticStyle } from "../../lib/magnetic/magnetic";

/**
 * Imperative pointer-follow "magnetic" pull for the
 * `[data-tile]` cards inside `gridRef`. Runs outside Preact's render cycle
 * (direct style mutation) since it needs to track every pointer move at
 * frame rate without re-rendering the whole grid. No-ops on touch/coarse
 * pointers, where a hover-following field doesn't make sense.
 */
export function useStackTileInteractions(gridRef: RefObject<HTMLElement>): void {
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    if (!window.matchMedia(FINE_POINTER_QUERY).matches) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>("[data-tile]"));

    const applyReset = (card: HTMLElement) => {
      card.style.transform = MAGNETIC_RESET.transform;
      card.style.boxShadow = MAGNETIC_RESET.boxShadow;
      card.style.zIndex = MAGNETIC_RESET.zIndex;
    };

    const onMove = (e: PointerEvent) => {
      for (const card of cards) {
        const style = computeMagneticStyle(card.getBoundingClientRect(), e.clientX, e.clientY);
        if (style) {
          card.style.transform = style.transform;
          card.style.boxShadow = style.boxShadow;
          card.style.zIndex = style.zIndex;
        } else {
          applyReset(card);
        }
      }
    };

    const onLeave = () => {
      for (const card of cards) applyReset(card);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, [gridRef]);
}
