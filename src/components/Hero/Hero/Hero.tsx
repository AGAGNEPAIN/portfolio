import { useRef } from "preact/hooks";
import { usePointerParallax } from "../../../hooks/usePointerParallax/usePointerParallax";
import { useProximityLevels } from "../../../hooks/useProximityType/useProximityType";
import { useLanguage } from "../../../i18n/LanguageContext";
import { COORDINATES } from "../../../lib/constants/constants";
import { PostIt } from "../../Sketch/PostIt";
import { AvailabilityDot } from "../../common/AvailabilityDot/AvailabilityDot";
import { Ink } from "../../common/Ink/Ink";
import { InkWords } from "../../common/InkWords/InkWords";
import { ScrambleText } from "../../common/ScrambleText/ScrambleText";
import { Portrait } from "../Portrait/Portrait";
import styles from "./Hero.module.css";

const FULL_NAME = "Antoine Gagnepain.";
/** Each letter ships a beat after the previous one. */
const LETTER_STEP = 0.03;
const NAME_LINES = [
  { text: "Antoine", from: 0 },
  { text: "Gagnepain.", from: 0.12 },
];

/** The name is elastic: letters stretch up toward the pointer (mouse only). */
const NAME_REACH = { reachEm: 0.95, touch: false };
function liftLetter(letter: HTMLElement, level: number) {
  letter.style.setProperty("--lift", level.toFixed(3));
}

/** Above-the-fold header: giant name + portrait, role/pitch, key facts. */
export function Hero() {
  const { t } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);
  usePointerParallax(heroRef);
  const nameRef = useRef<HTMLHeadingElement>(null);
  useProximityLevels(nameRef, liftLetter, NAME_REACH);

  return (
    <header id="top" ref={heroRef} className={styles.hero} data-stage-scope>
      <div className={styles.top}>
        <h1
          ref={nameRef}
          className={styles.name}
          data-b={t.notes.name}
          data-vel
          data-out
          aria-label={FULL_NAME}
        >
          {NAME_LINES.map((line) => (
            <span key={line.text} className={styles.line} aria-hidden="true">
              {line.text.split("").map((letter, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: fixed string, letters never reorder.
                <span key={i} className={styles.stretch} data-letter>
                  <Ink o={line.from + i * LETTER_STEP} className={styles.letter} flap>
                    {letter}
                  </Ink>
                </span>
              ))}
            </span>
          ))}
        </h1>
        <Portrait note={t.notes.portrait} />
      </div>

      <div className={styles.bottom}>
        <div className={styles.intro} data-b={t.notes.pitch}>
          <p className={styles.role}>
            <Ink o={0.16}>
              <ScrambleText text={t.heroRole} />
            </Ink>
          </p>
          <p className={styles.pitch}>
            <InkWords text={t.heroPitch} o={0.2} />
          </p>
        </div>

        <div className={styles.side} data-b={t.notes.facts}>
          <p className={styles.avail} data-o style={{ "--o": 0.3 }}>
            <AvailabilityDot />
            <Ink o={0.3}>
              <ScrambleText text={t.heroAvail} />
            </Ink>
          </p>
          <ul className={styles.facts}>
            <li>
              <Ink o={0.32}>TypeScript & PHP</Ink>
            </li>
            <li>
              <Ink o={0.35}>
                <ScrambleText text={t.heroSince} />
              </Ink>
            </li>
            <li>
              <Ink o={0.38}>
                <ScrambleText text={t.heroLangs} />
              </Ink>
            </li>
          </ul>
          <p className={styles.meta}>
            <Ink o={0.42}>
              <ScrambleText text={t.heroTag} />
            </Ink>
            <Ink o={0.44} className={styles.coords}>
              {COORDINATES}
            </Ink>
          </p>
        </div>
      </div>

      <PostIt text={t.notes.postHero} tilt={-5} o={0.05} className={styles.postA} />
      <PostIt text={t.notes.postHeroBis} tilt={6} o={0.18} className={styles.postB} />
    </header>
  );
}
