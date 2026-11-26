import { screen } from "@testing-library/preact";
import { beforeEach, describe, expect, it } from "vitest";
import { TRANSLATIONS } from "../../../i18n/content";
import { renderWithLang } from "../../../test/renderWithLang";
import { paragraphWithText } from "../../../test/splitText";
import { Hero } from "./Hero";

describe("Hero", () => {
  beforeEach(() => localStorage.clear());

  it("names the page heading with the full name, however the letters are split", () => {
    renderWithLang(<Hero />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveAccessibleName("Antoine Gagnepain.");
  });

  it("shows role, pitch and key facts", () => {
    renderWithLang(<Hero />);
    const fr = TRANSLATIONS.fr;
    expect(screen.getByText(fr.heroRole)).toBeInTheDocument();
    expect(screen.getByText(paragraphWithText(fr.heroPitch))).toBeInTheDocument();
    expect(screen.getByText("TypeScript & PHP")).toBeInTheDocument();
    expect(screen.getByText(fr.heroSince)).toBeInTheDocument();
    expect(screen.getByText(fr.heroLangs)).toBeInTheDocument();
    expect(screen.getByText(fr.heroAvail)).toBeInTheDocument();
  });

  it("renders the portrait with alt text", () => {
    renderWithLang(<Hero />);
    expect(screen.getByAltText("Antoine Gagnepain")).toBeInTheDocument();
  });

  it("keeps sticky notes out of the accessibility tree", () => {
    const { container } = renderWithLang(<Hero />);
    const notes = container.querySelectorAll("[data-postit]");
    expect(notes.length).toBeGreaterThan(0);
    for (const note of notes) expect(note.closest("[aria-hidden='true']")).not.toBeNull();
  });
});
