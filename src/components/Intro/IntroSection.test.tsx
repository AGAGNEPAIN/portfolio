import { render, screen } from "@testing-library/preact";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "../../i18n/LanguageContext";
import { TRANSLATIONS } from "../../i18n/content";
import { IntroSection } from "./IntroSection";

describe("IntroSection", () => {
  it("renders the whole pitch as one readable sentence, plus the location and languages", () => {
    const { container } = render(
      <LanguageProvider>
        <IntroSection />
      </LanguageProvider>,
    );
    const t = TRANSLATIONS.fr;
    // Split into one span per word for the scroll-linked effect; the text must survive intact.
    expect(container.querySelector("p")?.textContent?.trim()).toBe(t.heroPitch);
    expect(screen.getByText(t.heroSince)).toBeInTheDocument();
    expect(screen.getByText(t.heroLangs)).toBeInTheDocument();
  });
});
