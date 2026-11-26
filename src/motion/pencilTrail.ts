interface TrailPoint {
  x: number;
  y: number;
  time: number;
  /** First point of a new stroke: not joined to the previous one. */
  start: boolean;
}

const LIFETIME_MS = 1500;
/** A pause longer than this lifts the pencil and starts a new stroke. */
const STROKE_GAP_MS = 140;
const INK = "16, 25, 74";

export interface PencilTrail {
  add: (x: number, y: number) => void;
  clear: () => void;
  destroy: () => void;
}

/**
 * Pencil line that follows the pointer on a full-viewport canvas and fades
 * out after a moment. Returns `null` when the canvas has no 2D context.
 */
export function createPencilTrail(canvas: HTMLCanvasElement): PencilTrail | null {
  const context = canvas.getContext("2d");
  if (!context) return null;

  let points: TrailPoint[] = [];
  let frame = 0;

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(window.innerWidth * ratio);
    canvas.height = Math.round(window.innerHeight * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  };

  const draw = (now: number) => {
    frame = 0;
    points = points.filter((point) => now - point.time < LIFETIME_MS);
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    context.lineCap = "round";
    context.lineJoin = "round";
    context.lineWidth = 2.6;

    for (let i = 1; i < points.length; i++) {
      const from = points[i - 1];
      const to = points[i];
      if (to.start) continue;
      const life = 1 - (now - to.time) / LIFETIME_MS;
      context.strokeStyle = `rgba(${INK}, ${(life * 0.85).toFixed(3)})`;
      context.beginPath();
      context.moveTo(from.x, from.y);
      context.lineTo(to.x, to.y);
      context.stroke();
    }

    if (points.length > 0) frame = requestAnimationFrame(draw);
  };

  resize();
  window.addEventListener("resize", resize);

  return {
    add(x, y) {
      const now = performance.now();
      const last = points[points.length - 1];
      points.push({ x, y, time: now, start: !last || now - last.time > STROKE_GAP_MS });
      if (!frame) frame = requestAnimationFrame(draw);
    },
    clear() {
      points = [];
      if (!frame) frame = requestAnimationFrame(draw);
    },
    destroy() {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    },
  };
}
