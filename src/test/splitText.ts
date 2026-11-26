/**
 * Matcher for text that is rendered one word per element (InkWords): finds
 * the paragraph whose whole text content is `text`.
 */
export function paragraphWithText(text: string) {
  return (_content: string, element: Element | null): boolean =>
    element?.tagName === "P" && element.textContent === text;
}
