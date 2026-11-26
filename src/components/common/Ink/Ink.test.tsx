import { render } from "@testing-library/preact";
import { describe, expect, it } from "vitest";
import { Ink } from "./Ink";

describe("Ink", () => {
  it("wraps text in a stage-aware span carrying its cascade offset", () => {
    const { getByText } = render(<Ink o={0.3}>Bordeaux</Ink>);
    const span = getByText("Bordeaux");
    expect(span).toHaveAttribute("data-t");
    expect(span.style.getPropertyValue("--o")).toBe("0.3");
  });

  it("defaults to no offset", () => {
    const { getByText } = render(<Ink>Bordeaux</Ink>);
    expect(getByText("Bordeaux").style.getPropertyValue("--o")).toBe("0");
  });
});
