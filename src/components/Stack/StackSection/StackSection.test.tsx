import { screen, within } from "@testing-library/preact";
import { beforeEach, describe, expect, it } from "vitest";
import { STACK_GROUPS, TRANSLATIONS } from "../../../i18n/content";
import { renderWithLang } from "../../../test/renderWithLang";
import { StackSection } from "./StackSection";

describe("StackSection", () => {
  beforeEach(() => localStorage.clear());

  it("renders a heading per group and a tile per tool", () => {
    renderWithLang(<StackSection />);
    const labels = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(labels).toEqual(STACK_GROUPS.map((g) => TRANSLATIONS.fr.groupLabels[g.key]));

    const total = STACK_GROUPS.reduce((sum, g) => sum + g.items.length, 0);
    expect(screen.getAllByTestId("stack-tile")).toHaveLength(total);
  });

  it("shows each level in words and as filled meter steps", () => {
    renderWithLang(<StackSection />);
    const tiles = screen.getAllByTestId("stack-tile");
    const tileFor = (name: string) => {
      const tile = tiles.find((el) => within(el).queryByText(name));
      if (!tile) throw new Error(`No tile for ${name}`);
      return within(tile);
    };

    const expert = tileFor("TypeScript");
    expect(expert.getByText("Expert")).toBeInTheDocument();
    expect(expert.getAllByTestId("stack-step-on")).toHaveLength(3);

    const advanced = tileFor("PostgreSQL");
    expect(advanced.getByText("Avancé")).toBeInTheDocument();
    expect(advanced.getAllByTestId("stack-step-on")).toHaveLength(2);

    const solid = tileFor("GCP / AWS");
    expect(solid.getByText("Solide")).toBeInTheDocument();
    expect(solid.getAllByTestId("stack-step-on")).toHaveLength(1);
    expect(solid.getAllByTestId("stack-step-off")).toHaveLength(2);
  });
});
