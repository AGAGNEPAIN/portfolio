import { fireEvent, render, screen } from "@testing-library/preact";
import { beforeEach, describe, expect, it } from "vitest";
import { LanguageProvider, useLanguage } from "../../../i18n/LanguageContext";
import { CvLink } from "./CvLink";

function ToggleLanguage() {
  const { lang, setLang } = useLanguage();
  return (
    <button type="button" onClick={() => setLang(lang === "fr" ? "en" : "fr")}>
      toggle
    </button>
  );
}

describe("CvLink", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("downloads the French CV by default, under a readable file name", () => {
    render(
      <LanguageProvider>
        <CvLink className="extra">CV</CvLink>
      </LanguageProvider>,
    );
    const link = screen.getByRole("link", { name: "CV" });
    expect(link).toHaveAttribute("href", "/Antoine-Gagnepain_CV_fr.pdf");
    expect(link).toHaveAttribute("download", "Antoine Gagnepain - CV.pdf");
    expect(link.classList.contains("extra")).toBe(true);
  });

  it("follows the current language", () => {
    render(
      <LanguageProvider>
        <ToggleLanguage />
        <CvLink>CV</CvLink>
      </LanguageProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "toggle" }));
    const link = screen.getByRole("link", { name: "CV" });
    expect(link).toHaveAttribute("href", "/Antoine-Gagnepain_CV_en.pdf");
    expect(link).toHaveAttribute("download", "Antoine Gagnepain - Resume.pdf");
  });
});
