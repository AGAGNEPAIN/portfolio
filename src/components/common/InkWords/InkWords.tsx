import { Fragment } from "preact";
import { useScrambleText } from "../../../hooks/useScrambleText/useScrambleText";
import { useLanguage } from "../../../i18n/LanguageContext";

interface InkWordsProps {
  text: string;
  /** Cascade offset of the first word (0..0.5). */
  o?: number;
  /** How much later the last word ships than the first. */
  spread?: number;
}

const MAX_OFFSET = 0.5;

/**
 * Stage-aware running text, one word at a time: each word is its own mockup
 * bar and inks a beat after the previous one, so the paragraph fills in as a
 * wave (see `[data-w]` in styles/stage.css).
 */
export function InkWords({ text, o = 0, spread = 0.2 }: InkWordsProps) {
  const { lang } = useLanguage();
  const words = useScrambleText(text, lang).split(" ");
  const step = words.length > 1 ? spread / (words.length - 1) : 0;

  return (
    <>
      {words.map((word, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: words of a fixed string, never reordered.
        <Fragment key={i}>
          {i > 0 && " "}
          <span data-t data-w style={{ "--o": Math.min(MAX_OFFSET, o + i * step) }}>
            {word}
          </span>
        </Fragment>
      ))}
    </>
  );
}
