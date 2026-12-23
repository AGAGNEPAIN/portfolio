import { cleanup } from "@testing-library/preact";
import { afterEach } from "vitest";
import "@testing-library/jest-dom/vitest";

// Recent Node versions define their own `localStorage` global, which is undefined
// unless Node is given a storage file, and it shadows jsdom's. Fall back to an
// in-memory store so tests behave the same on every Node version.
if (typeof globalThis.localStorage?.clear !== "function") {
  const store = new Map<string, string>();
  const memoryStorage: Storage = {
    get length() {
      return store.size;
    },
    clear: () => store.clear(),
    getItem: (key) => store.get(key) ?? null,
    key: (index) => Array.from(store.keys())[index] ?? null,
    removeItem: (key) => {
      store.delete(key);
    },
    setItem: (key, value) => {
      store.set(key, String(value));
    },
  };
  Object.defineProperty(globalThis, "localStorage", { value: memoryStorage, configurable: true });
}

afterEach(() => {
  cleanup();
});
