import { render } from "preact";
import { App } from "./App";
import { LanguageProvider } from "./i18n/LanguageContext";
import "./styles/global.css";

function Root() {
  return (
    <LanguageProvider>
      <App />
    </LanguageProvider>
  );
}

if (typeof window !== "undefined") {
  const root = document.getElementById("app");
  if (!root) throw new Error("Missing #app root element");
  // `render` diffs against the prerendered markup already in #app and reuses it.
  render(<Root />, root);
}

/**
 * Called by the build (see `prerender` in vite.config.ts) to write the page's
 * content into index.html, so crawlers and link previews read it without
 * running any script. The renderer is imported here so it stays out of the
 * bundle the browser downloads.
 */
export async function prerender() {
  const { renderToString } = await import("preact-render-to-string");
  return { html: renderToString(<Root />) };
}
