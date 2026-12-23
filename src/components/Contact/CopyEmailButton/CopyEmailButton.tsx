import { useCopyToClipboard } from "../../../hooks/useCopyToClipboard/useCopyToClipboard";
import { useLanguage } from "../../../i18n/LanguageContext";
import { CONTACT_EMAIL } from "../../../lib/constants/constants";
import styles from "./CopyEmailButton.module.css";

/** Full-width button that copies CONTACT_EMAIL to the clipboard on click. */
export function CopyEmailButton() {
  const { t } = useLanguage();
  const { copied, copy } = useCopyToClipboard();

  return (
    <button
      type="button"
      className={copied ? `${styles.button} ${styles.copied}` : styles.button}
      onClick={() => copy(CONTACT_EMAIL)}
    >
      <span className={styles.email}>{CONTACT_EMAIL}</span>
      <span className={styles.label} aria-live="polite">
        {copied ? t.copiedLabel : t.copyLabel}
      </span>
    </button>
  );
}
