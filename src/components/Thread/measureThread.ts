import { type Point, roundedPath, threadPoints } from "../../lib/thread/thread";

const CORNER_RADIUS = 22;
/** The thread sits this far outside the content column, or half the gutter if that is less. */
const MAX_MARGIN = 36;

export interface ThreadGeometry {
  /** Path data of the whole thread. */
  d: string;
  /** Size of the page the path is expressed in. */
  width: number;
  height: number;
  /** Points the thread marks on its way: each role, then the stack. */
  nodes: Point[];
}

const top = (element: Element, origin: DOMRect) => element.getBoundingClientRect().top - origin.top;

/**
 * An element's box inside `container`, from layout offsets rather than its
 * rendered rect, so an entrance transform still in progress does not skew it.
 */
function layoutBox(element: HTMLElement, container: HTMLElement) {
  let left = 0;
  let y = 0;
  let current: HTMLElement | null = element;
  while (current && current !== container) {
    left += current.offsetLeft;
    y += current.offsetTop;
    current = current.offsetParent as HTMLElement | null;
  }
  return { right: left + element.offsetWidth, bottom: y + element.offsetHeight };
}

/**
 * Reads the page to find where the thread must pass. It relies on the section
 * ids and on the markup of the sections it threads through: the hero (`#top`),
 * each role (`#experiences article`), the stack (`#stack`) and the email
 * button (`#contact button`). Returns null while any of them is missing.
 */
export function measureThread(container: HTMLElement): ThreadGeometry | null {
  const origin = container.getBoundingClientRect();
  const hero = document.getElementById("top");
  const frame = document.querySelector("#experiences > div");
  const email = document.querySelector<HTMLElement>("#contact button");
  if (!hero || !frame || !email || origin.width === 0) return null;

  const frameLeft = frame.getBoundingClientRect().left - origin.left;
  const leftX = frameLeft - Math.min(MAX_MARGIN, frameLeft / 2);
  const emailBox = layoutBox(email, container);

  const points = threadPoints({
    start: { x: origin.width / 2, y: hero.getBoundingClientRect().bottom - origin.top },
    leftX,
    end: { x: emailBox.right, y: emailBox.bottom - 0.5 },
  });

  return {
    d: roundedPath(points, CORNER_RADIUS),
    width: origin.width,
    height: origin.height,
    nodes: Array.from(document.querySelectorAll("#experiences article, #stack > div")).map(
      (element) => ({ x: leftX, y: top(element, origin) }),
    ),
  };
}

/** Whether two measures describe the same drawing, so an unchanged page is not redrawn. */
export function sameGeometry(a: ThreadGeometry | null, b: ThreadGeometry | null): boolean {
  if (a === null || b === null) return a === b;
  return (
    a.d === b.d &&
    a.width === b.width &&
    a.height === b.height &&
    a.nodes.length === b.nodes.length &&
    a.nodes.every((node, i) => node.x === b.nodes[i].x && node.y === b.nodes[i].y)
  );
}
