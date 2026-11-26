import { STAGE_MAX, clampStage, nearestStopIndex } from "./stage";

type Listener = (stopIndex: number) => void;

interface ScopeState {
  /** On screen (or close to it): repainted on every stage change. */
  visible: boolean;
  /** Last value written, to skip no-op writes. */
  written: string;
}

/** How far outside the viewport a scope is still kept up to date. */
const SCOPE_MARGIN = "35% 0px";
/** Off-screen scopes catch up once the stage has stopped moving for this long. */
const SETTLE_MS = 250;

let current = STAGE_MAX;
let currentStop = STAGE_MAX;
const listeners = new Set<Listener>();
const scopes = new Map<HTMLElement, ScopeState>();
let observer: IntersectionObserver | null = null;
let settleTimer: ReturnType<typeof setTimeout> | undefined;
let synced = false;

function paint(el: HTMLElement, state: ScopeState, text: string): void {
  if (state.written === text) return;
  state.written = text;
  el.style.setProperty("--stage", text);
}

function paintAll(): void {
  const text = current.toFixed(4);
  for (const [el, state] of scopes) paint(el, state, text);
}

/**
 * Single source of truth for the build stage. Lives outside Preact on purpose:
 * it is written every frame while scrubbing, and the page reacts through the
 * `--stage` CSS variable, so only stop changes (idea/mock/prod) notify listeners.
 *
 * The variable is written on <html> until `initStageScopes` has registered
 * scopes; from then on only the scopes on screen are written each frame, so a
 * stage change restyles what the visitor can see instead of the whole page.
 */
export function setStage(value: number): void {
  current = clampStage(value);
  const text = current.toFixed(4);
  const root = document.documentElement;

  if (scopes.size === 0) {
    root.style.setProperty("--stage", text);
  } else if (!synced) {
    synced = true;
    paintAll();
  } else {
    for (const [el, state] of scopes) if (state.visible) paint(el, state, text);
    clearTimeout(settleTimer);
    settleTimer = setTimeout(paintAll, SETTLE_MS);
  }

  const stop = nearestStopIndex(current);
  if (root.dataset.stop !== String(stop)) root.dataset.stop = String(stop);
  if (stop !== currentStop) {
    currentStop = stop;
    for (const listener of listeners) listener(stop);
  }
}

/**
 * Registers every `[data-stage-scope]` element as a place the stage is written
 * to. Scopes that scroll into view are brought up to date before they show.
 * Until the first `setStage` call they keep inheriting the stylesheet's value.
 * Returns a cleanup that hands the variable back to <html>.
 */
export function initStageScopes(): () => void {
  const root = document.documentElement;
  const elements = root.querySelectorAll<HTMLElement>("[data-stage-scope]");
  if (elements.length === 0) return () => {};

  const canObserve = typeof IntersectionObserver === "function";
  observer = canObserve
    ? new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const state = scopes.get(entry.target as HTMLElement);
            if (!state) continue;
            state.visible = entry.isIntersecting;
            if (state.visible && synced) {
              paint(entry.target as HTMLElement, state, current.toFixed(4));
            }
          }
        },
        { rootMargin: SCOPE_MARGIN },
      )
    : null;

  synced = false;
  for (const el of elements) {
    // Without IntersectionObserver every scope counts as visible.
    scopes.set(el, { visible: !canObserve, written: "" });
    observer?.observe(el);
  }

  return () => {
    observer?.disconnect();
    observer = null;
    clearTimeout(settleTimer);
    for (const el of scopes.keys()) el.style.removeProperty("--stage");
    scopes.clear();
    if (synced) root.style.setProperty("--stage", current.toFixed(4));
    synced = false;
  };
}

export function getStage(): number {
  return current;
}

export function getStopIndex(): number {
  return currentStop;
}

export function subscribeStop(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
