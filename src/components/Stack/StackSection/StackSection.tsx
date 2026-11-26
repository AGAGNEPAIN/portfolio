import { useMemo, useRef } from "preact/hooks";
import { useDotField } from "../../../hooks/useDotField/useDotField";
import { useStackTileInteractions } from "../../../hooks/useStackTileInteractions/useStackTileInteractions";
import { useLanguage } from "../../../i18n/LanguageContext";
import { STACK_GROUPS } from "../../../i18n/content";
import { getStackGroups } from "../../../lib/stack/stack";
import { PostIt } from "../../Sketch/PostIt";
import { Ink } from "../../common/Ink/Ink";
import { InkLetters } from "../../common/InkLetters/InkLetters";
import { ScrambleText } from "../../common/ScrambleText/ScrambleText";
import { StackTile } from "../StackTile/StackTile";
import styles from "./StackSection.module.css";

/** How far (px) each tile trails behind a fast scroll; varied so the grid ripples. */
const LAGS = [10, 26, 16, 34];

/** Tech stack on a dark block: tools grouped by where they sit in a product. */
export function StackSection() {
  const { t } = useLanguage();
  const groupsRef = useRef<HTMLDivElement>(null);
  useStackTileInteractions(groupsRef);
  const sectionRef = useRef<HTMLElement>(null);
  const dotsRef = useRef<HTMLCanvasElement>(null);
  useDotField(dotsRef, sectionRef);

  const groups = useMemo(
    () => getStackGroups(STACK_GROUPS, t.groupLabels, t.levelLabels),
    [t.groupLabels, t.levelLabels],
  );

  return (
    <section id="stack" ref={sectionRef} className={styles.section} data-ship data-stage-scope>
      <span className={styles.surface} aria-hidden="true">
        <canvas ref={dotsRef} className={styles.dots} />
      </span>
      <h2 className={styles.title} data-vel="skew">
        <InkLetters text={t.stackTitle} step={0.05} />
      </h2>

      <div ref={groupsRef} className={styles.groups} data-b={t.notes.stack} data-lines>
        {groups.map((group, groupIndex) => (
          <div key={group.key} className={styles.group}>
            <h3 className={styles.groupLabel}>
              <Ink o={0.06 + groupIndex * 0.08}>
                <ScrambleText text={group.label} />
              </Ink>
            </h3>
            <ul className={styles.tiles}>
              {group.items.map((item, itemIndex) => (
                <StackTile
                  key={item.name}
                  item={item}
                  o={Math.min(0.5, 0.1 + groupIndex * 0.08 + itemIndex * 0.04)}
                  lag={LAGS[itemIndex % LAGS.length]}
                />
              ))}
            </ul>
          </div>
        ))}
      </div>
      <PostIt text={t.notes.postStack} tilt={-6} className={styles.post} />
    </section>
  );
}
