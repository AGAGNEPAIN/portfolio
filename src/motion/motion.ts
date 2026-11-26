import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { STAGE_MAX } from "../stage/stage";
import { getStage, setStage } from "../stage/stageStore";
import { initMagnets } from "./magnet";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function prefersReducedMotion(): boolean {
  return typeof window.matchMedia === "function" && window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

const proxy = { value: STAGE_MAX };
let stageTween: gsap.core.Tween | gsap.core.Timeline | null = null;

function killStageTween() {
  stageTween?.kill();
  stageTween = null;
}

/** Sets the stage right now (used while dragging the scrubber). */
export function jumpToStage(value: number): void {
  killStageTween();
  setStage(value);
}

/** Animates the stage to `value`; instant when reduced motion is requested. */
export function tweenToStage(value: number, duration = 0.9, ease = "power2.inOut"): void {
  killStageTween();
  if (prefersReducedMotion()) {
    setStage(value);
    return;
  }
  proxy.value = getStage();
  stageTween = gsap.to(proxy, {
    value,
    duration,
    ease,
    onUpdate: () => setStage(proxy.value),
  });
}

/**
 * Opening sequence: the page starts as an idea, becomes a mockup, then ships.
 * Any scroll, key or pointer input fast-forwards it to prod.
 */
export function playIntro(): () => void {
  document.documentElement.dataset.ready = "";
  if (prefersReducedMotion()) {
    setStage(STAGE_MAX);
    return () => {};
  }

  setStage(0);
  proxy.value = 0;
  const timeline = gsap.timeline({ delay: 0.25 });
  stageTween = timeline;
  timeline
    .fromTo(
      "#top [data-b]",
      { "--draw": 0 },
      { "--draw": 1, duration: 0.55, ease: "power2.out", stagger: 0.13 },
    )
    .from(
      "#top [data-postit]",
      { scale: 0, duration: 0.45, ease: "back.out(2.2)", stagger: 0.12, clearProps: "scale" },
      "-=0.25",
    )
    .to(proxy, {
      value: 1,
      duration: 0.95,
      ease: "power2.inOut",
      onUpdate: () => setStage(proxy.value),
      delay: 0.55,
    })
    .to(proxy, {
      value: 2,
      duration: 1.25,
      ease: "power2.inOut",
      onUpdate: () => setStage(proxy.value),
      delay: 0.35,
    });

  const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
  const unlisten = () => {
    for (const name of events) window.removeEventListener(name, skip);
  };
  function skip() {
    unlisten();
    if (stageTween === timeline) tweenToStage(STAGE_MAX, 0.45);
  }
  for (const name of events) window.addEventListener(name, skip, { passive: true });
  timeline.eventCallback("onComplete", unlisten);

  return () => {
    unlisten();
    timeline.kill();
  };
}

/** Scroll speed (px per frame) that counts as "flat out" for `--vel`. */
const VELOCITY_FULL = 55;
const VELOCITY_EASE = 0.14;
const VELOCITY_STEP = 0.002;

/**
 * Smooth scrolling (Lenis) kept in sync with ScrollTrigger. Also publishes the
 * smoothed scroll velocity as `--vel` (-1..1) on every `[data-vel]` element,
 * so big type can lean and tiles can trail while the page moves.
 */
function initSmoothScroll(): () => void {
  const lenis = new Lenis({ anchors: true, lerp: 0.11 });
  lenis.on("scroll", ScrollTrigger.update);
  // Only elements on screen are written to.
  const leaners = new Set<HTMLElement>();
  const watcher = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const el = entry.target as HTMLElement;
      if (entry.isIntersecting) leaners.add(el);
      else {
        leaners.delete(el);
        el.style.removeProperty("--vel");
      }
    }
  });
  for (const el of gsap.utils.toArray<HTMLElement>("[data-vel]")) watcher.observe(el);
  let velocity = 0;
  let published = 0;
  const tick = (time: number) => {
    lenis.raf(time * 1000);
    const target = gsap.utils.clamp(-1, 1, lenis.velocity / VELOCITY_FULL);
    velocity += (target - velocity) * VELOCITY_EASE;
    if (Math.abs(velocity) < VELOCITY_STEP) velocity = 0;
    if (Math.abs(velocity - published) < VELOCITY_STEP && velocity !== 0) return;
    if (velocity === published) return;
    published = velocity;
    const value = velocity.toFixed(3);
    for (const el of leaners) el.style.setProperty("--vel", value);
  };
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(tick);
    watcher.disconnect();
    lenis.destroy();
  };
}

