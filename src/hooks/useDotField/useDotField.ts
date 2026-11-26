import type { RefObject } from "preact";
import { useEffect } from "preact/hooks";
import { createDotField } from "../../motion/dotField";

const COLOURS = { rest: "#ffffff", hot: "#ff4f3a" };

/**
 * Runs the dot field on `canvasRef` while it is on screen, fed by the pointer
 * moving over `hostRef` (the canvas itself sits behind the content).
 * Does nothing under reduced motion or without a 2D canvas.
 */
export function useDotField(
  canvasRef: RefObject<HTMLCanvasElement>,
  hostRef: RefObject<HTMLElement>,
): void {
  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const field = createDotField(canvas, COLOURS);
    if (!field) return;

    let frame = 0;
    let inView = false;
    const tick = (time: number) => {
      field.render(time);
      frame = inView ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      // The canvas may be scaled by its parent: map back to its own pixels.
      field.point(
        ((e.clientX - rect.left) / rect.width) * canvas.clientWidth,
        ((e.clientY - rect.top) / rect.height) * canvas.clientHeight,
      );
    };
    const onLeave = () => field.release();

    const visibility =
      typeof IntersectionObserver === "function"
        ? new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            if (inView && !frame) frame = requestAnimationFrame(tick);
          })
        : null;
    visibility?.observe(canvas);
    const sizing = typeof ResizeObserver === "function" ? new ResizeObserver(field.resize) : null;
    sizing?.observe(canvas);
    field.resize();

    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      visibility?.disconnect();
      sizing?.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [canvasRef, hostRef]);
}
