import type { Experience } from "../../../i18n/types";
import { Reveal } from "../../common/Reveal/Reveal";
import styles from "./ExperienceItem.module.css";

const POINT_STAGGER_MS = 70;

interface ExperienceItemProps {
  experience: Experience;
}

/**
 * One role: when and where in a side column that stays in view while the
 * details scroll past, then the company, role, summary, highlights and stack.
 */
export function ExperienceItem({ experience }: ExperienceItemProps) {
  return (
    <article className={styles.item}>
      <Reveal as="span" variant="rule" className={styles.rule} />
      <Reveal className={styles.when}>
        <p className={styles.period}>{experience.period}</p>
        <p className={styles.place}>{experience.place}</p>
      </Reveal>
      <div className={styles.body}>
        <Reveal as="h3" variant="mask" className={styles.company}>
          {experience.company}
        </Reveal>
        <Reveal delay={100}>
          <p className={styles.role}>{experience.role}</p>
          <p className={styles.summary}>{experience.summary}</p>
        </Reveal>
        {experience.points.length > 0 && (
          <ul className={styles.points}>
            {experience.points.map((point, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: static per-experience list, order never changes; point.label/text are translated and unstable across languages.
              <Reveal as="li" key={i} delay={(i % 2) * POINT_STAGGER_MS} className={styles.point}>
                <h4 className={styles.pointLabel}>{point.label}</h4>
                <p className={styles.pointText}>{point.text}</p>
              </Reveal>
            ))}
          </ul>
        )}
        {experience.tags.length > 0 && (
          <Reveal as="ul" className={styles.tags}>
            {experience.tags.map((tag) => (
              <li key={tag} className={styles.tag}>
                {tag}
              </li>
            ))}
          </Reveal>
        )}
      </div>
    </article>
  );
}