/**
 * Elements marked `data-ship` arrive as mockups and ship to prod as they
 * scroll into view, by tweening their own `--local` stage from 1 to 2.
 */
function initShipOnScroll(): () => void {
  const targets = gsap.utils.toArray<HTMLElement>("[data-ship]");
  const tweens = targets.map((el) =>
    gsap.fromTo(
      el,
      { "--local": 1 },
      {
        "--local": 2,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 88%", end: "top 38%", scrub: 0.6 },
      },
    ),
  );
  return () => {
    for (const tween of tweens) {
      tween.scrollTrigger?.kill();
      tween.kill();
    }
  };
}

/**
 * Depth on the way out of the hero (`--out`, 0..1 as it scrolls away), reading
 * progress of each `[data-progress]` block (`--prog`) and the page progress
 * ring around the logo (`--scroll`, 0..1 over the whole page).
 */
function initScrollProgress(): () => void {
  const triggers: ScrollTrigger[] = [];
  const hero = document.querySelector<HTMLElement>("#top");
  if (hero) {
    const layers = gsap.utils.toArray<HTMLElement>("[data-out]", hero);
    triggers.push(
      ScrollTrigger.create({
        trigger: hero,
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => {
          const value = self.progress.toFixed(4);
          for (const layer of layers) layer.style.setProperty("--out", value);
        },
      }),
    );
  }
  for (const el of gsap.utils.toArray<HTMLElement>("[data-progress]")) {
    triggers.push(
      ScrollTrigger.create({
        trigger: el.closest("article") ?? el,
        start: "top 55%",
        end: "bottom 55%",
        onUpdate: (self) => el.style.setProperty("--prog", self.progress.toFixed(4)),
      }),
    );
  }
  const nav = document.querySelector<HTMLElement>("[data-page-progress]");
  if (nav) {
    triggers.push(
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => nav.style.setProperty("--scroll", self.progress.toFixed(4)),
      }),
    );
  }
  return () => {
    for (const trigger of triggers) trigger.kill();
  };
}

/**
 * Sticky notes can be picked up and thrown around at the idea stage
 * (CSS only lets them receive the pointer there).
 */
function initPostIts(): () => void {
  const notes = gsap.utils.toArray<HTMLElement>("[data-postit]").flatMap((note) =>
    Draggable.create(note, {
      inertia: true,
      zIndexBoost: true,
      // A thrown note stays inside the section it annotates.
      bounds: note.closest("header, section, footer") ?? document.body,
      edgeResistance: 0.8,
      throwResistance: 3000,
      maxDuration: 0.9,
      onPress() {
        gsap.to(note, { scale: 1.08, rotate: -3, duration: 0.2, ease: "power2.out" });
      },
      onRelease() {
        gsap.to(note, { scale: 1, rotate: 0, duration: 0.5, ease: "elastic.out(1, 0.5)" });
      },
    }),
  );
  return () => {
    for (const note of notes) note.kill();
  };
}

/** Wires up every scroll- and pointer-driven effect. Returns a cleanup function. */
export function initScrollMotion(): () => void {
  if (prefersReducedMotion()) return () => {};
  gsap.registerPlugin(ScrollTrigger, Draggable, InertiaPlugin);
  const stopSmooth = initSmoothScroll();
  const stopShip = initShipOnScroll();
  const stopPostIts = initPostIts();
  const stopProgress = initScrollProgress();
  const stopMagnets = initMagnets();
  return () => {
    stopMagnets();
    stopProgress();
    stopPostIts();
    stopShip();
    stopSmooth();
  };
}
