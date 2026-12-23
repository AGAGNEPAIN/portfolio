import { useLanguage } from "../../../i18n/LanguageContext";
import { Reveal } from "../../common/Reveal/Reveal";
import { ExperienceItem } from "../ExperienceItem/ExperienceItem";
import styles from "./ExperiencesSection.module.css";

/** Career history, most recent role first. */
export function ExperiencesSection() {
  const { t } = useLanguage();

  return (
    <section id="experiences" className={styles.section} data-theme="light">
      <div className={styles.inner}>
        <Reveal as="h2" variant="mask" className={styles.title}>
          {t.expTitle}
        </Reveal>
        {t.experiences.map((experience) => (
          <ExperienceItem key={experience.company} experience={experience} />
        ))}
      </div>
    </section>
  );
}
