import { render, screen } from "@testing-library/preact";
import { describe, expect, it } from "vitest";
import { App } from "./App";
import { LanguageProvider } from "./i18n/LanguageContext";

function renderApp() {
  return render(
    <LanguageProvider>
      <App />
    </LanguageProvider>,
  );
}

describe("App", () => {
  it("renders every top-level section", () => {
    renderApp();
    for (const id of ["top", "experiences", "stack", "contact"]) {
      expect(document.getElementById(id)).toBeInTheDocument();
    }
  });

  it("exposes a single h1 carrying the name", () => {
    renderApp();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Antoine Gagnepain");
  });
});
