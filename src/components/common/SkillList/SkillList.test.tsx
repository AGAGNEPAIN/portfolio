import { render, screen } from "@testing-library/preact";
import { describe, expect, it } from "vitest";
import { LanguageProvider } from "../../../i18n/LanguageContext";
import type { SkillItem } from "../../../i18n/types";
import { SkillList } from "./SkillList";

const items: SkillItem[] = [
  { name: "TypeScript", level: "expert" },
  { name: "Docker", level: "advanced" },
  { name: "GCP", level: "solid" },
];

describe("SkillList", () => {
  it("renders each skill with its translated level", () => {
    render(
      <LanguageProvider>
        <SkillList items={items} />
      </LanguageProvider>,
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(items.length);
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
    expect(screen.getByText("Expert")).toBeInTheDocument();
    expect(screen.getByText("Avancé")).toBeInTheDocument();
    expect(screen.getByText("Solide")).toBeInTheDocument();
  });

  it("fills a higher level further than a lower one", () => {
    const { container } = render(
      <LanguageProvider>
        <SkillList items={items} />
      </LanguageProvider>,
    );
    const widths = Array.from(container.querySelectorAll<HTMLElement>("[aria-hidden] > span")).map(
      (fill) => Number.parseFloat(fill.style.width),
    );
    expect(widths).toHaveLength(3);
    expect(widths[0]).toBeGreaterThan(widths[1]);
    expect(widths[1]).toBeGreaterThan(widths[2]);
  });
});
