import { useLanguage } from "../../../i18n/LanguageContext";
import { SOCIAL_LINKS } from "../../../lib/constants/constants";
import { PostIt } from "../../Sketch/PostIt";
import { AvailabilityDot } from "../../common/AvailabilityDot/AvailabilityDot";
import { Ink } from "../../common/Ink/Ink";
import { InkLetters } from "../../common/InkLetters/InkLetters";
import { InkWords } from "../../common/InkWords/InkWords";
import { ScrambleText } from "../../common/ScrambleText/ScrambleText";
import { DownloadIcon } from "../../icons/DownloadIcon/DownloadIcon";
import { GithubIcon } from "../../icons/GithubIcon/GithubIcon";
import { LinkedinIcon } from "../../icons/LinkedinIcon/LinkedinIcon";
import { CopyEmailButton } from "../CopyEmailButton/CopyEmailButton";
import { LocalClock } from "../LocalClock/LocalClock";
import styles from "./ContactSection.module.css";

/** Closing contact/footer block: the question, the email, CV/social links, footer meta. */
export function ContactSection() {
  const { t, lang } = useLanguage();

  return (
    <footer id="contact" className={styles.footer} data-ship data-stage-scope>
      <span className={styles.surface} aria-hidden="true" />

      <div className={styles.topRow}>
        <span className={styles.label}>
          <Ink>
            <ScrambleText text={t.contactLabel} />
          </Ink>
        </span>
        <span className={styles.availCluster}>
          <span className={styles.dot}>
            <AvailabilityDot size={10} color="var(--ink)" />
          </span>
          <Ink o={0.04}>
            <ScrambleText text={t.contactAvail} />
            <span aria-hidden="true"> / </span>
            <ScrambleText text={t.contactReply} />
          </Ink>
        </span>
      </div>

      <div data-b={t.notes.contact} data-lines>
        <h2 className={styles.title} data-vel="skew">
          <InkLetters text={t.contactTitle} o={0.04} step={0.012} />
        </h2>
        <p className={styles.sub}>
          <InkWords text={t.contactSub} o={0.2} spread={0.12} />
        </p>

        <div className={styles.emailSlot} data-o style={{ "--o": 0.26 }}>
          <CopyEmailButton />
        </div>
      </div>

      <div className={styles.linkRow}>
        <a
          className={`${styles.pill} ${styles.pillSolid}`}
          data-o
          data-magnet="0.3"
          style={{ "--o": 0.34 }}
          href={`${import.meta.env.BASE_URL}Antoine-Gagnepain_CV_${lang}.pdf`}
          download={lang === "fr" ? "Antoine Gagnepain - CV.pdf" : "Antoine Gagnepain - Resume.pdf"}
        >
          <DownloadIcon />
          <ScrambleText text={t.cvLabel} />
        </a>
        <a
          className={styles.pill}
          data-o
          data-magnet="0.3"
          style={{ "--o": 0.39 }}
          href={SOCIAL_LINKS.linkedin}
          target="_blank"
          rel="noreferrer noopener"
        >
          <LinkedinIcon />
          LinkedIn
        </a>
        <a
          className={styles.pill}
          data-o
          data-magnet="0.3"
          style={{ "--o": 0.44 }}
          href={SOCIAL_LINKS.github}
          target="_blank"
          rel="noreferrer noopener"
        >
          <GithubIcon />
          GitHub
        </a>
      </div>

      <div className={styles.bottomRow}>
        <Ink o={0.44}>© 2026 Antoine Gagnepain</Ink>
        <Ink o={0.46}>
          <ScrambleText text={t.localLabel} /> <LocalClock />
        </Ink>
        <Ink o={0.48}>
          <ScrambleText text={t.footerNote} />
        </Ink>
      </div>

      <PostIt text={t.notes.postContact} tilt={5} className={styles.post} />
    </footer>
  );
}
