import { useEffect, useRef } from "preact/hooks";
import { useCopyToClipboard } from "../../../hooks/useCopyToClipboard/useCopyToClipboard";
import { useScrambleText } from "../../../hooks/useScrambleText/useScrambleText";
import { useLanguage } from "../../../i18n/LanguageContext";
import { CONTACT_EMAIL } from "../../../lib/constants/constants";
import { burstConfetti } from "../../../motion/confetti";
import styles from "./CopyEmailButton.module.css";

const EMAIL_LETTERS = CONTACT_EMAIL.split("");
const CONFETTI_COLOURS = ["#ffffff", "#10194a", "#ffd84d"];

/** Full-width button that copies CONTACT_EMAIL to the clipboard on click, with a paper burst on success. */
export function CopyEmailButton() {
  const { t, lang } = useLanguage();
  const { copied, copy } = useCopyToClipboard();
  // Each variant scrambles independently on language switch; `copied` just
  // picks which already-resolved text is shown, with no scramble of its own.
  const copyLabel = useScrambleText(t.copyLabel, lang);
  const copiedLabel = useScrambleText(t.copiedLabel, lang);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = buttonRef.current;
    if (!copied || !button) return;
    const rect = button.getBoundingClientRect();
    burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, CONFETTI_COLOURS);
  }, [copied]);

  return (
    <button
      ref={buttonRef}
      type="button"
      className={styles.button}
      data-magnet="0.1"
      onClick={() => copy(CONTACT_EMAIL)}
    >
      <span className={styles.email}>
        <span className="sr-only">{CONTACT_EMAIL}</span>
        <span aria-hidden="true">
          {EMAIL_LETTERS.map((letter, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: fixed string, letters never reorder.
            <span key={i} className={styles.char} style={{ "--n": i }}>
              {letter}
            </span>
          ))}
        </span>
      </span>
      <span className={styles.copyCluster}>
        <span className={styles.copyLabel} aria-live="polite">
          {copied ? copiedLabel : copyLabel}
        </span>
        <span aria-hidden="true">⧉</span>
      </span>
    </button>
  );
}
