import { Fragment } from "preact";
import { useScrambleText } from "../../../hooks/useScrambleText/useScrambleText";
import { useLanguage } from "../../../i18n/LanguageContext";

interface InkLettersProps {
  text: string;
  /** Cascade offset of the first letter (0..0.5). */
  o?: number;
  /** Extra offset per letter: the fold travels along the text. */
  step?: number;
}

const NBSP = " ";
const MAX_OFFSET = 0.5;

/**
 * Big stage-aware type, one letter at a time: each letter is its own mockup
 * bar and folds into ink a beat after the previous one (see `[data-l]` in
 * styles/stage.css) and stretches toward the pointer (`data-elastic`, driven
 * from App). Screen readers get the plain text once.
 */
export function InkLetters({ text, o = 0, step = 0.025 }: InkLettersProps) {
  const { lang } = useLanguage();
  const shown = useScrambleText(text, lang);
  let index = 0;

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {shown.split(" ").map((word, wordIndex) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: words of a fixed string, never reordered.
          <Fragment key={wordIndex}>
            {wordIndex > 0 && " "}
            <span data-letters>
              {word.split("").map((letter, letterIndex) => {
                const offset = Math.min(MAX_OFFSET, o + index * step);
                index += 1;
                if (letter === NBSP) return letter;
                return (
                  // biome-ignore lint/suspicious/noArrayIndexKey: letters of a fixed string, never reordered.
                  <span key={letterIndex} data-t data-l data-elastic style={{ "--o": offset }}>
                    {letter}
                  </span>
                );
              })}
            </span>
          </Fragment>
        ))}
      </span>
    </>
  );
}
