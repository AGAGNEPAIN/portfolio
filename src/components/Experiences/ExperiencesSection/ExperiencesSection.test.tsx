import { screen } from "@testing-library/preact";
import { beforeEach, describe, expect, it } from "vitest";
import { TRANSLATIONS } from "../../../i18n/content";
import { renderWithLang } from "../../../test/renderWithLang";
import { paragraphWithText } from "../../../test/splitText";
import { ExperiencesSection } from "./ExperiencesSection";

describe("ExperiencesSection", () => {
  beforeEach(() => localStorage.clear());

  it("renders one sheet per experience, most recent first", () => {
    renderWithLang(<ExperiencesSection />);
    // Each company is spelled once for assistive tech, then letter by letter for display.
    const companies = screen
      .getAllByRole("heading", { level: 3 })
      .map((h) => h.querySelector(".sr-only")?.textContent);
    expect(companies).toEqual(TRANSLATIONS.fr.experiences.map((e) => e.company));
  });

  it("shows period, summary and every point", () => {
    renderWithLang(<ExperiencesSection />);
    for (const experience of TRANSLATIONS.fr.experiences) {
      expect(screen.getByText(experience.period)).toBeInTheDocument();
      expect(screen.getByText(paragraphWithText(experience.summary))).toBeInTheDocument();
      for (const point of experience.points) {
        expect(screen.getByText(point.text)).toBeInTheDocument();
      }
    }
  });

  it("marks the title and each sheet to ship on scroll", () => {
    const { container } = renderWithLang(<ExperiencesSection />);
    expect(container.querySelectorAll("article[data-ship]")).toHaveLength(
      TRANSLATIONS.fr.experiences.length,
    );
    expect(container.querySelector("h2[data-ship]")).not.toBeNull();
  });
});
