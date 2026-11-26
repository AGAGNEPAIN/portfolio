import { useEffect, useRef, useState } from "preact/hooks";
import { useLanguage } from "../../i18n/LanguageContext";
import { jumpToStage, tweenToStage } from "../../motion/motion";
import {
  STAGE_MAX,
  STAGE_MIN,
  STAGE_STOPS,
  clampStage,
  nearestStopIndex,
  ratioFromPointer,
} from "../../stage/stage";
import { getStage } from "../../stage/stageStore";
import { useStageStop } from "../../stage/useStageStop";
import styles from "./StageScrubber.module.css";

/** The thumb's centre travels between the centres of the first and last stops. */
const EDGE = 1 / (STAGE_STOPS.length * 2);

function stageFromPointer(clientX: number, track: HTMLElement): number {
  const rect = track.getBoundingClientRect();
  const ratio = ratioFromPointer(clientX, rect.left, rect.width);
  return clampStage(((ratio - EDGE) / (1 - EDGE * 2)) * STAGE_MAX);
}

/** The "drag me" hint goes away once the visitor starts scrolling. */
const HINT_SCROLL_PX = 80;

const KEY_STEPS: Record<string, (stop: number) => number> = {
  ArrowRight: (stop) => stop + 1,
  ArrowUp: (stop) => stop + 1,
  ArrowLeft: (stop) => stop - 1,
  ArrowDown: (stop) => stop - 1,
  Home: () => STAGE_MIN,
  End: () => STAGE_MAX,
};

/**
 * Fixed "Idea / Mockup / Prod" control. Dragging it rewinds or replays the
 * build of the whole page; it also works with a click or the arrow keys.
 */
export function StageScrubber() {
  const { t } = useLanguage();
  const stop = useStageStop();
  const trackRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (touched) return;
    const onScroll = () => {
      if (window.scrollY > HINT_SCROLL_PX) setTouched(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [touched]);

  const onPointerDown = (e: PointerEvent) => {
    const track = trackRef.current;
    if (!track) return;
    dragging.current = true;
    setTouched(true);
    track.setPointerCapture?.(e.pointerId);
    tweenToStage(stageFromPointer(e.clientX, track), 0.25);
  };

  const onPointerMove = (e: PointerEvent) => {
    const track = trackRef.current;
    if (!dragging.current || !track) return;
    jumpToStage(stageFromPointer(e.clientX, track));
  };

  const onPointerUp = (e: PointerEvent) => {
    const track = trackRef.current;
    if (!dragging.current || !track) return;
    dragging.current = false;
    track.releasePointerCapture?.(e.pointerId);
    // Springs onto the nearest stop: the whole page wobbles into its stage.
    tweenToStage(nearestStopIndex(stageFromPointer(e.clientX, track)), 0.7, "back.out(2.4)");
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const step = KEY_STEPS[e.key];
    if (!step) return;
    e.preventDefault();
    setTouched(true);
    tweenToStage(clampStage(step(nearestStopIndex(getStage()))));
  };

  const labels = STAGE_STOPS.map((key) => t.stageLabels[key]);

  return (
    <div className={styles.dock} data-stage-scope>
      <span
        className={touched ? `${styles.hint} ${styles.hintGone}` : styles.hint}
        aria-hidden="true"
      >
        {t.stageHint}
        <svg viewBox="0 0 40 30" className={styles.hintArrow} aria-hidden="true">
          <path d="M4 4c8 14 16 18 30 18m-8-7 8 7-9 5" />
        </svg>
      </span>
      <div
        ref={trackRef}
        className={styles.track}
        role="slider"
        tabIndex={0}
        aria-label={t.stageAria}
        aria-valuemin={STAGE_MIN}
        aria-valuemax={STAGE_MAX}
        aria-valuenow={stop}
        aria-valuetext={labels[stop]}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      >
        <span key={stop} className={styles.pulse} aria-hidden="true" />
        <span className={styles.layer} aria-hidden="true">
          {labels.map((label) => (
            <span key={label} className={styles.stop}>
              {label}
            </span>
          ))}
        </span>
        <span className={`${styles.layer} ${styles.active}`} aria-hidden="true">
          {labels.map((label) => (
            <span key={label} className={styles.stop}>
              {label}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
