import { useState } from "preact/hooks";
import portraitUrl from "../../assets/portrait.jpg";
import { useLanguage } from "../../i18n/LanguageContext";
import { Nav } from "../Nav/Nav/Nav";
import { AvailabilityDot } from "../common/AvailabilityDot/AvailabilityDot";
import { CvLink } from "../common/CvLink/CvLink";
import styles from "./Hero.module.css";

type Side = "dev" | "ai";

/** Delay before the first title line rises, so it follows the dark half's wipe. */
const TITLE_DELAY_MS = 420;
const LINE_STAGGER_MS = 110;

interface TitleProps {
  lines: string[];
  className: string;
}

/** A hero title set line by line; each line rises from behind its own baseline on load. */
function Title({ lines, className }: TitleProps) {
  return (
    <p className={className}>
      {lines.map((line, i) => (
        <span key={line} className={styles.line}>
          <span
            className={styles.lineInner}
            style={{ animationDelay: `${TITLE_DELAY_MS + i * LINE_STAGGER_MS}ms` }}
          >
            {line}
          </span>
          {/* Keeps the words apart for assistive tech, which reads the lines as one sentence. */}
          {i < lines.length - 1 && " "}
        </span>
      ))}
    </p>
  );
}

/**
 * Split-screen opening: the engineer on paper, the product builder on ink, and the
 * portrait sitting on the seam between the two. On a mouse, pointing at a half
 * widens it and the portrait follows the seam.
 */
export function Hero() {
  const { t } = useLanguage();
  const [focus, setFocus] = useState<Side | null>(null);

  // Mouse events only: the widening is a hover affordance, gated to hover-capable screens in CSS.
  const focusHandlers = (side: Side) => ({
    onMouseEnter: () => setFocus(side),
    onMouseLeave: () => setFocus(null),
  });

  return (
    <header id="top" className={styles.hero} data-focus={focus ?? undefined}>
      <div className={`${styles.half} ${styles.dev}`} data-theme="light" {...focusHandlers("dev")}>
        <div className={styles.identity}>
          <h1 className={styles.name}>Antoine Gagnepain</h1>
          <p className={styles.status}>
            <AvailabilityDot size={8} />
            {t.available}
          </p>
        </div>
        <div className={styles.statement}>
          <Title lines={t.heroDevLines} className={styles.devTitle} />
          <p className={styles.sub}>{t.heroDevSub}</p>
        </div>
      </div>

      <div className={`${styles.half} ${styles.ai}`} data-theme="dark" {...focusHandlers("ai")}>
        <div className={styles.statement}>
          <Title lines={t.heroAiLines} className={styles.aiTitle} />
          <p className={styles.sub}>{t.heroAiSub}</p>
        </div>
        {/* Phones have no room for the nav links, so the CV gets its own button here. */}
        <div className={styles.foot}>
          <span>{t.heroSince}</span>
          <CvLink className={styles.cv}>{t.cvLabel}</CvLink>
        </div>
      </div>

      {/* A sibling of the halves, not a child: the ink half is clipped while it wipes in. */}
      <div className={styles.navSlot}>
        <Nav />
      </div>

      <div className={styles.portrait}>
        <img
          className={styles.photo}
          src={portraitUrl}
          alt="Antoine Gagnepain"
          width="568"
          height="720"
          fetchpriority="high"
        />
      </div>
    </header>
  );
}
