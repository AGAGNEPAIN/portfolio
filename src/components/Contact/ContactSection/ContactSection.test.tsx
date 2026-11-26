import { fireEvent, screen, waitFor } from "@testing-library/preact";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TRANSLATIONS } from "../../../i18n/content";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "../../../lib/constants/constants";
import { renderWithLang } from "../../../test/renderWithLang";
import { paragraphWithText } from "../../../test/splitText";
import { ContactSection } from "./ContactSection";

describe("ContactSection", () => {
  beforeEach(() => localStorage.clear());

  it("shows the question, the sub-line and the footer meta", () => {
    renderWithLang(<ContactSection />);
    const fr = TRANSLATIONS.fr;
    expect(screen.getByRole("heading", { level: 2, name: fr.contactTitle })).toBeInTheDocument();
    expect(screen.getByText(paragraphWithText(fr.contactSub))).toBeInTheDocument();
    expect(screen.getByText(fr.contactReply, { exact: false })).toBeInTheDocument();
    expect(screen.getByText("© 2026 Antoine Gagnepain")).toBeInTheDocument();
    expect(screen.getByText(fr.footerNote)).toBeInTheDocument();
  });

  it("links to the French CV, LinkedIn and GitHub", () => {
    renderWithLang(<ContactSection />);
    const cv = screen.getByRole("link", { name: TRANSLATIONS.fr.cvLabel });
    expect(cv.getAttribute("href")).toMatch(/Antoine-Gagnepain_CV_fr\.pdf$/);
    expect(cv).toHaveAttribute("download", "Antoine Gagnepain - CV.pdf");

    const linkedin = screen.getByRole("link", { name: "LinkedIn" });
    expect(linkedin).toHaveAttribute("href", SOCIAL_LINKS.linkedin);
    expect(linkedin).toHaveAttribute("rel", "noreferrer noopener");
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      SOCIAL_LINKS.github,
    );
  });

  it("serves the English resume when the language is English", () => {
    localStorage.setItem("ag-lang", "en");
    renderWithLang(<ContactSection />);
    const cv = screen.getByRole("link", { name: TRANSLATIONS.en.cvLabel });
    expect(cv.getAttribute("href")).toMatch(/Antoine-Gagnepain_CV_en\.pdf$/);
    expect(cv).toHaveAttribute("download", "Antoine Gagnepain - Resume.pdf");
  });

  it("copies the email and confirms it", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });

    renderWithLang(<ContactSection />);
    fireEvent.click(screen.getByRole("button", { name: new RegExp(CONTACT_EMAIL) }));

    expect(writeText).toHaveBeenCalledWith(CONTACT_EMAIL);
    await waitFor(() => expect(screen.getByText(TRANSLATIONS.fr.copiedLabel)).toBeInTheDocument());
  });
});
