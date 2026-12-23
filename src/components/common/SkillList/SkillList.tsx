import { useLanguage } from "../../../i18n/LanguageContext";
import type { SkillItem, SkillLevel } from "../../../i18n/types";
import { Reveal } from "../Reveal/Reveal";
import styles from "./SkillList.module.css";

/** How far each level fills its row's baseline. Ordinal, not a measurement. */
const LEVEL_FILL: Record<SkillLevel, number> = {
  expert: 100,
  advanced: 72,
  solid: 46,
};

interface SkillListProps {
  items: SkillItem[];
}

/** Skills with their level; each row's baseline fills to its level as the list scrolls in. */
export function SkillList({ items }: SkillListProps) {
  const { t } = useLanguage();

  return (
    <ul className={styles.list}>
      {items.map((item, i) => (
        <li key={item.name} className={styles.row}>
          <span className={styles.name}>{item.name}</span>
          <span className={styles.level}>{t.levelLabels[item.level]}</span>
          <span className={styles.track} aria-hidden="true">
            <Reveal
              as="span"
              variant="grow"
              delay={i * 90}
              className={styles.fill}
              style={{ width: `${LEVEL_FILL[item.level]}%` }}
            />
          </span>
        </li>
      ))}
    </ul>
  );
}
