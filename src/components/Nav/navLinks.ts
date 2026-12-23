import type { Translation } from "../../i18n/types";

export interface NavLink {
  href: string;
  label: string;
}

/** The page's sections, in reading order. */
export function getNavLinks(t: Translation): NavLink[] {
  return [
    { href: "#experiences", label: t.expTitle },
    { href: "#stack", label: t.stackTitle },
    { href: "#contact", label: "Contact" },
  ];
}
