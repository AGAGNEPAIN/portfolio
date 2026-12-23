import { useLanguage } from "../../i18n/LanguageContext";
import { Reveal } from "../common/Reveal/Reveal";
import styles from "./IntroSection.module.css";

/**
 * The pitch, set large. Each word is its own span so that, where the browser
 * supports scroll-linked animation, the text inks in line by line as it is read.
 */
export function IntroSection() {
  const { t } = useLanguage();
  const words = t.heroPitch.split(" ");

  return (
    <section className={styles.section} data-theme="light">
      <div className={styles.inner}>
        <Reveal as="ul" className={styles.facts}>
          <li>{t.heroSince}</li>
          <li>{t.heroLangs}</li>
        </Reveal>
        <p className={styles.pitch}>
          {words.map((word, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: words repeat within the sentence and never reorder.
            <span key={i} className={styles.word}>
              {word}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
