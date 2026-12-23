import { fireEvent, render, screen } from "@testing-library/preact";
import { beforeEach, describe, expect, it } from "vitest";
import { LanguageProvider } from "../../../i18n/LanguageContext";
import { Nav } from "./Nav";

function renderNav() {
  return render(
    <LanguageProvider>
      <Nav />
    </LanguageProvider>,
  );
}

describe("Nav", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("links to every section of the page", () => {
    renderNav();
    expect(screen.getByRole("link", { name: "Expériences" })).toHaveAttribute(
      "href",
      "#experiences",
    );
    expect(screen.getByRole("link", { name: "Stack" })).toHaveAttribute("href", "#stack");
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "#contact");
  });

  it("offers the CV in the current language and follows the language switch", () => {
    renderNav();
    expect(screen.getByRole("link", { name: "CV" })).toHaveAttribute(
      "href",
      "/Antoine-Gagnepain_CV_fr.pdf",
    );

    fireEvent.click(screen.getByRole("button", { name: "EN" }));

    const resume = screen.getByRole("link", { name: "Resume" });
    expect(resume).toHaveAttribute("href", "/Antoine-Gagnepain_CV_en.pdf");
    expect(resume).toHaveAttribute("download");
  });

  it("labels the landmark", () => {
    renderNav();
    expect(screen.getByRole("navigation", { name: "Navigation principale" })).toBeInTheDocument();
  });
});
