import { fireEvent, render, screen } from "@testing-library/preact";
import { beforeEach, describe, expect, it } from "vitest";
import { LanguageProvider, useLanguage } from "../../../i18n/LanguageContext";
import { SOCIAL_LINKS } from "../../../lib/constants/constants";
import { ContactSection } from "./ContactSection";

beforeEach(() => {
  localStorage.clear();
});

function LanguageSwitchButton() {
  const { lang, setLang } = useLanguage();
  return (
    <button type="button" onClick={() => setLang(lang === "fr" ? "en" : "fr")}>
      toggle
    </button>
  );
}

describe("ContactSection", () => {
  it("renders the title, sub copy and availability for the current language", () => {
    render(
      <LanguageProvider>
        <ContactSection />
      </LanguageProvider>,
    );
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Un produit à construire ?",
    );
    expect(
      screen.getByText(/Disponible pour un poste de Senior, Lead ou Staff Engineer/),
    ).toBeInTheDocument();
    expect(screen.getByText("Disponible")).toBeInTheDocument();
    expect(screen.getByText("Réponse sous 24 h")).toBeInTheDocument();
  });

  it("renders the CV link with the French href by default and swaps to English", () => {
    render(
      <LanguageProvider>
        <LanguageSwitchButton />
        <ContactSection />
      </LanguageProvider>,
    );
    const cvLink = screen.getByRole("link", { name: "Télécharger le CV" });
    expect(cvLink).toHaveAttribute("href", "/Antoine-Gagnepain_CV_fr.pdf");
    expect(cvLink).toHaveAttribute("download");

    fireEvent.click(screen.getByRole("button", { name: "toggle" }));

    expect(screen.getByRole("link", { name: "Download resume" })).toHaveAttribute(
      "href",
      "/Antoine-Gagnepain_CV_en.pdf",
    );
  });

  it("renders the LinkedIn and GitHub social links with correct hrefs", () => {
    render(
      <LanguageProvider>
        <ContactSection />
      </LanguageProvider>,
    );
    const linkedin = screen.getByRole("link", { name: "LinkedIn" });
    expect(linkedin).toHaveAttribute("href", SOCIAL_LINKS.linkedin);
    expect(linkedin).toHaveAttribute("target", "_blank");
    expect(linkedin.getAttribute("rel")).toContain("noopener");

    const github = screen.getByRole("link", { name: "GitHub" });
    expect(github).toHaveAttribute("href", SOCIAL_LINKS.github);
    expect(github).toHaveAttribute("target", "_blank");
    expect(github.getAttribute("rel")).toContain("noopener");
  });

  it("renders the copyright for the current year, the footer note and a way back up", () => {
    render(
      <LanguageProvider>
        <ContactSection />
      </LanguageProvider>,
    );
    expect(screen.getByText(`© ${new Date().getFullYear()} Antoine Gagnepain`)).toBeInTheDocument();
    expect(screen.getByText("Conçu et développé avec Claude Code")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Retour en haut" })).toHaveAttribute("href", "#top");
  });
});
