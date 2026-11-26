import { describe, expect, it } from "vitest";
import { renderWithLang } from "../../../test/renderWithLang";
import { InkWords } from "./InkWords";

describe("InkWords", () => {
  it("keeps the sentence readable as plain text", () => {
    const { container } = renderWithLang(
      <p>
        <InkWords text="Je construis des produits" />
      </p>,
    );
    expect(container.querySelector("p")).toHaveTextContent("Je construis des produits");
  });

  it("spreads the words over the cascade, first to last", () => {
    const { container } = renderWithLang(<InkWords text="un deux trois" o={0.1} spread={0.2} />);
    const words = Array.from(container.querySelectorAll<HTMLElement>("[data-w]"));
    expect(words.map((w) => w.textContent)).toEqual(["un", "deux", "trois"]);
    const offsets = words.map((w) => Number(w.style.getPropertyValue("--o")));
    expect(offsets[0]).toBeCloseTo(0.1);
    expect(offsets[1]).toBeCloseTo(0.2);
    expect(offsets[2]).toBeCloseTo(0.3);
  });

  it("handles a single word without dividing by zero", () => {
    const { container } = renderWithLang(<InkWords text="Stack" o={0.25} />);
    const word = container.querySelector<HTMLElement>("[data-w]");
    expect(Number(word?.style.getPropertyValue("--o"))).toBeCloseTo(0.25);
  });
});
