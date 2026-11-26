import { act, fireEvent, screen } from "@testing-library/preact";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { jumpToStage, tweenToStage } from "../../motion/motion";
import { setStage } from "../../stage/stageStore";
import { renderWithLang } from "../../test/renderWithLang";
import { StageScrubber } from "./StageScrubber";

vi.mock("../../motion/motion", () => ({
  jumpToStage: vi.fn(),
  tweenToStage: vi.fn(),
}));

/**
 * jsdom has no PointerEvent, so Preact registers these handlers under their
 * JSX-cased name ("PointerDown"); a MouseEvent of that type carries clientX.
 */
function pointer(el: HTMLElement, type: "Down" | "Move" | "Up", clientX: number) {
  for (const name of [`Pointer${type}`, `pointer${type.toLowerCase()}`]) {
    fireEvent(el, new MouseEvent(name, { clientX, bubbles: true }));
  }
}

function trackRect(slider: HTMLElement) {
  slider.getBoundingClientRect = () => ({ left: 0, top: 0, width: 300, height: 50 }) as DOMRect;
}

describe("StageScrubber", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.mocked(jumpToStage).mockClear();
    vi.mocked(tweenToStage).mockClear();
    setStage(2);
  });

  afterEach(() => setStage(2));

  it("exposes a labelled slider that reports the current stop", () => {
    renderWithLang(<StageScrubber />);
    const slider = screen.getByRole("slider", { name: "Stade de construction du site" });
    expect(slider).toHaveAttribute("aria-valuenow", "2");
    expect(slider).toHaveAttribute("aria-valuetext", "Prod");

    act(() => setStage(0));
    expect(slider).toHaveAttribute("aria-valuenow", "0");
    expect(slider).toHaveAttribute("aria-valuetext", "Idée");
  });

  it("steps between stops with the arrow, Home and End keys", () => {
    renderWithLang(<StageScrubber />);
    const slider = screen.getByRole("slider");

    fireEvent.keyDown(slider, { key: "ArrowLeft" });
    expect(tweenToStage).toHaveBeenLastCalledWith(1);

    fireEvent.keyDown(slider, { key: "ArrowRight" });
    expect(tweenToStage).toHaveBeenLastCalledWith(2);

    fireEvent.keyDown(slider, { key: "Home" });
    expect(tweenToStage).toHaveBeenLastCalledWith(0);

    fireEvent.keyDown(slider, { key: "End" });
    expect(tweenToStage).toHaveBeenLastCalledWith(2);
  });

  it("ignores unrelated keys", () => {
    renderWithLang(<StageScrubber />);
    fireEvent.keyDown(screen.getByRole("slider"), { key: "a" });
    expect(tweenToStage).not.toHaveBeenCalled();
  });

  it("follows the pointer while dragging and snaps to the nearest stop on release", () => {
    renderWithLang(<StageScrubber />);
    const slider = screen.getByRole("slider");
    trackRect(slider);

    // Stop centres sit at 1/6, 3/6 and 5/6 of the 300px track: 50, 150, 250.
    pointer(slider, "Down", 250);
    expect(tweenToStage).toHaveBeenLastCalledWith(2, 0.25);

    pointer(slider, "Move", 150);
    expect(vi.mocked(jumpToStage).mock.lastCall?.[0]).toBeCloseTo(1);

    pointer(slider, "Up", 70);
    expect(tweenToStage).toHaveBeenLastCalledWith(0, 0.7, "back.out(2.4)");
  });

  it("does not react to pointer moves when not dragging", () => {
    renderWithLang(<StageScrubber />);
    const slider = screen.getByRole("slider");
    trackRect(slider);
    pointer(slider, "Move", 150);
    expect(jumpToStage).not.toHaveBeenCalled();
  });
});
