/**
 * 0..1 influence of a pointer on something `distance` px away: 1 right under
 * it, easing smoothly to 0 at `radius`.
 */
export function proximity(distance: number, radius: number): number {
  if (radius <= 0) return 0;
  const k = Math.max(0, 1 - Math.abs(distance) / radius);
  return k * k * (3 - 2 * k);
}

/** Linear blend between a resting and a peak value. */
export function blend(rest: number, peak: number, k: number): number {
  return rest + (peak - rest) * k;
}

/** Row breaks: indexes of the items that start a new line, given each item's top offset. */
export function rowBreaks(tops: number[], tolerance = 2): number[] {
  const breaks: number[] = [];
  for (let i = 1; i < tops.length; i++) {
    if (tops[i] > tops[i - 1] + tolerance) breaks.push(i);
  }
  return breaks;
}
