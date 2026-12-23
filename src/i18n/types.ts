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
  company: string;
  role: string;
  place: string;
  period: string;
  summary: string;
  points: ExperiencePoint[];
  /** Technologies used in the role, as listed on the CV. */
  tags: string[];
}

export interface Translation {
  /** Each entry is one line of the hero title, so line breaks never depend on the column width. */
  heroDevLines: string[];
  heroDevSub: string;
  heroAiLines: string[];
  heroAiSub: string;
  available: string;
  heroSince: string;
  heroLangs: string;
  heroPitch: string;
  navLabel: string;
  navCv: string;
  menuOpen: string;
  menuClose: string;
  expTitle: string;
  stackTitle: string;
  contactTitle: string;
  contactSub: string;
  contactReply: string;
  cvLabel: string;
  copyLabel: string;
  copiedLabel: string;
  localLabel: string;
  footerNote: string;
  backToTop: string;
  groupLabels: Record<StackGroupKey, string>;
  levelLabels: Record<SkillLevel, string>;
  experiences: Experience[];
}
