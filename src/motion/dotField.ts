const GAP = 30;
const REACH = 190;
const PUSH = 16;
const FAR_AWAY = -99999;
/** Soft background dots: a 1x backing store is enough and four times cheaper to fill on Retina. */
const MAX_PIXEL_RATIO = 1;
const TAU = Math.PI * 2;

export interface DotField {
  resize(): void;
  /** Pointer position in canvas pixels (CSS px); call `release` when it leaves. */
  point(x: number, y: number): void;
  release(): void;
  render(timeMs: number): void;
}

/**
 * A grid of dots (the sketch paper's grid, carried into prod) that breathes
 * with a slow diagonal wave; around the pointer the dots swell, turn coral
 * and get pushed aside. Plain 2D canvas, a few thousand dots at most.
 */
export function createDotField(
  canvas: HTMLCanvasElement,
  colours: { rest: string; hot: string },
): DotField | null {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  let width = 0;
  let height = 0;
  let pointerX = FAR_AWAY;
  let pointerY = FAR_AWAY;

  return {
    resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    },
    point(x, y) {
      pointerX = x;
      pointerY = y;
    },
    release() {
      pointerX = FAR_AWAY;
      pointerY = FAR_AWAY;
    },
    render(timeMs) {
      ctx.clearRect(0, 0, width, height);
      const phase = timeMs * 0.0011;
      for (let y = GAP / 2; y < height; y += GAP) {
        for (let x = GAP / 2; x < width; x += GAP) {
          const dx = x - pointerX;
          const dy = y - pointerY;
          const distance = Math.hypot(dx, dy);
          const wave = 0.5 + 0.5 * Math.sin(x * 0.011 + y * 0.019 - phase);
          if (distance >= REACH) {
            ctx.globalAlpha = 0.07 + wave * 0.13;
            ctx.fillStyle = colours.rest;
            const size = 1.6 + wave * 1.2;
            ctx.fillRect(x - size / 2, y - size / 2, size, size);
            continue;
          }
          const near = (1 - distance / REACH) ** 2;
          const shove = distance > 0 ? (near * PUSH) / distance : 0;
          ctx.globalAlpha = Math.min(1, 0.2 + near * 0.9);
          ctx.fillStyle = near > 0.12 ? colours.hot : colours.rest;
          ctx.beginPath();
          ctx.arc(x + dx * shove, y + dy * shove, 1 + near * 3.4, 0, TAU);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    },
  };
}
