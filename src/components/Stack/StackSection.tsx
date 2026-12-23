import { useLanguage } from "../../i18n/LanguageContext";
import { STACK_GROUPS } from "../../i18n/content";
import { Reveal } from "../common/Reveal/Reveal";
import { SkillList } from "../common/SkillList/SkillList";
import styles from "./StackSection.module.css";

const GROUP_STAGGER_MS = 120;
/** The stack, grouped by layer with the AI tooling first, each skill with its level. */
export function StackSection() {
  const { t } = useLanguage();

  return (
    <section id="stack" className={styles.section} data-theme="light">
      <div className={styles.inner}>
        <Reveal as="span" variant="rule" className={styles.rule} />
        <Reveal as="h2" variant="mask" className={styles.title}>
          {t.stackTitle}
        </Reveal>
        <div className={styles.groups}>
          {STACK_GROUPS.map((group, i) => (
            <Reveal key={group.key} delay={i * GROUP_STAGGER_MS}>
              <h3 className={styles.groupTitle}>{t.groupLabels[group.key]}</h3>
              <SkillList items={group.items} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
