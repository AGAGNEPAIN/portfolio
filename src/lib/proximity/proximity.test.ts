import { describe, expect, it } from "vitest";
import { blend, proximity, rowBreaks } from "./proximity";

describe("proximity", () => {
  it("is 1 under the pointer and 0 at or beyond the radius", () => {
    expect(proximity(0, 100)).toBe(1);
    expect(proximity(100, 100)).toBe(0);
    expect(proximity(250, 100)).toBe(0);
  });

  it("eases smoothly in between", () => {
    expect(proximity(50, 100)).toBe(0.5);
    expect(proximity(25, 100)).toBeGreaterThan(proximity(75, 100));
  });

  it("treats distance as unsigned and guards a zero radius", () => {
    expect(proximity(-50, 100)).toBe(proximity(50, 100));
    expect(proximity(10, 0)).toBe(0);
  });
});

describe("blend", () => {
  it("interpolates between rest and peak", () => {
    expect(blend(240, 800, 0)).toBe(240);
    expect(blend(240, 800, 1)).toBe(800);
    expect(blend(75, 100, 0.5)).toBe(87.5);
  });
});

describe("rowBreaks", () => {
  it("returns the indexes that start a new row", () => {
    expect(rowBreaks([0, 0, 120, 120, 240])).toEqual([2, 4]);
  });

  it("ignores sub-pixel differences within a row", () => {
    expect(rowBreaks([0, 1, 0.5, 120])).toEqual([3]);
  });

  it("returns no break for a single row or an empty list", () => {
    expect(rowBreaks([10, 10, 10])).toEqual([]);
    expect(rowBreaks([])).toEqual([]);
  });
});
