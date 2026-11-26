import type { RefObject } from "preact";
import { useEffect, useState } from "preact/hooks";
import { createPortraitGl } from "../../lib/portraitGl/portraitGl";
import { getStage } from "../../stage/stageStore";

const HOVER_EASE = 0.09;
const POINTER_EASE = 0.2;
const VELOCITY_EASE = 0.14;

/** Same formula as `--p` in styles/stage.css, for an element with cascade offset `o`. */
export function prodFactor(stage: number, o: number): number {
  return Math.min(1, Math.max(0, (stage - 1 - o) * 2));
}

/**
 * Drives the WebGL portrait: it resolves from big blocks as the page ships,
 * and smears and ripples under the pointer. Returns true once WebGL is
 * rendering, so the caller can hide the plain <img> underneath.
 * Stays off (returns false) without WebGL or under reduced motion.
 */
export function usePortraitGl(
  canvasRef: RefObject<HTMLCanvasElement>,
  imageRef: RefObject<HTMLImageElement>,
  cascadeOffset: number,
): boolean {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const image = imageRef.current;
    if (!canvas || !image) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let stop = () => {};
    let cancelled = false;

    const start = () => {
      if (cancelled) return;
      const portrait = createPortraitGl(canvas, image);
      if (!portrait) return;
      setActive(true);

      let frame = 0;
      let inView = true;
      let hovering = false;
      let hover = 0;
      let targetX = 0.5;
      let targetY = 0.5;
      let x = 0.5;
      let y = 0.5;
      let velocityX = 0;
      let velocityY = 0;

      const tick = (time: number) => {
        frame = 0;
        const previousX = x;
        const previousY = y;
        x += (targetX - x) * POINTER_EASE;
        y += (targetY - y) * POINTER_EASE;
        velocityX += (x - previousX - velocityX) * VELOCITY_EASE;
        velocityY += (y - previousY - velocityY) * VELOCITY_EASE;
        hover += ((hovering ? 1 : 0) - hover) * HOVER_EASE;

        portrait.render({
          resolve: prodFactor(getStage(), cascadeOffset),
          hover,
          pointerX: x,
          pointerY: y,
          velocityX,
          velocityY,
          time: time / 1000,
        });
        if (inView) frame = requestAnimationFrame(tick);
      };
      const schedule = () => {
        if (!frame) frame = requestAnimationFrame(tick);
      };

      const onMove = (e: PointerEvent) => {
        const rect = canvas.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        targetX = (e.clientX - rect.left) / rect.width;
        targetY = 1 - (e.clientY - rect.top) / rect.height;
        hovering = true;
      };
      const onLeave = () => {
        hovering = false;
      };

      const visibility =
        typeof IntersectionObserver === "function"
          ? new IntersectionObserver(([entry]) => {
              inView = entry.isIntersecting;
              if (inView) schedule();
            })
          : null;
      visibility?.observe(canvas);
      const sizing =
        typeof ResizeObserver === "function" ? new ResizeObserver(portrait.resize) : null;
      sizing?.observe(canvas);

      canvas.addEventListener("pointermove", onMove, { passive: true });
      canvas.addEventListener("pointerleave", onLeave);
      schedule();

      stop = () => {
        cancelAnimationFrame(frame);
        visibility?.disconnect();
        sizing?.disconnect();
        canvas.removeEventListener("pointermove", onMove);
        canvas.removeEventListener("pointerleave", onLeave);
        portrait.destroy();
      };
    };

    if (image.complete && image.naturalWidth > 0) start();
    else image.addEventListener("load", start, { once: true });

    return () => {
      cancelled = true;
      image.removeEventListener("load", start);
      stop();
    };
  }, [canvasRef, imageRef, cascadeOffset]);

  return active;
}
