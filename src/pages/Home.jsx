import { Link } from "react-router-dom";
import styles from "./Home.module.css";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function Home() {
  useDocumentTitle("");
  return (
    <main>
      <section className={`container ${styles.hero}`}>
        <p className="badge">Frontend Developer • React • CSS</p>
        <h1 className={styles.h1}>
          I build fast, accessible web apps that turn messy workflows into clean
          UI.
        </h1>
        <p className={styles.sub}>
          Cook by trade, engineer by craft. I’ve shipped tools that made bar ops
          smoother and customers happier. I’m ready to do the same for your
          team.
        </p>
        <div className={styles.cta}>
          <Link to="/work" className="btn primary">
            See my work
          </Link>
          <Link to="/contact" className="btn">
            Contact
          </Link>
        </div>
      </section>
    </main>
  );
}
