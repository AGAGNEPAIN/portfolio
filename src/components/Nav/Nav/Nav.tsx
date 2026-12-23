import { useLanguage } from "../../../i18n/LanguageContext";
import { CvLink } from "../../common/CvLink/CvLink";
import { LanguageSwitch } from "../LanguageSwitch/LanguageSwitch";
import { getNavLinks } from "../navLinks";
import styles from "./Nav.module.css";

/** In-page links, the CV download and the language switch. Phones keep the switch only. */
export function Nav() {
  const { t } = useLanguage();
  const links = getNavLinks(t);

  return (
    <nav className={styles.nav} aria-label={t.navLabel}>
      <ul className={styles.links}>
        {links.map(({ href, label }) => (
          <li key={href}>
            <a className="link" href={href}>
              {label}
            </a>
          </li>
        ))}
        <li>
          <CvLink className="link">{t.navCv}</CvLink>
        </li>
      </ul>
      <LanguageSwitch />
    </nav>
  );
}
