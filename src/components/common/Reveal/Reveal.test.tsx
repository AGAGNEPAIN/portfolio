import { render, screen } from "@testing-library/preact";
import { act } from "preact/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { Reveal } from "./Reveal";
import styles from "./Reveal.module.css";

type ObserverCallback = (entries: Pick<IntersectionObserverEntry, "isIntersecting">[]) => void;

function mockIntersectionObserver() {
  const callbacks: ObserverCallback[] = [];
  class FakeIntersectionObserver {
    constructor(callback: ObserverCallback) {
      callbacks.push(callback);
    }
    observe() {}
    disconnect() {}
  }
  // @ts-expect-error - partial mock is sufficient for these tests
  window.IntersectionObserver = FakeIntersectionObserver;
  return callbacks;
}

describe("Reveal", () => {
  const original = window.IntersectionObserver;

  afterEach(() => {
    window.IntersectionObserver = original;
  });

  it("stays hidden until its content enters view, then becomes visible", () => {
    const callbacks = mockIntersectionObserver();
    render(<Reveal>content</Reveal>);
    const el = screen.getByText("content");
    expect(el.classList.contains(styles.rise)).toBe(true);
    expect(el.classList.contains(styles.visible)).toBe(false);

    act(() => {
      callbacks[0]([{ isIntersecting: true }]);
    });
    expect(el.classList.contains(styles.visible)).toBe(true);
  });

  it("shows its content straight away when IntersectionObserver is unavailable", () => {
    // @ts-expect-error - simulating a runtime without the API
    window.IntersectionObserver = undefined;
    render(<Reveal>content</Reveal>);
    expect(screen.getByText("content").classList.contains(styles.visible)).toBe(true);
  });

  it("renders the requested tag, class and stagger delay", () => {
    mockIntersectionObserver();
    render(
      <Reveal as="h2" delay={240} className="extra">
        title
      </Reveal>,
    );
    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading.classList.contains("extra")).toBe(true);
    expect(heading.style.getPropertyValue("--reveal-delay")).toBe("240ms");
  });

  it("wraps masked content in an inner element that slides", () => {
    mockIntersectionObserver();
    render(<Reveal variant="mask">title</Reveal>);
    const inner = screen.getByText("title");
    expect(inner.classList.contains(styles.inner)).toBe(true);
    expect(inner.parentElement?.classList.contains(styles.mask)).toBe(true);
  });
});
