import { cleanup } from "@testing-library/preact";
import { afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";

// jsdom has no matchMedia; default to "no query matches" so components can mount.
if (typeof window.matchMedia !== "function") {
  window.matchMedia = ((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  })) as typeof window.matchMedia;
}

// jsdom has no canvas backend: report "no context" quietly instead of logging an error.
HTMLCanvasElement.prototype.getContext = (() =>
  null) as typeof HTMLCanvasElement.prototype.getContext;

afterEach(() => {
  cleanup();
});
