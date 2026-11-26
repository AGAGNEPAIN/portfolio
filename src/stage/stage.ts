export const STAGE_MIN = 0;
export const STAGE_MAX = 2;

export const STAGE_STOPS = ["idea", "mock", "prod"] as const;
export type StageStop = (typeof STAGE_STOPS)[number];

export function clampStage(value: number): number {
  if (Number.isNaN(value)) return STAGE_MAX;
  return Math.min(STAGE_MAX, Math.max(STAGE_MIN, value));
}

/** Index (0..2) of the stop closest to a continuous stage value. */
export function nearestStopIndex(value: number): number {
  return Math.round(clampStage(value));
}

export function stopAt(value: number): StageStop {
  return STAGE_STOPS[nearestStopIndex(value)];
}

/** Maps a 0..1 position along the scrubber track to a stage value. */
export function stageFromRatio(ratio: number): number {
  return clampStage(ratio * STAGE_MAX);
}

/** Pointer x → 0..1 ratio along a track, clamped to its ends. */
export function ratioFromPointer(clientX: number, trackLeft: number, trackWidth: number): number {
  if (trackWidth <= 0) return 0;
  return Math.min(1, Math.max(0, (clientX - trackLeft) / trackWidth));
}
