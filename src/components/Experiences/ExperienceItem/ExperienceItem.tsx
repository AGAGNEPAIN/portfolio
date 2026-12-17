import type { Experience } from "../../../i18n/types";
import { Ink } from "../../common/Ink/Ink";
import { InkLetters } from "../../common/InkLetters/InkLetters";
import { InkWords } from "../../common/InkWords/InkWords";
import { ScrambleText } from "../../common/ScrambleText/ScrambleText";
import styles from "./ExperienceItem.module.css";

interface ExperienceItemProps {
  experience: Experience;
  /** Handwritten label shown at the idea stage. */
  note: string;
}

/**
 * One job as a product sheet: period and place on the side, company, role,
 * summary and highlight points. Arrives as a mockup and ships as it scrolls in.
 */
export function ExperienceItem({ experience, note }: ExperienceItemProps) {
  return (
    <article className={styles.item} data-ship data-stage-scope>
      <div className={styles.aside}>
        <p className={styles.period}>
          <Ink>
            <ScrambleText text={experience.period} />
          </Ink>
        </p>
        <p className={styles.place}>
          <Ink o={0.06}>
            <ScrambleText text={experience.place} />
          </Ink>
        </p>
        <span className={styles.progress} data-progress aria-hidden="true" />
      </div>

      <div className={styles.main} data-b={note} data-lines>
        <h3 className={styles.company} data-vel="skew">
          <InkLetters text={experience.company} o={0.02} />
        </h3>
        <p className={styles.role}>
          <Ink o={0.1}>
            <ScrambleText text={experience.role} />
          </Ink>
        </p>
        <p className={styles.summary}>
          <InkWords text={experience.summary} o={0.14} />
        </p>
        {experience.tags.length > 0 && (
          <ul className={styles.tags} data-o style={{ "--o": 0.18 }}>
            {experience.tags.map((tag) => (
              <li key={tag} className={styles.tag}>
                {tag}
              </li>
            ))}
          </ul>
        )}
        {experience.points.length > 0 && (
          <div className={styles.points}>
            {experience.points.map((point, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: static per-experience list, order never changes; point.label/text are translated and unstable across languages.
              <div key={i} className={styles.point} data-o style={{ "--o": 0.2 + i * 0.07 }}>
                <h4 className={styles.pointLabel}>
                  <Ink o={0.2 + i * 0.07}>
                    <ScrambleText text={point.label} />
                  </Ink>
                </h4>
                <p className={styles.pointText}>
                  <Ink o={0.24 + i * 0.07}>
                    <ScrambleText text={point.text} />
                  </Ink>
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
