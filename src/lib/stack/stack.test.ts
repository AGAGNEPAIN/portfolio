import { describe, expect, it } from "vitest";
import type { SkillLevel, StackGroup, StackGroupKey } from "../../i18n/types";
import { LEVEL_STEPS, LEVEL_STEP_COUNT, getStackGroups } from "./stack";

const groupLabels: Record<StackGroupKey, string> = {
  frontend: "Frontend",
  backend: "Backend",
  monitoring: "Monitoring",
  ai: "IA",
};

const levelLabels: Record<SkillLevel, string> = {
  expert: "Expert",
  advanced: "Avancé",
  solid: "Solide",
};

const groups: StackGroup[] = [
  {
    key: "frontend",
    items: [
      { name: "TypeScript", level: "expert" },
      { name: "Vue", level: "advanced" },
    ],
  },
  { key: "backend", items: [{ name: "GCP", level: "solid" }] },
];

describe("getStackGroups", () => {
  it("keeps group order and resolves group labels", () => {
    const result = getStackGroups(groups, groupLabels, levelLabels);
    expect(result.map((g) => [g.key, g.label])).toEqual([
      ["frontend", "Frontend"],
      ["backend", "Backend"],
    ]);
  });

  it("resolves the level label and meter steps per item", () => {
    const [frontend, backend] = getStackGroups(groups, groupLabels, levelLabels);
    expect(frontend.items).toEqual([
      { name: "TypeScript", levelLabel: "Expert", steps: 3 },
      { name: "Vue", levelLabel: "Avancé", steps: 2 },
    ]);
    expect(backend.items[0]).toEqual({ name: "GCP", levelLabel: "Solide", steps: 1 });
  });

  it("never asks for more steps than the meter has", () => {
    for (const steps of Object.values(LEVEL_STEPS)) {
      expect(steps).toBeGreaterThan(0);
      expect(steps).toBeLessThanOrEqual(LEVEL_STEP_COUNT);
    }
  });

  it("returns an empty array for no groups", () => {
    expect(getStackGroups([], groupLabels, levelLabels)).toEqual([]);
  });
});
