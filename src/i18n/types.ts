import type { StageStop } from "../stage/stage";

export type Lang = "fr" | "en";

export type SkillLevel = "expert" | "advanced" | "solid";

export type StackGroupKey = "frontend" | "backend" | "monitoring" | "ai";

export interface SkillItem {
  name: string;
  level: SkillLevel;
}

export interface StackGroup {
  key: StackGroupKey;
  items: SkillItem[];
}

export interface ExperiencePoint {
  label: string;
  text: string;
}

export interface Experience {
  index: string;
  company: string;
  role: string;
  place: string;
  period: string;
  summary: string;
  points: ExperiencePoint[];
  /** Technologies used in the role, as listed on the CV. */
  tags: string[];
}

/** Handwritten annotations shown only at the "idea" stage of the build. */
export interface SketchNotes {
  name: string;
  portrait: string;
  pitch: string;
  facts: string;
  tech: string;
  experience: string;
  stack: string;
  contact: string;
  postHero: string;
  postHeroBis: string;
  postExperiences: string;
  postStack: string;
  postContact: string;
}

export interface Translation {
  heroRole: string;
  heroTag: string;
  heroAvail: string;
  heroSince: string;
  heroLangs: string;
  heroPitch: string;
  expTitle: string;
  stackTitle: string;
  contactLabel: string;
  contactTitle: string;
  contactSub: string;
  contactAvail: string;
  contactReply: string;
  cvLabel: string;
  copyLabel: string;
  copiedLabel: string;
  localLabel: string;
  footerNote: string;
  navContact: string;
  navTop: string;
  stageAria: string;
  stageHint: string;
  stageLabels: Record<StageStop, string>;
  notes: SketchNotes;
  groupLabels: Record<StackGroupKey, string>;
  levelLabels: Record<SkillLevel, string>;
  experiences: Experience[];
}
