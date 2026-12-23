import { describe, expect, it } from "vitest";
import { type ThreadGeometry, measureThread, sameGeometry } from "./measureThread";

const geometry: ThreadGeometry = {
  d: "M0 0 L0 10",
  width: 1000,
  height: 4000,
  nodes: [
    { x: 30, y: 900 },
    { x: 30, y: 2000 },
  ],
};

describe("sameGeometry", () => {
  it("treats two equal measures as the same drawing", () => {
    expect(sameGeometry(geometry, { ...geometry, nodes: [...geometry.nodes] })).toBe(true);
    expect(sameGeometry(null, null)).toBe(true);
  });

  it("tells apart a missing measure, a new path, a new size or a moved node", () => {
    expect(sameGeometry(geometry, null)).toBe(false);
    expect(sameGeometry(geometry, { ...geometry, d: "M0 0 L0 20" })).toBe(false);
    expect(sameGeometry(geometry, { ...geometry, height: 4100 })).toBe(false);
    expect(
      sameGeometry(geometry, { ...geometry, nodes: [geometry.nodes[0], { x: 30, y: 2100 }] }),
    ).toBe(false);
    expect(sameGeometry(geometry, { ...geometry, nodes: [geometry.nodes[0]] })).toBe(false);
  });
});

describe("measureThread", () => {
  it("returns nothing while the sections it threads through are not on the page", () => {
    const container = document.createElement("div");
    document.body.append(container);
    expect(measureThread(container)).toBeNull();
    container.remove();
  });
});
