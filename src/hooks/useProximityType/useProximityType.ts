import type { RefObject } from "preact";
import { useEffect, useRef } from "preact/hooks";
import { FINE_POINTER_QUERY } from "../../lib/constants/constants";
import { blend, proximity } from "../../lib/proximity/proximity";

export interface TypeAxes {
  wght: number;
  wdth: number;
}

const EASE = 0.16;
const SETTLED = 0.002;
/** Default pointer reach, in multiples of the font size. */
const REACH_EM = 2.6;
const FAR_AWAY = -99999;
/** Distinct weight/width instances between rest and peak. */
const TYPE_STEPS = 28;
/** On touch screens, letters swell as they cross this fraction of the viewport height. */
const TOUCH_FOCUS_LINE = 0.5;

interface ProximityOptions {
  /** Pointer reach, in multiples of the container's font size. */
  reachEm?: number;
  /** Fixed pointer reach in pixels; wins over `reachEm`. */
  reachPx?: number;
  /** Without a mouse, swell the row crossing mid-screen instead (default true). */
  touch?: boolean;
  /** Which descendants count as letters (default `[data-letter]`). */
  selector?: string;
}

/**
 * Tracks how close the pointer is to every letter inside `ref` and
 * hands each letter its eased level (0 far, 1 under the pointer) through
 * `apply`. On touch screens there is no pointer: the row crossing the middle
 * of the viewport swells instead, with a slow wave running along it.
 * Runs outside Preact's render cycle; does nothing under reduced motion.
 */
export function useProximityLevels(
  ref: RefObject<HTMLElement>,
  apply: (letter: HTMLElement, level: number) => void,
  { reachEm = REACH_EM, reachPx, touch = true, selector = "[data-letter]" }: ProximityOptions = {},
): void {
  const applyRef = useRef(apply);
  applyRef.current = apply;

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const hasPointer = window.matchMedia(FINE_POINTER_QUERY).matches;
    if (!hasPointer && !touch) return;

    let letters: HTMLElement[] = [];
    let levels = new Float32Array(0);
    let pointerX = FAR_AWAY;
    let pointerY = FAR_AWAY;
    let frame = 0;
    let inView = true;

    let skip = false;
    const tick = (time: number) => {
      frame = 0;
      // The touch wave is slow: every other frame is plenty, and halves the layout work.
      if (!hasPointer) {
        skip = !skip;
        if (skip) {
          schedule();
          return;
        }
      }
      const found = container.querySelectorAll<HTMLElement>(selector);
      if (found.length !== letters.length || found[0] !== letters[0]) {
        letters = Array.from(found);
        levels = new Float32Array(letters.length);
      }
      const reach = reachPx ?? Number.parseFloat(getComputedStyle(container).fontSize) * reachEm;
      const focusLine = window.innerHeight * TOUCH_FOCUS_LINE;

      // Read every position first, then write, so layout is computed once per frame.
      const targets = letters.map((letter) => {
        const rect = letter.getBoundingClientRect();
        const centreX = rect.left + rect.width / 2;
        const centreY = rect.top + rect.height / 2;
        if (hasPointer) return proximity(Math.hypot(pointerX - centreX, pointerY - centreY), reach);
        // Touch: the row crossing the focus line swells, with a wave running along it.
        const wave = 0.6 + 0.4 * Math.sin(time * 0.0022 - centreX * 0.018);
        return proximity(focusLine - centreY, reach) * wave;
      });

      let moving = false;
      for (let i = 0; i < letters.length; i++) {
        const next = levels[i] + (targets[i] - levels[i]) * EASE;
        if (Math.abs(next - levels[i]) < SETTLED / 4) continue;
        if (Math.abs(targets[i] - next) > SETTLED) moving = true;
        levels[i] = next;
        applyRef.current(letters[i], next);
      }

      if (inView && (moving || !hasPointer)) schedule();
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (inView) schedule();
    };
    const onLeave = () => {
      pointerX = FAR_AWAY;
      pointerY = FAR_AWAY;
      schedule();
    };
    const onScroll = () => {
      if (inView) schedule();
    };

    const observer =
      typeof IntersectionObserver === "function"
        ? new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            if (inView) schedule();
          })
        : null;
    observer?.observe(container);

    if (hasPointer) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [ref, reachEm, reachPx, touch, selector]);
}

/**
 * Kinetic variable-font type: every `[data-letter]` inside `ref` swells from
 * `rest` to `peak` (weight and width axes) the closer the pointer gets.
 */
export function useProximityType(
  ref: RefObject<HTMLElement>,
  rest: TypeAxes,
  peak: TypeAxes,
): void {
  useProximityLevels(ref, (letter, level) => {
    // Snapped to a fixed set of font instances: each one is shaped and rasterised
    // once, then served from the glyph cache instead of being redrawn every frame.
    const step = Math.round(level * TYPE_STEPS);
    if (letter.dataset.step === String(step)) return;
    letter.dataset.step = String(step);
    const snapped = step / TYPE_STEPS;
    letter.style.fontVariationSettings = `"wght" ${Math.round(blend(rest.wght, peak.wght, snapped))}, "wdth" ${blend(rest.wdth, peak.wdth, snapped).toFixed(1)}`;
  });
}
