import { LEVEL_STEP_COUNT, type StackItemInfo } from "../../../lib/stack/stack";
import { Ink } from "../../common/Ink/Ink";
import styles from "./StackTile.module.css";

interface StackTileProps {
  item: StackItemInfo;
  /** Cascade offset (0..0.5) for the ship-in. */
  o: number;
  /** Pixels the tile trails behind at full scroll speed. */
  lag?: number;
}

const STEPS = Array.from({ length: LEVEL_STEP_COUNT }, (_, i) => i);

/**
 * One tool: name, level in words and a 3-step meter. The pointer-follow
 * magnetism is applied imperatively by `useStackTileInteractions`, targeting `[data-tile]`.
 */
export function StackTile({ item, o, lag = 0 }: StackTileProps) {
  return (
    <li className={styles.wrap} data-o data-vel style={{ "--o": o, "--lag": lag }}>
      <div className={styles.tile} data-tile data-testid="stack-tile">
        <p className={styles.name}>
          <Ink o={o}>{item.name}</Ink>
        </p>
        <div className={styles.bottom}>
          <span className={styles.level}>
            <Ink o={o}>{item.levelLabel}</Ink>
          </span>
          <span className={styles.meter} aria-hidden="true">
            {STEPS.map((step) => (
              <span
                key={step}
                className={step < item.steps ? `${styles.step} ${styles.stepOn}` : styles.step}
                style={{ "--k": step }}
                data-testid={step < item.steps ? "stack-step-on" : "stack-step-off"}
              />
            ))}
          </span>
        </div>
      </div>
    </li>
  );
}
