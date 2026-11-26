import { screen } from "@testing-library/preact";
import { beforeEach, describe, expect, it } from "vitest";
import { TECH_HIGHLIGHTS } from "../../lib/constants/constants";
import { renderWithLang } from "../../test/renderWithLang";
import { TechField } from "./TechField";

describe("TechField", () => {
  beforeEach(() => localStorage.clear());

  it("lists every headline technology as readable text", () => {
    renderWithLang(<TechField />);
    expect(screen.getAllByRole("listitem")).toHaveLength(TECH_HIGHLIGHTS.length);
    for (const item of TECH_HIGHLIGHTS) expect(screen.getByText(item)).toBeInTheDocument();
  });

  it("splits each name into per-letter spans kept out of the accessibility tree", () => {
    const { container } = renderWithLang(<TechField />);
    const letters = container.querySelectorAll("[data-letter]");
    expect(letters).toHaveLength(TECH_HIGHLIGHTS.join("").length);
    for (const letter of letters) expect(letter.closest("[aria-hidden='true']")).not.toBeNull();
  });

  it("keeps spaces inside a name as non-breaking so they hold their width", () => {
    const { container } = renderWithLang(<TechField />);
    const texts = Array.from(container.querySelectorAll("[data-letter]"), (el) => el.textContent);
    expect(texts).not.toContain(" ");
    expect(texts).toContain("\u00a0");
  });

  it("puts no separator after the last word", () => {
    const { container } = renderWithLang(<TechField />);
    const words = container.querySelectorAll("[data-word]");
    const last = words[words.length - 1];
    // sr-only text + letters wrapper, no trailing dot
    expect(last.children).toHaveLength(2);
    expect(words[0].children).toHaveLength(3);
  });
});
