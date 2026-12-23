import type { ComponentChildren } from "preact";
import { useLanguage } from "../../../i18n/LanguageContext";
import type { Lang } from "../../../i18n/types";

/** Address of the CV for a language, under the site's base path. */
export function cvHref(lang: Lang): string {
  return `${import.meta.env.BASE_URL}Antoine-Gagnepain_CV_${lang}.pdf`;
}

/** File name the browser saves the CV under. */
export function cvFileName(lang: Lang): string {
  return lang === "fr" ? "Antoine Gagnepain - CV.pdf" : "Antoine Gagnepain - Resume.pdf";
}

interface CvLinkProps {
  children: ComponentChildren;
  className?: string;
}

/** Download link to the CV written in the current language. */
export function CvLink({ children, className }: CvLinkProps) {
  const { lang } = useLanguage();

  return (
    <a className={className} href={cvHref(lang)} download={cvFileName(lang)}>
      {children}
    </a>
  );
}
