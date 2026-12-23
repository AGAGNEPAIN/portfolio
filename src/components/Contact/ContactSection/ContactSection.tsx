import { useLanguage } from "../../../i18n/LanguageContext";
import { SOCIAL_LINKS } from "../../../lib/constants/constants";
import { AvailabilityDot } from "../../common/AvailabilityDot/AvailabilityDot";
import { CvLink } from "../../common/CvLink/CvLink";
import { Reveal } from "../../common/Reveal/Reveal";
import { DownloadIcon } from "../../icons/DownloadIcon";
import { GithubIcon } from "../../icons/GithubIcon";
import { LinkedinIcon } from "../../icons/LinkedinIcon";
import { CopyEmailButton } from "../CopyEmailButton/CopyEmailButton";
import { LocalClock } from "../LocalClock/LocalClock";
import styles from "./ContactSection.module.css";

/** Closing contact/footer section: pitch, email, CV/social links, footer meta. */
export function ContactSection() {
  const { t } = useLanguage();

  return (
    <footer id="contact" className={`${styles.footer} bleedIn`} data-theme="dark">
      <div className={styles.inner}>
        <Reveal as="p" className={styles.avail}>
          <AvailabilityDot size={9} />
          <span>{t.available}</span>
          <span className={styles.reply}>{t.contactReply}</span>
        </Reveal>

        <Reveal as="h2" variant="mask" className={styles.title}>
          {t.contactTitle}
        </Reveal>
        <Reveal as="p" delay={150} className={styles.sub}>
          {t.contactSub}
        </Reveal>

        <Reveal delay={100} className={styles.email}>
          <CopyEmailButton />
        </Reveal>

        <Reveal as="ul" delay={200} className={styles.links}>
          <li>
            <CvLink className={`${styles.pill} ${styles.pillPrimary}`}>
              <DownloadIcon />
              {t.cvLabel}
            </CvLink>
          </li>
          <li>
            <a
              className={styles.pill}
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="me noreferrer noopener"
            >
              <LinkedinIcon />
              LinkedIn
            </a>
          </li>
          <li>
            <a
              className={styles.pill}
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="me noreferrer noopener"
            >
              <GithubIcon />
              GitHub
            </a>
          </li>
        </Reveal>

        <div className={styles.meta}>
          <span>© {new Date().getFullYear()} Antoine Gagnepain</span>
          <span>
            {t.localLabel} <LocalClock />
          </span>
          <span>{t.footerNote}</span>
          <a className="link" href="#top">
            {t.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
