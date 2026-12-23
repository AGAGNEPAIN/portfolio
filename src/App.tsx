import styles from "./App.module.css";
import { Companion } from "./components/Companion/Companion";
import { ContactSection } from "./components/Contact/ContactSection/ContactSection";
import { ExperiencesSection } from "./components/Experiences/ExperiencesSection/ExperiencesSection";
import { Hero } from "./components/Hero/Hero";
import { IntroSection } from "./components/Intro/IntroSection";
import { StackSection } from "./components/Stack/StackSection";
import { Thread } from "./components/Thread/Thread";

export function App() {
  return (
    <>
      {/* Positioned wrapper: the thread is laid over the whole page inside it. */}
      <div className={styles.page}>
        <Hero />
        <main>
          <IntroSection />
          <ExperiencesSection />
          <StackSection />
        </main>
        <ContactSection />
        <Thread />
      </div>
      <Companion />
    </>
  );
}
