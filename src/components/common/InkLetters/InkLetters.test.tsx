import { screen } from "@testing-library/preact";
import { describe, expect, it } from "vitest";
import { renderWithLang } from "../../../test/renderWithLang";
import { InkLetters } from "./InkLetters";

describe("InkLetters", () => {
  it("exposes the text once to assistive tech and hides the split letters", () => {
    renderWithLang(
      <h2>
        <InkLetters text="Un produit" />
      </h2>,
    );
    expect(screen.getByRole("heading", { name: "Un produit" })).toBeInTheDocument();
    expect(screen.getByText("Un produit")).toHaveClass("sr-only");
  });

  it("renders one flap per letter, grouped by word, each shipping later than the last", () => {
    const { container } = renderWithLang(<InkLetters text="Un produit" o={0.1} step={0.02} />);
    const words = container.querySelectorAll("[data-letters]");
    expect(Array.from(words, (w) => w.textContent)).toEqual(["Un", "produit"]);

    const letters = Array.from(container.querySelectorAll<HTMLElement>("[data-l]"));
    expect(letters).toHaveLength(9);
    const offsets = letters.map((l) => Number(l.style.getPropertyValue("--o")));
    expect(offsets[0]).toBeCloseTo(0.1);
    expect(offsets[8]).toBeCloseTo(0.26);
    expect(offsets).toEqual([...offsets].sort((a, b) => a - b));
  });

  it("never pushes a letter past the last cascade slot", () => {
    const { container } = renderWithLang(
      <InkLetters text="Bordeaux Métropole" o={0.4} step={0.1} />,
    );
    const offsets = Array.from(container.querySelectorAll<HTMLElement>("[data-l]"), (l) =>
      Number(l.style.getPropertyValue("--o")),
    );
    expect(Math.max(...offsets)).toBe(0.5);
  });
});
