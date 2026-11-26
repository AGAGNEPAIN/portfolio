import { describe, expect, it } from "vitest";
import { clampStage, nearestStopIndex, ratioFromPointer, stageFromRatio, stopAt } from "./stage";

describe("stage", () => {
  it("clamps a stage value to 0..2", () => {
    expect(clampStage(-1)).toBe(0);
    expect(clampStage(1.3)).toBe(1.3);
    expect(clampStage(9)).toBe(2);
  });

  it("falls back to prod for a NaN stage", () => {
    expect(clampStage(Number.NaN)).toBe(2);
  });

  it("finds the nearest stop", () => {
    expect(nearestStopIndex(0.49)).toBe(0);
    expect(nearestStopIndex(0.5)).toBe(1);
    expect(nearestStopIndex(1.6)).toBe(2);
    expect(stopAt(0.2)).toBe("idea");
    expect(stopAt(1)).toBe("mock");
    expect(stopAt(2)).toBe("prod");
  });

  it("maps a track ratio to a stage", () => {
    expect(stageFromRatio(0)).toBe(0);
    expect(stageFromRatio(0.5)).toBe(1);
    expect(stageFromRatio(1)).toBe(2);
  });

  it("turns a pointer position into a clamped ratio", () => {
    expect(ratioFromPointer(150, 100, 200)).toBe(0.25);
    expect(ratioFromPointer(0, 100, 200)).toBe(0);
    expect(ratioFromPointer(999, 100, 200)).toBe(1);
    expect(ratioFromPointer(150, 100, 0)).toBe(0);
  });
});
