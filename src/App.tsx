import { useEffect, useRef } from "preact/hooks";
import { ContactSection } from "./components/Contact/ContactSection/ContactSection";
import { ExperiencesSection } from "./components/Experiences/ExperiencesSection/ExperiencesSection";
import { Hero } from "./components/Hero/Hero/Hero";
import { Nav } from "./components/Nav/Nav/Nav";
import { RoughFilter } from "./components/Sketch/RoughFilter";
import { StackSection } from "./components/Stack/StackSection/StackSection";
import { StageCursor } from "./components/StageCursor/StageCursor";
import { StageScrubber } from "./components/StageScrubber/StageScrubber";
import { TechField } from "./components/TechField/TechField";
import { useProximityLevels } from "./hooks/useProximityType/useProximityType";
import { initScrollMotion, playIntro } from "./motion/motion";
import { initStageScopes } from "./stage/stageStore";

/** Longest we wait for web fonts before starting the opening sequence anyway. */
const FONT_WAIT_MS = 900;

/** Section titles and company names stretch toward the pointer (mouse only). */
const ELASTIC = { selector: "[data-elastic]", reachPx: 190, touch: false };
function liftLetter(letter: HTMLElement, level: number) {
  letter.style.setProperty("--lift", level.toFixed(3));
}

export function App() {
  const mainRef = useRef<HTMLElement>(null);
  useProximityLevels(mainRef, liftLetter, ELASTIC);

  useEffect(() => {
    const stopScopes = initStageScopes();
    let stopIntro = () => {};
    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      cancelled = true;
      stopIntro = playIntro();
    };
    const timeout = setTimeout(start, FONT_WAIT_MS);
    document.fonts?.ready.then(start);
    const stopScroll = initScrollMotion();

    return () => {
      cancelled = true;
      clearTimeout(timeout);
      stopIntro();
      stopScroll();
      stopScopes();
    };
  }, []);

  return (
    <>
      <RoughFilter />
      <div className="paper" data-stage-scope aria-hidden="true" />
      <div className="stage-fx" data-stage-scope aria-hidden="true" />
      <Nav />
      <main ref={mainRef}>
        <Hero />
        <TechField />
        <ExperiencesSection />
        <StackSection />
        <ContactSection />
      </main>
      <StageScrubber />
      <StageCursor />
    </>
  );
}
