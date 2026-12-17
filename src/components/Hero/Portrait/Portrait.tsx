import portraitSrc from "../../../assets/portrait.png";
import styles from "./Portrait.module.css";

interface PortraitProps {
  /** Handwritten label shown at the idea stage. */
  note: string;
}

/** Ships a beat after the name, in the CSS cascade. */
const CASCADE_OFFSET = 0.28;

/**
 * Portrait photo: a sketched box, then a crossed-out placeholder, then the
 * real photo fading and settling in through the stage CSS variables.
 */
export function Portrait({ note }: PortraitProps) {
  return (
    <figure className={styles.portrait} data-b={note} data-out style={{ "--o": CASCADE_OFFSET }}>
      <span className={styles.backdrop} aria-hidden="true" />
      <span className={styles.frame}>
        <span className={styles.placeholder} aria-hidden="true" />
        <img
          className={styles.photo}
          src={portraitSrc}
          alt="Antoine Gagnepain"
          width="1106"
          height="1402"
          decoding="async"
        />
      </span>
    </figure>
  );
}
