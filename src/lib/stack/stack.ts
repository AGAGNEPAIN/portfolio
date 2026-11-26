import type { SkillLevel, StackGroup, StackGroupKey } from "../../i18n/types";

export interface StackItemInfo {
  name: string;
  levelLabel: string;
  /** Filled segments of the 3-step level meter. */
  steps: number;
}

export interface StackGroupInfo {
  key: StackGroupKey;
  label: string;
  items: StackItemInfo[];
}

export const LEVEL_STEPS: Record<SkillLevel, number> = {
  expert: 3,
  advanced: 2,
  solid: 1,
};

export const LEVEL_STEP_COUNT = 3;

export function getStackGroups(
  groups: StackGroup[],
  groupLabels: Record<StackGroupKey, string>,
  levelLabels: Record<SkillLevel, string>,
): StackGroupInfo[] {
  return groups.map((group) => ({
    key: group.key,
    label: groupLabels[group.key],
    items: group.items.map((item) => ({
      name: item.name,
      levelLabel: levelLabels[item.level],
      steps: LEVEL_STEPS[item.level],
    })),
  }));
}
