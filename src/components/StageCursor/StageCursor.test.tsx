import { act, fireEvent, render } from "@testing-library/preact";
import { afterEach, describe, expect, it, vi } from "vitest";
import { setStage } from "../../stage/stageStore";
import { StageCursor } from "./StageCursor";

function mockPointer(fine: boolean) {
  window.matchMedia = vi.fn((query: string) => ({
    matches: fine && query.includes("pointer: fine"),
  })) as unknown as typeof window.matchMedia;
}

describe("StageCursor", () => {
  const originalMatchMedia = window.matchMedia;

  afterEach(() => {
    window.matchMedia = originalMatchMedia;
    setStage(2);
  });

  it("renders nothing and keeps the native cursor on touch devices", () => {
    mockPointer(false);
    const { container } = render(<StageCursor />);
    expect(container).toBeEmptyDOMElement();
    expect(document.documentElement.dataset.cursor).toBeUndefined();
  });

  it("takes over the cursor on mouse-like pointers and gives it back on unmount", () => {
    mockPointer(true);
    const { container, unmount } = render(<StageCursor />);
    expect(container.querySelector("[data-mode]")).not.toBeNull();
    expect(document.documentElement.dataset.cursor).toBe("");

    unmount();
    expect(document.documentElement.dataset.cursor).toBeUndefined();
  });

  it("switches tool with the build stage", () => {
    mockPointer(true);
    setStage(2);
    const { container } = render(<StageCursor />);
    const cursor = container.querySelector("[data-mode]") as HTMLElement;
    expect(cursor.dataset.mode).toBe("prod");

    act(() => setStage(1));
    expect(cursor.dataset.mode).toBe("mock");

    act(() => setStage(0));
    expect(cursor.dataset.mode).toBe("idea");
  });

  it("opens over interactive elements and marks draggable ones", () => {
    mockPointer(true);
    const { container } = render(
      <>
        <button type="button">Copier</button>
        <div role="slider" tabIndex={0} aria-valuenow={0} aria-valuemin={0} aria-valuemax={2} />
        <p>Texte</p>
        <StageCursor />
      </>,
    );
    const cursor = container.querySelector("[data-mode]") as HTMLElement;
    const move = (target: Element) =>
      fireEvent(target, new MouseEvent("pointermove", { bubbles: true, clientX: 10, clientY: 10 }));

    move(container.querySelector("button") as Element);
    expect(cursor).toHaveAttribute("data-hover");
    expect(cursor).not.toHaveAttribute("data-drag");

    move(container.querySelector("[role='slider']") as Element);
    expect(cursor).toHaveAttribute("data-drag");

    move(container.querySelector("p") as Element);
    expect(cursor).not.toHaveAttribute("data-hover");
    expect(cursor).not.toHaveAttribute("data-drag");
  });
});
