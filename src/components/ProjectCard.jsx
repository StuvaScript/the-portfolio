import { Link } from "react-router-dom";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ p }) {
  return (
    <article className={`card ${styles.card}`}>
      <Link
        to={`/work/${p.slug}`}
        className={styles.coverLink}
        aria-label={`Open case study: ${p.title}`}
      >
        <img src={p.cover} alt={`${p.title} cover`} className={styles.cover} />
      </Link>
      <div className={styles.body}>
        <header className={styles.header}>
          <h3 className={styles.title}>
            <Link to={`/work/${p.slug}`}>{p.title}</Link>
          </h3>
          <span className="badge">{p.year}</span>
        </header>
        <p className={styles.excerpt}>{p.excerpt}</p>
        <div className={styles.meta}>
          <ul className={styles.tags} aria-label="Tech stack">
            {p.stack?.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className={styles.links}>
            {p.url && (
              <a className="btn" href={p.url} target="_blank" rel="noreferrer">
                Live
              </a>
            )}
            {p.repo && (
              <a className="btn" href={p.repo} target="_blank" rel="noreferrer">
                Code
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
