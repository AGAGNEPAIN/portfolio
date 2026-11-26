import { Fragment } from "preact";
import { useRef } from "preact/hooks";
import { useLockedRows } from "../../hooks/useLockedRows/useLockedRows";
import { type TypeAxes, useProximityType } from "../../hooks/useProximityType/useProximityType";
import { useLanguage } from "../../i18n/LanguageContext";
import { TECH_HIGHLIGHTS } from "../../lib/constants/constants";
import { Ink } from "../common/Ink/Ink";
import styles from "./TechField.module.css";

/** Thin and condensed at rest, heavy and wide under the pointer. Mirrored in the CSS. */
const REST: TypeAxes = { wght: 240, wdth: 75 };
const PEAK: TypeAxes = { wght: 800, wdth: 100 };

/** Regular spaces collapse inside per-letter inline-blocks; non-breaking ones keep their width. */
const NBSP = "\u00a0";

/** A word that closes its row (or the list) takes no separator dot after it. */
function endsRow(index: number, breaks: number[] | null): boolean {
  return index === TECH_HIGHLIGHTS.length - 1 || Boolean(breaks?.includes(index + 1));
}

/**
 * Headline technologies in very large variable type: each letter swells
 * toward the pointer (or toward the middle of the screen on touch devices).
 */
export function TechField() {
  const { t } = useLanguage();
  const listRef = useRef<HTMLUListElement>(null);
  const breaks = useLockedRows(listRef);
  useProximityType(listRef, REST, PEAK);

  return (
    <section className={styles.band} data-ship data-stage-scope>
      <ul
        ref={listRef}
        className={styles.field}
        data-b={t.notes.tech}
        data-vel="skew"
        data-measure={breaks === null ? "" : undefined}
      >
        {TECH_HIGHLIGHTS.map((item, index) => (
          <Fragment key={item}>
            {breaks?.includes(index) && <li className={styles.break} aria-hidden="true" />}
            <li className={styles.word} data-word>
              <span className={styles.srOnly}>{item}</span>
              <span aria-hidden="true">
                <Ink o={Math.min(0.45, index * 0.045)}>
                  {item.split("").map((letter, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: fixed string, letters never reorder.
                    <span key={i} className={styles.letter} data-letter>
                      {letter === " " ? NBSP : letter}
                    </span>
                  ))}
                </Ink>
              </span>
              {!endsRow(index, breaks) && <span className={styles.dot} aria-hidden="true" />}
            </li>
          </Fragment>
        ))}
      </ul>
    </section>
  );
}
