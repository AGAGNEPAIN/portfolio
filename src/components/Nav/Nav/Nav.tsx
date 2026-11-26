import { useLanguage } from "../../../i18n/LanguageContext";
import { AvailabilityDot } from "../../common/AvailabilityDot/AvailabilityDot";
import { AgMark } from "../../icons/AgMark/AgMark";
import { LanguageSwitch } from "../LanguageSwitch/LanguageSwitch";
import styles from "./Nav.module.css";

/** Floating site header: logo on the left, language switch and contact button on the right. */
export function Nav() {
  const { t } = useLanguage();

  return (
    <nav className={styles.nav} data-stage-scope>
      <a
        href="#top"
        className={styles.logo}
        aria-label={t.navTop}
        data-magnet="0.25"
        data-page-progress
      >
        <AgMark />
        <span className={styles.badge}>
          <AvailabilityDot size={7} />
        </span>
      </a>

      <div className={styles.right}>
        <LanguageSwitch />
        <a href="#contact" className={styles.contact} data-magnet="0.3">
          {t.navContact}
        </a>
      </div>
    </nav>
  );
}
