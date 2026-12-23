import { render, screen } from "@testing-library/preact";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "../../../i18n/LanguageContext";
import { TRANSLATIONS } from "../../../i18n/content";
import { ExperiencesSection } from "./ExperiencesSection";

describe("ExperiencesSection", () => {
  it("renders the section title for the current (default, French) language", () => {
    render(
      <LanguageProvider>
        <ExperiencesSection />
      </LanguageProvider>,
    );
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(TRANSLATIONS.fr.expTitle);
  });

  it("renders one item per experience in the current language's translation", () => {
    const { container } = render(
      <LanguageProvider>
        <ExperiencesSection />
      </LanguageProvider>,
    );
    expect(container.querySelectorAll("article")).toHaveLength(TRANSLATIONS.fr.experiences.length);
    for (const experience of TRANSLATIONS.fr.experiences) {
      expect(screen.getByText(experience.company)).toBeInTheDocument();
    }
  });
});
