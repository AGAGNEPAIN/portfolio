import { render, screen } from "@testing-library/preact";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "../../i18n/LanguageContext";
import { STACK_GROUPS, TRANSLATIONS } from "../../i18n/content";
import { StackSection } from "./StackSection";

function renderStack() {
  return render(
    <LanguageProvider>
      <StackSection />
    </LanguageProvider>,
  );
}

describe("StackSection", () => {
  const t = TRANSLATIONS.fr;

  it("renders the section title for the current language", () => {
    renderStack();
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(t.stackTitle);
  });

  it("renders every group with its skills, AI tooling included", () => {
    renderStack();
    for (const group of STACK_GROUPS) {
      expect(screen.getByRole("heading", { name: t.groupLabels[group.key] })).toBeInTheDocument();
      for (const skill of group.items) {
        expect(screen.getByText(skill.name)).toBeInTheDocument();
      }
    }
  });
});
