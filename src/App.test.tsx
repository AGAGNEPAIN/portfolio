import { screen } from "@testing-library/preact";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App";
import { initScrollMotion, playIntro } from "./motion/motion";
import { renderWithLang } from "./test/renderWithLang";

vi.mock("./motion/motion", () => ({
  initScrollMotion: vi.fn(() => () => {}),
  playIntro: vi.fn(() => () => {}),
  jumpToStage: vi.fn(),
  tweenToStage: vi.fn(),
}));

describe("App", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.mocked(initScrollMotion).mockClear();
    vi.mocked(playIntro).mockClear();
  });

  it("renders every section, in order, with its anchor id", () => {
    const { container } = renderWithLang(<App />);
    const ids = Array.from(container.querySelectorAll("main > [id]")).map((el) => el.id);
    expect(ids).toEqual(["top", "experiences", "stack", "contact"]);
  });

  it("renders the name, the nav and the stage scrubber", () => {
    renderWithLang(<App />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Antoine Gagnepain." }),
    ).toBeInTheDocument();
    expect(screen.getByRole("navigation")).toBeInTheDocument();
    expect(screen.getByRole("slider")).toBeInTheDocument();
  });

  it("starts scroll motion on mount and the intro once fonts time out", () => {
    vi.useFakeTimers();
    try {
      const { unmount } = renderWithLang(<App />);
      expect(initScrollMotion).toHaveBeenCalledTimes(1);
      expect(playIntro).not.toHaveBeenCalled();

      vi.advanceTimersByTime(900);
      expect(playIntro).toHaveBeenCalledTimes(1);
      unmount();
    } finally {
      vi.useRealTimers();
    }
  });
});
