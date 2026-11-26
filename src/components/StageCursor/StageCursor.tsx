import { useEffect, useRef, useState } from "preact/hooks";
import { FINE_POINTER_QUERY } from "../../lib/constants/constants";
import { createPencilTrail } from "../../motion/pencilTrail";
import { STAGE_STOPS } from "../../stage/stage";
import { useStageStop } from "../../stage/useStageStop";
import styles from "./StageCursor.module.css";

/** Elements the cursor reacts to by opening into a ring. */
const INTERACTIVE = "a, button, [role='slider'], [data-postit]";
const DRAGGABLE = "[role='slider'], [data-postit]";
const IDEA = 0;
const RING_EASE = 0.17;
/** Lag (px) at which the ring is fully stretched. */
const RING_STRETCH_PX = 160;
const RING_MAX_STRETCH = 0.55;

/**
 * Custom cursor that changes tool with the build stage: a pencil that leaves
 * a fading line on the sketch, a crosshair with live coordinates on the
 * mockup, and a dot that opens into a ring over anything clickable in prod.
 * Mouse-like pointers only; touch devices keep their native behaviour.
 */
export function StageCursor() {
  const stop = useStageStop();
  const stopRef = useRef(stop);
  stopRef.current = stop;

  const [enabled, setEnabled] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const coordsRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    setEnabled(window.matchMedia(FINE_POINTER_QUERY).matches);
  }, []);

  useEffect(() => {
    const cursor = cursorRef.current;
    const canvas = canvasRef.current;
    if (!enabled || !cursor || !canvas) return;

    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const trail = reducedMotion ? null : createPencilTrail(canvas);
    root.dataset.cursor = "";

    let x = 0;
    let y = 0;
    let ringX = 0;
    let ringY = 0;
    let frame = 0;

    const paint = () => {
      frame = 0;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (coordsRef.current) coordsRef.current.textContent = `${Math.round(x)}, ${Math.round(y)}`;

      // The ring trails the dot and stretches along its direction of travel.
      const ring = ringRef.current;
      if (!ring || reducedMotion) return;
      const dx = x - ringX;
      const dy = y - ringY;
      ringX += dx * RING_EASE;
      ringY += dy * RING_EASE;
      const stretch = Math.min(Math.hypot(dx, dy) / RING_STRETCH_PX, RING_MAX_STRETCH);
      const angle = Math.atan2(dy, dx);
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) rotate(${angle}rad) scale(${1 + stretch}, ${1 - stretch * 0.45})`;
      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) frame = requestAnimationFrame(paint);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      x = e.clientX;
      y = e.clientY;
      if (!("visible" in cursor.dataset)) {
        // Coming back on screen: the ring starts under the pointer, not where it left.
        ringX = x;
        ringY = y;
      }
      cursor.dataset.visible = "";
      const target = e.target instanceof Element ? e.target : null;
      cursor.toggleAttribute("data-hover", Boolean(target?.closest(INTERACTIVE)));
      cursor.toggleAttribute("data-drag", Boolean(target?.closest(DRAGGABLE)));
      if (stopRef.current === IDEA) trail?.add(x, y);
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onDown = () => cursor.toggleAttribute("data-press", true);
    const onUp = () => cursor.toggleAttribute("data-press", false);
    const onLeave = () => delete cursor.dataset.visible;

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    root.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      trail?.destroy();
      delete root.dataset.cursor;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className={styles.layer} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.trail} />
      <span ref={ringRef} className={styles.ring} />
      <div ref={cursorRef} className={styles.cursor} data-mode={STAGE_STOPS[stop]}>
        <svg className={styles.pencil} viewBox="0 0 32 32" aria-hidden="true">
          <path
            className={styles.pencilBody}
            d="M3 29l2.2-8.2L21.6 4.4a3 3 0 0 1 4.2 0l1.8 1.8a3 3 0 0 1 0 4.2L11.2 26.8z"
          />
          <path className={styles.pencilLine} d="M5.2 20.8l6 6M19 7l6 6" />
          <path className={styles.pencilTip} d="M3 29l1.1-4.1 3 3z" />
        </svg>
        <span className={styles.cross}>
          <span ref={coordsRef} className={styles.coords} />
        </span>
        <span className={styles.dot}>
          <svg className={styles.arrows} viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </span>
      </div>
    </div>
  );
}
