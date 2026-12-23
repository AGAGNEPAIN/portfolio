export interface Point {
  x: number;
  y: number;
}

/** Where the thread has to pass, measured on the page. All values are in page pixels. */
export interface ThreadLayout {
  /** The seam, at the hero's bottom edge. */
  start: Point;
  /** The page margin the thread travels in. */
  leftX: number;
  /** The far end of the email's underline, where the thread stops. */
  end: Point;
}

/** How far below the hero the thread leaves the seam for the left margin. */
export const SEAM_DROP = 56;

/** Corner points of the thread, in drawing order. Segments are all horizontal or vertical. */
export function threadPoints(layout: ThreadLayout): Point[] {
  const { start, leftX, end } = layout;
  const dropY = start.y + SEAM_DROP;
  return [start, { x: start.x, y: dropY }, { x: leftX, y: dropY }, { x: leftX, y: end.y }, end];
}

function distance(a: Point, b: Point): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

/** The point `length` pixels along the segment from `from` towards `to`. */
function towards(from: Point, to: Point, length: number): Point {
  const total = distance(from, to);
  if (total === 0) return from;
  const ratio = length / total;
  return { x: from.x + (to.x - from.x) * ratio, y: from.y + (to.y - from.y) * ratio };
}

const format = (value: number) => Math.round(value * 100) / 100;

/**
 * SVG path through `points` with each corner rounded to `radius`, or less when
 * the neighbouring segments are too short to fit it.
 */
export function roundedPath(points: Point[], radius: number): string {
  if (points.length < 2) return "";
  const commands = [`M${format(points[0].x)} ${format(points[0].y)}`];

  for (let i = 1; i < points.length - 1; i++) {
    const corner = points[i];
    const before = points[i - 1];
    const after = points[i + 1];
    const r = Math.min(radius, distance(before, corner) / 2, distance(corner, after) / 2);
    const entry = towards(corner, before, r);
    const exit = towards(corner, after, r);
    commands.push(
      `L${format(entry.x)} ${format(entry.y)}`,
      `Q${format(corner.x)} ${format(corner.y)} ${format(exit.x)} ${format(exit.y)}`,
    );
  }

  const last = points[points.length - 1];
  commands.push(`L${format(last.x)} ${format(last.y)}`);
  return commands.join(" ");
}

/** A sample of the drawn path: how far along it is, and where that is on the page. */
export interface PathSample extends Point {
  length: number;
}

/**
 * How much of the path to draw so that its tip is at `targetY`. The path only
 * ever goes down or sideways, so this is the last sample at or above the target:
 * a horizontal run is drawn in full as soon as the target reaches its height.
 */
export function lengthAtY(samples: PathSample[], targetY: number): number {
  let low = 0;
  let high = samples.length - 1;
  let found = 0;
  while (low <= high) {
    const mid = (low + high) >> 1;
    if (samples[mid].y <= targetY) {
      found = samples[mid].length;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return found;
}

/** Length along the path of the sample closest to `point`. */
export function lengthNearest(samples: PathSample[], point: Point): number {
  let best = 0;
  let bestDistance = Number.POSITIVE_INFINITY;
  for (const sample of samples) {
    const d = distance(sample, point);
    if (d < bestDistance) {
      bestDistance = d;
      best = sample.length;
    }
  }
  return best;
}
