import styles from "./About.module.css";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function About() {
  useDocumentTitle("About");
  return (
    <main className="container">
      <header className={styles.header}>
        <h1>About</h1>
        <p className={styles.lead}>
          I turn real‑world service industry problems into purposeful web apps.
        </p>
      </header>
      <section className={`card ${styles.section}`}>
        <p>
          I've cooked in high-pressure kitchens for years—now I bring that
          discipline to frontend engineering. I focus on{" "}
          <strong>clean UI, accessibility, and measurable impact</strong>.
          Recently I built a shift scheduler that cut missed shifts by 42%.
        </p>
      </section>
      <section className={`card ${styles.section}`}>
        <h2>Skills</h2>
        <ul className={styles.skills}>
          <li>React, React Router, Vite</li>
          <li>TypeScript (basic/optional)</li>
          <li>CSS Modules, modern layout, animations</li>
          <li>REST & simple Node/Express</li>
          <li>Testing basics (Vitest/RTL)</li>
          <li>Performance & a11y (Lighthouse 90+)</li>
        </ul>
      </section>
    </main>
  );
}
