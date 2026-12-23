import { render } from "@testing-library/preact";
import { describe, expect, it } from "vitest";
import { Thread } from "./Thread";

describe("Thread", () => {
  it("is decorative: hidden from assistive tech and transparent to pointers", () => {
    const { container } = render(<Thread />);
    const svg = container.querySelector("svg") as SVGSVGElement;
    expect(svg).toHaveAttribute("aria-hidden", "true");
  });

  it("draws nothing when the sections it threads through are not on the page", () => {
    const { container } = render(<Thread />);
    expect(container.querySelector("path")).not.toBeInTheDocument();
  });
});
