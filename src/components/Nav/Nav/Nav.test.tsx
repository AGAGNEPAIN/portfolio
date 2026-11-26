import { fireEvent, screen } from "@testing-library/preact";
import { beforeEach, describe, expect, it } from "vitest";
import { renderWithLang } from "../../../test/renderWithLang";
import { Nav } from "./Nav";

describe("Nav", () => {
  beforeEach(() => localStorage.clear());

  it("links the logo to the top and the button to the contact section", () => {
    renderWithLang(<Nav />);
    expect(screen.getByRole("link", { name: "Retour en haut" })).toHaveAttribute("href", "#top");
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "#contact");
  });

  it("switches language from the nav", () => {
    renderWithLang(<Nav />);
    const en = screen.getByRole("button", { name: "EN" });
    expect(en).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(en);
    expect(en).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("link", { name: "Back to top" })).toBeInTheDocument();
    expect(document.documentElement.lang).toBe("en");
  });
});
