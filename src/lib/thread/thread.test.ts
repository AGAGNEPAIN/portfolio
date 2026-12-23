import { describe, expect, it } from "vitest";
import {
  type PathSample,
  SEAM_DROP,
  type ThreadLayout,
  lengthAtY,
  lengthNearest,
  roundedPath,
  threadPoints,
} from "./thread";

const base: ThreadLayout = {
  start: { x: 500, y: 800 },
  leftX: 30,
  end: { x: 900, y: 5000 },
};

describe("threadPoints", () => {
  it("leaves the seam, runs down the left margin and ends under the email", () => {
    expect(threadPoints(base)).toEqual([
      { x: 500, y: 800 },
      { x: 500, y: 800 + SEAM_DROP },
      { x: 30, y: 800 + SEAM_DROP },
      { x: 30, y: 5000 },
      { x: 900, y: 5000 },
    ]);
  });

  it("only uses horizontal and vertical segments", () => {
    const points = threadPoints(base);
    for (let i = 1; i < points.length; i++) {
      const sameX = points[i].x === points[i - 1].x;
      const sameY = points[i].y === points[i - 1].y;
      expect(sameX || sameY).toBe(true);
    }
  });
});

describe("roundedPath", () => {
  it("returns an empty path for fewer than two points", () => {
    expect(roundedPath([{ x: 0, y: 0 }], 10)).toBe("");
  });

  it("draws a straight line between two points", () => {
    expect(
      roundedPath(
        [
          { x: 0, y: 0 },
          { x: 0, y: 100 },
        ],
        10,
      ),
    ).toBe("M0 0 L0 100");
  });

  it("rounds a corner with a curve that starts and ends one radius away from it", () => {
    const d = roundedPath(
      [
        { x: 0, y: 0 },
        { x: 0, y: 100 },
        { x: 100, y: 100 },
      ],
      10,
    );
    expect(d).toBe("M0 0 L0 90 Q0 100 10 100 L100 100");
  });

  it("shrinks the radius when a segment is too short for it", () => {
    const d = roundedPath(
      [
        { x: 0, y: 0 },
        { x: 0, y: 8 },
        { x: 100, y: 8 },
      ],
      10,
    );
    expect(d).toBe("M0 0 L0 4 Q0 8 4 8 L100 8");
  });
});

describe("lengthAtY / lengthNearest", () => {
  // Down 100, right 100 (a horizontal run at y=100), down 100.
  const samples: PathSample[] = [
    { length: 0, x: 0, y: 0 },
    { length: 50, x: 0, y: 50 },
    { length: 100, x: 0, y: 100 },
    { length: 150, x: 50, y: 100 },
    { length: 200, x: 100, y: 100 },
    { length: 250, x: 100, y: 150 },
    { length: 300, x: 100, y: 200 },
  ];

  it("draws nothing above the path and everything below it", () => {
    expect(lengthAtY(samples, -10)).toBe(0);
    expect(lengthAtY(samples, 999)).toBe(300);
  });

  it("follows the target down a vertical run", () => {
    expect(lengthAtY(samples, 60)).toBe(50);
  });

  it("draws a horizontal run in full once the target reaches it", () => {
    expect(lengthAtY(samples, 100)).toBe(200);
  });

  it("finds the length of the sample closest to a point", () => {
    expect(lengthNearest(samples, { x: 52, y: 98 })).toBe(150);
    expect(lengthNearest(samples, { x: 100, y: 190 })).toBe(300);
  });
});
