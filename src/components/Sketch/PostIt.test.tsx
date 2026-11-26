import { render } from "@testing-library/preact";
import { describe, expect, it } from "vitest";
import { PostIt } from "./PostIt";

describe("PostIt", () => {
  it("renders a decorative note hidden from assistive tech", () => {
    const { container, getByText } = render(
      <PostIt text="Le plus récent d'abord" tilt={5} o={0.2} />,
    );
    const slot = container.firstElementChild as HTMLElement;
    expect(slot).toHaveAttribute("aria-hidden", "true");
    expect(slot.style.getPropertyValue("--tilt")).toBe("5deg");
    expect(slot.style.getPropertyValue("--o")).toBe("0.2");
    expect(getByText("Le plus récent d'abord")).toHaveAttribute("data-postit");
  });
});
