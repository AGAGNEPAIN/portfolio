import { render } from "@testing-library/preact";
import type { ComponentChildren } from "preact";
import { LanguageProvider } from "../i18n/LanguageContext";

/** Renders `ui` inside the language provider (French unless localStorage says otherwise). */
export function renderWithLang(ui: ComponentChildren) {
  return render(<LanguageProvider>{ui}</LanguageProvider>);
}
