import { useParams, Link } from "react-router-dom";
import { projects } from "../data/projects";
import styles from "./Project.module.css";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function Project() {
  const { slug } = useParams();
  const p = projects.find((x) => x.slug === slug);
  useDocumentTitle(p ? p.title : "Project");
  if (!p)
    return (
      <main className="container">
        <p>Project not found.</p>
      </main>
    );

  return (
    <main>
      <section className={`container ${styles.head}`}>
        <Link to="/work" className={styles.back}>
          ← Back to Work
        </Link>
        <h1 className={styles.title}>{p.title}</h1>
        <p className={styles.meta}>
          <span className="badge">{p.year}</span> {p.role?.join(" • ")}
        </p>
        <img
          className={`${styles.hero} card`}
          src={p.cover}
          alt={`${p.title} hero`}
        />
      </section>
      <section
        className={`container grid ${styles.body}`}
        style={{ gridTemplateColumns: "1.2fr .8fr" }}
      >
        <article className="card" style={{ padding: "20px" }}>
          <h2>Problem</h2>
          <p>{p.problem || "Add a concise problem statement here."}</p>
          <h2>Solution</h2>
          <p>
            {p.solution || "Explain the approach, constraints, and tradeoffs."}
          </p>
          <h2>Impact</h2>
          <ul>
            {(p.outcomes || p.impact || []).map((o, i) => (
              <li key={i}>{o}</li>
            ))}
          </ul>
          <div className={styles.links}>
            {p.url && (
              <a className="btn" href={p.url} target="_blank" rel="noreferrer">
                Live Demo
              </a>
            )}
            {p.repo && (
              <a className="btn" href={p.repo} target="_blank" rel="noreferrer">
                Source
              </a>
            )}
          </div>
        </article>
        <aside className="card" style={{ padding: "20px" }}>
          <h3>Tech</h3>
          <ul className={styles.list}>
            {p.stack?.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <h3>Role</h3>
          <ul className={styles.list}>
            {p.role?.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </aside>
      </section>
    </main>
  );
}
