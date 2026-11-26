import gsap from "gsap";
import { FINE_POINTER_QUERY } from "../lib/constants/constants";

const DEFAULT_PULL = 0.3;

/**
 * Magnetic controls: every `[data-magnet]` leans toward the pointer while it
 * is hovered and springs back when it leaves. The pull (0..1, share of the
 * pointer's offset from the centre) comes from the attribute value.
 *
 * Writes CSS variables only, so it composes with whatever `transform` the
 * element already has: `--mgx` / `--mgy` feed the `translate` property (see
 * global.css) and `--px` / `--py` mark where the pointer came in, for hover
 * fills that grow from that point. Mouse-like pointers only.
 */
export function initMagnets(): () => void {
  if (!window.matchMedia(FINE_POINTER_QUERY).matches) return () => {};

  const cleanups = gsap.utils.toArray<HTMLElement>("[data-magnet]").map((el) => {
    const pull = Number(el.dataset.magnet) || DEFAULT_PULL;
    gsap.set(el, { "--mgx": "0px", "--mgy": "0px" });

    const markEntry = (e: PointerEvent, rect: DOMRect) => {
      el.style.setProperty("--px", `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
      el.style.setProperty("--py", `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
    };
    const onEnter = (e: PointerEvent) => markEntry(e, el.getBoundingClientRect());
    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      gsap.to(el, {
        "--mgx": `${(e.clientX - rect.left - rect.width / 2) * pull}px`,
        "--mgy": `${(e.clientY - rect.top - rect.height / 2) * pull}px`,
        duration: 0.5,
        ease: "power3.out",
        overwrite: "auto",
      });
    };
    const onLeave = (e: PointerEvent) => {
      markEntry(e, el.getBoundingClientRect());
      gsap.to(el, {
        "--mgx": "0px",
        "--mgy": "0px",
        duration: 0.9,
        ease: "elastic.out(1, 0.35)",
        overwrite: "auto",
      });
    };

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(el);
    };
  });

  return () => {
    for (const cleanup of cleanups) cleanup();
  };
}
