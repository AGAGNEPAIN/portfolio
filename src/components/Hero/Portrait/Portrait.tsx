import { useRef } from "preact/hooks";
import portraitSrc from "../../../assets/portrait.png";
import { usePortraitGl } from "../../../hooks/usePortraitGl/usePortraitGl";
import styles from "./Portrait.module.css";

interface PortraitProps {
  /** Handwritten label shown at the idea stage. */
  note: string;
}

/** Ships a beat after the name; shared by the CSS cascade and the WebGL resolve. */
const CASCADE_OFFSET = 0.28;

/**
 * Portrait photo: a sketched box, then a crossed-out placeholder, then the
 * real photo, rendered through WebGL when available (resolving from big
 * blocks, liquid under the pointer) with the plain <img> as fallback.
 */
export function Portrait({ note }: PortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const glActive = usePortraitGl(canvasRef, imageRef, CASCADE_OFFSET);

  return (
    <figure className={styles.portrait} data-b={note} data-out style={{ "--o": CASCADE_OFFSET }}>
      <span className={styles.backdrop} aria-hidden="true" />
      <span className={styles.frame}>
        <span className={styles.placeholder} aria-hidden="true" />
        <img
          ref={imageRef}
          className={glActive ? `${styles.photo} ${styles.photoBehind}` : styles.photo}
          src={portraitSrc}
          alt="Antoine Gagnepain"
          width="1106"
          height="1402"
          decoding="async"
        />
        <canvas
          ref={canvasRef}
          className={glActive ? styles.photo : `${styles.photo} ${styles.canvasOff}`}
        />
      </span>
    </figure>
  );
}
