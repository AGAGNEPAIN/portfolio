import { useEffect, useRef, useState } from "preact/hooks";
import { type PathSample, lengthAtY, lengthNearest } from "../../lib/thread/thread";
import styles from "./Thread.module.css";
import { type ThreadGeometry, measureThread, sameGeometry } from "./measureThread";

/** Distance between two samples of the path, in pixels of its length. */
const SAMPLE_STEP = 6;
/** How far down the viewport the tip of the thread sits while scrolling. */
const TIP_VIEWPORT_RATIO = 0.62;
/** Share of the remaining distance covered each frame: the tip glides to its target. */
const EASING = 0.14;

function samplePath(path: SVGPathElement, total: number): PathSample[] {
  const samples: PathSample[] = [];
  for (let length = 0; length < total; length += SAMPLE_STEP) {
    const { x, y } = path.getPointAtLength(length);
    samples.push({ length, x, y });
  }
  const end = path.getPointAtLength(total);
  samples.push({ length: total, x: end.x, y: end.y });
  return samples;
}

/**
 * The hero's seam, continued down the whole page as one line that draws itself
 * as the reader scrolls: it leaves the seam, runs down the margin marking each
 * role and the stack, and ends as the underline of the email address.
 *
 * Purely decorative, so hidden from assistive tech. Rendered inside the element
 * that wraps the page, which must be positioned: the thread covers it entirely.
 */
export function Thread() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const tipRef = useRef<SVGCircleElement>(null);
  const [geometry, setGeometry] = useState<ThreadGeometry | null>(null);
  // How much is drawn, kept across re-measures so a resize does not replay the line from the top.
  const drawnRef = useRef(0);

  // Re-measure whenever the page changes size (resize, fonts, language switch).
  useEffect(() => {
    const container = svgRef.current?.parentElement;
    if (!container) return;
    const update = () => {
      const next = measureThread(container);
      setGeometry((current) => (sameGeometry(current, next) ? current : next));
    };
    update();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(update);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // Draw the path up to the scroll position, easing the tip towards its target.
  useEffect(() => {
    const svg = svgRef.current;
    const path = pathRef.current;
    const container = svg?.parentElement;
    if (!geometry || !svg || !path || !container) return;
    // No path geometry API (non-browser runtime): leave the line fully drawn.
    if (typeof path.getTotalLength !== "function") return;

    const total = path.getTotalLength();
    const samples = samplePath(path, total);
    const nodes = Array.from(svg.querySelectorAll<SVGCircleElement>("[data-node]"));
    const nodeLengths = geometry.nodes.map((node) => lengthNearest(samples, node));
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    path.style.strokeDasharray = `${total}`;
    let drawn = Math.min(drawnRef.current, total);
    let frame = 0;

    const target = () => {
      const scrollTop = window.scrollY;
      const viewport = window.innerHeight;
      const atBottom = scrollTop + viewport >= document.documentElement.scrollHeight - 2;
      if (atBottom) return total;
      const pageTop = container.getBoundingClientRect().top + scrollTop;
      return lengthAtY(samples, scrollTop + viewport * TIP_VIEWPORT_RATIO - pageTop);
    };

    const paint = () => {
      drawnRef.current = drawn;
      path.style.strokeDashoffset = `${total - drawn}`;
      nodes.forEach((node, i) => {
        node.toggleAttribute("data-on", nodeLengths[i] <= drawn + 1);
      });
      const tip = tipRef.current;
      if (tip) {
        const { x, y } = path.getPointAtLength(drawn);
        tip.setAttribute("cx", `${x}`);
        tip.setAttribute("cy", `${y}`);
        tip.toggleAttribute("data-on", drawn > 1 && drawn < total - 1);
      }
    };

    const tick = () => {
      frame = 0;
      const goal = target();
      const gap = goal - drawn;
      drawn = Math.abs(gap) < 0.5 ? goal : drawn + gap * EASING;
      paint();
      if (drawn !== goal) frame = requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    if (reducedMotion) {
      drawn = total;
      paint();
      return;
    }

    paint();
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, [geometry]);

  return (
    <svg
      ref={svgRef}
      className={styles.thread}
      aria-hidden="true"
      viewBox={geometry ? `0 0 ${geometry.width} ${geometry.height}` : undefined}
      preserveAspectRatio="none"
    >
      {geometry && (
        <>
          <path ref={pathRef} className={styles.line} d={geometry.d} />
          {geometry.nodes.map((node, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: nodes are positional and rebuilt together on every measure.
            <circle key={i} data-node className={styles.node} cx={node.x} cy={node.y} r="3.5" />
          ))}
          <circle ref={tipRef} className={styles.tip} r="4.5" />
        </>
      )}
    </svg>
  );
}
