import { describe, expect, it } from "vitest";
import { prodFactor } from "./usePortraitGl";

describe("prodFactor", () => {
  it("stays 0 until the mockup stage is passed, then reaches 1 at prod", () => {
    expect(prodFactor(0, 0)).toBe(0);
    expect(prodFactor(1, 0)).toBe(0);
    expect(prodFactor(1.25, 0)).toBe(0.5);
    expect(prodFactor(1.5, 0)).toBe(1);
    expect(prodFactor(2, 0)).toBe(1);
  });

  it("starts later for a higher cascade offset", () => {
    expect(prodFactor(1.28, 0.28)).toBe(0);
    expect(prodFactor(1.53, 0.28)).toBeCloseTo(0.5);
    expect(prodFactor(2, 0.28)).toBe(1);
  });
});
