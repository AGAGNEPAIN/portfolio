import { useEffect, useRef, useState } from "preact/hooks";
import portraitUrl from "../../assets/portrait.jpg";
import { useLanguage } from "../../i18n/LanguageContext";
import { LanguageSwitch } from "../Nav/LanguageSwitch/LanguageSwitch";
import { getNavLinks } from "../Nav/navLinks";
import { CvLink } from "../common/CvLink/CvLink";
import styles from "./Companion.module.css";

type Tone = "light" | "dark";

/** The companion appears once the hero's bottom edge is above this share of the viewport. */
const APPEAR_RATIO = 0.4;

/**
 * The portrait, once the hero has scrolled away: a small disc docked in the
 * corner. Its ring fills with reading progress, it takes the opposite colour of
 * the section beneath it, and it opens the page navigation.
 */
export function Companion() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [tone, setTone] = useState<Tone>("light");
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const root = rootRef.current;
      if (!root) return;
      const viewport = window.innerHeight;

      const hero = document.getElementById("top");
      const show = hero ? hero.getBoundingClientRect().bottom < viewport * APPEAR_RATIO : true;
      setVisible(show);
      if (!show) setOpen(false);

      const scrollable = document.documentElement.scrollHeight - viewport;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      root.style.setProperty("--progress", `${progress}`);

      // The section under the disc's centre decides its colours.
      const box = root.getBoundingClientRect();
      const centre = box.top + box.height / 2;
      const under = Array.from(document.querySelectorAll<HTMLElement>("[data-theme]")).find(
        (section) => {
          if (root.contains(section)) return false;
          const rect = section.getBoundingClientRect();
          return rect.top <= centre && rect.bottom > centre;
        },
      );
      if (under) setTone(under.dataset.theme === "dark" ? "dark" : "light");
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  // While the menu is open: Escape closes it and hands focus back, and so does a click outside it.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onPointerDown = (event: Event) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    // Following one of the menu's links is the end of its job.
    const onClick = (event: Event) => {
      const link = (event.target as Element).closest?.("a");
      if (link && rootRef.current?.contains(link)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className={visible ? `${styles.root} ${styles.visible}` : styles.root}
      data-tone={tone}
    >
      {open && (
        // The menu takes the theme opposite to the section, so it always stands out from it.
        <nav
          id="companion-menu"
          className={styles.menu}
          aria-label={t.navLabel}
          data-theme={tone === "dark" ? "light" : "dark"}
        >
          <ul className={styles.links}>
            <li>
              <a className="link" href="#top">
                {t.backToTop}
              </a>
            </li>
            {getNavLinks(t).map(({ href, label }) => (
              <li key={href}>
                <a className="link" href={href}>
                  {label}
                </a>
              </li>
            ))}
            <li>
              <CvLink className="link">{t.cvLabel}</CvLink>
            </li>
          </ul>
          <LanguageSwitch />
        </nav>
      )}

      <button
        ref={buttonRef}
        type="button"
        className={styles.disc}
        aria-label={open ? t.menuClose : t.menuOpen}
        aria-expanded={open}
        aria-controls="companion-menu"
        tabIndex={visible ? 0 : -1}
        onClick={() => setOpen((current) => !current)}
      >
        <svg className={styles.ring} viewBox="0 0 64 64" aria-hidden="true">
          <circle className={styles.track} cx="32" cy="32" r="30" />
          <circle className={styles.progress} cx="32" cy="32" r="30" pathLength="1" />
        </svg>
        <img className={styles.photo} src={portraitUrl} alt="" width="568" height="720" />
      </button>
    </div>
  );
}
