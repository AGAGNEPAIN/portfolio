import { useLanguage } from "../../../i18n/LanguageContext";
import { PostIt } from "../../Sketch/PostIt";
import { InkLetters } from "../../common/InkLetters/InkLetters";
import { ExperienceItem } from "../ExperienceItem/ExperienceItem";
import styles from "./ExperiencesSection.module.css";

/** Career history: one "product sheet" per job, most recent first. */
export function ExperiencesSection() {
  const { t } = useLanguage();

  return (
    <section id="experiences" className={styles.section}>
      <h2 className={styles.title} data-ship data-stage-scope data-vel="skew">
        <InkLetters text={t.expTitle} step={0.04} />
      </h2>
      <div className={styles.list}>
        {t.experiences.map((experience) => (
          <ExperienceItem
            key={experience.index}
            experience={experience}
            note={t.notes.experience}
          />
        ))}
      </div>
      <PostIt text={t.notes.postExperiences} tilt={5} className={styles.post} scope />
    </section>
  );
}
