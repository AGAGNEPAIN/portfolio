import { fireEvent, render, screen } from "@testing-library/preact";
import { act } from "preact/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "../../i18n/LanguageContext";
import { Companion } from "./Companion";
import styles from "./Companion.module.css";

/** A stand-in page: a hero and one dark section, with rects the test controls. */
function setupPage({ heroBottom, darkTop }: { heroBottom: number; darkTop: number }) {
  const hero = document.createElement("header");
  hero.id = "top";
  hero.getBoundingClientRect = () => ({ top: heroBottom - 800, bottom: heroBottom }) as DOMRect;
  const dark = document.createElement("section");
  dark.dataset.theme = "dark";
  dark.getBoundingClientRect = () => ({ top: darkTop, bottom: darkTop + 2000 }) as DOMRect;
  document.body.append(hero, dark);
  return () => {
    hero.remove();
    dark.remove();
  };
}

function renderCompanion() {
  const view = render(
    <LanguageProvider>
      <Companion />
    </LanguageProvider>,
  );
  const root = view.container.firstElementChild as HTMLElement;
  // The disc sits near the bottom of an 800px-high viewport.
  root.getBoundingClientRect = () => ({ top: 700, height: 60 }) as DOMRect;
  return { ...view, root };
}

function scroll() {
  act(() => {
    window.dispatchEvent(new Event("scroll"));
    vi.advanceTimersByTime(20);
  });
}

describe("Companion", () => {
  let cleanupPage = () => {};

  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
    Object.defineProperty(window, "innerHeight", { value: 800, configurable: true });
  });

  afterEach(() => {
    cleanupPage();
    vi.useRealTimers();
  });

  it("stays hidden while the hero is on screen and appears once it has scrolled away", () => {
    cleanupPage = setupPage({ heroBottom: 800, darkTop: 5000 });
    const { root } = renderCompanion();
    expect(root.classList.contains(styles.visible)).toBe(false);
    expect(screen.getByRole("button", { hidden: true })).toHaveAttribute("tabindex", "-1");

    cleanupPage();
    cleanupPage = setupPage({ heroBottom: 100, darkTop: 5000 });
    scroll();
    expect(root.classList.contains(styles.visible)).toBe(true);
    expect(screen.getByRole("button", { hidden: true })).toHaveAttribute("tabindex", "0");
  });

  it("takes the tone of the section under it", () => {
    cleanupPage = setupPage({ heroBottom: 100, darkTop: 5000 });
    const { root } = renderCompanion();
    scroll();
    expect(root.dataset.tone).toBe("light");

    cleanupPage();
    cleanupPage = setupPage({ heroBottom: -3000, darkTop: 0 });
    scroll();
    expect(root.dataset.tone).toBe("dark");
  });

  it("opens the navigation, in the theme opposite to the section, and closes on Escape", () => {
    cleanupPage = setupPage({ heroBottom: 100, darkTop: 5000 });
    renderCompanion();
    scroll();
    const button = screen.getByRole("button", { name: "Ouvrir la navigation", hidden: true });
    expect(button).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(button);
    const menu = screen.getByRole("navigation", { hidden: true });
    expect(menu.dataset.theme).toBe("dark");
    expect(screen.getByRole("link", { name: "Expériences", hidden: true })).toHaveAttribute(
      "href",
      "#experiences",
    );
    expect(screen.getByRole("link", { name: "Retour en haut", hidden: true })).toHaveAttribute(
      "href",
      "#top",
    );
    expect(button).toHaveAttribute("aria-expanded", "true");

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("navigation", { hidden: true })).not.toBeInTheDocument();
  });

  it("closes the navigation once a link is followed", () => {
    cleanupPage = setupPage({ heroBottom: 100, darkTop: 5000 });
    renderCompanion();
    scroll();

    fireEvent.click(screen.getByRole("button", { hidden: true }));
    fireEvent.click(screen.getByRole("link", { name: "Stack", hidden: true }));
    expect(screen.queryByRole("navigation", { hidden: true })).not.toBeInTheDocument();
  });

  it("closes the navigation on a press outside it", () => {
    cleanupPage = setupPage({ heroBottom: 100, darkTop: 5000 });
    renderCompanion();
    scroll();

    fireEvent.click(screen.getByRole("button", { hidden: true }));
    // Dispatched by hand: this jsdom has no PointerEvent, so fireEvent.pointerDown reaches nothing.
    act(() => {
      document.body.dispatchEvent(new Event("pointerdown", { bubbles: true }));
    });
    expect(screen.queryByRole("navigation", { hidden: true })).not.toBeInTheDocument();
  });
});
