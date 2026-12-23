import { fireEvent, render, screen } from "@testing-library/preact";
import { beforeEach, describe, expect, it } from "vitest";
import { LanguageProvider } from "../../i18n/LanguageContext";
import { TRANSLATIONS } from "../../i18n/content";
import { Hero } from "./Hero";

function renderHero() {
  return render(
    <LanguageProvider>
      <Hero />
    </LanguageProvider>,
  );
}

describe("Hero", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("renders the name as the page heading and the portrait", () => {
    renderHero();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Antoine Gagnepain");
    expect(screen.getByRole("img", { name: "Antoine Gagnepain" })).toBeInTheDocument();
  });

  it("renders both job titles, one per half, with their supporting copy", () => {
    const { container } = renderHero();
    const t = TRANSLATIONS.fr;
    const light = container.querySelector('[data-theme="light"]') as HTMLElement;
    const dark = container.querySelector('[data-theme="dark"]') as HTMLElement;

    expect(light).toHaveTextContent(t.heroDevLines.join(" "));
    expect(light).toHaveTextContent(t.heroDevSub);
    expect(dark).toHaveTextContent(t.heroAiLines.join(" "));
    expect(dark).toHaveTextContent(t.heroAiSub);
  });

  it("shows the availability status", () => {
    renderHero();
    expect(screen.getByText(TRANSLATIONS.fr.available)).toBeInTheDocument();
  });

  it("marks the half under the mouse as focused, and clears it on leave", () => {
    const { container } = renderHero();
    const hero = container.querySelector("header") as HTMLElement;
    const dark = container.querySelector('[data-theme="dark"]') as HTMLElement;
    expect(hero.dataset.focus).toBeUndefined();

    fireEvent.mouseEnter(dark);
    expect(hero.dataset.focus).toBe("ai");

    fireEvent.mouseLeave(dark);
    expect(hero.dataset.focus).toBeUndefined();
  });
});
