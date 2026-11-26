import type { RefObject } from "preact";
import { useEffect, useLayoutEffect, useState } from "preact/hooks";
import { rowBreaks } from "../../lib/proximity/proximity";

/**
 * Freezes where a wrapping row of `[data-word]` items breaks. While it returns
 * `null` the caller renders the items in their measuring state; the hook reads
 * where they wrap and returns the indexes that start a new row, so later
 * width changes (letters swelling under the pointer) can never re-wrap a line.
 * Re-measures when the container width changes or web fonts arrive.
 */
export function useLockedRows(ref: RefObject<HTMLElement>): number[] | null {
  const [breaks, setBreaks] = useState<number[] | null>(null);

  useLayoutEffect(() => {
    if (breaks !== null) return;
    const container = ref.current;
    if (!container) return;
    const words = Array.from(container.querySelectorAll<HTMLElement>("[data-word]"));
    setBreaks(rowBreaks(words.map((word) => word.offsetTop)));
  }, [breaks, ref]);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    let alive = true;
    let width = container.clientWidth;
    const remeasure = () => {
      if (alive) setBreaks(null);
    };

    const observer =
      typeof ResizeObserver === "function"
        ? new ResizeObserver(() => {
            if (container.clientWidth === width) return;
            width = container.clientWidth;
            remeasure();
          })
        : null;
    observer?.observe(container);
    document.fonts?.ready.then(remeasure);

    return () => {
      alive = false;
      observer?.disconnect();
    };
  }, [ref]);

  return breaks;
}
