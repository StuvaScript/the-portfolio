import { useMemo, useState } from "react";
import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import FilterBar from "../components/FilterBar";
import styles from "./Work.module.css";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function Work() {
  useDocumentTitle("Work");
  const allTags = useMemo(
    () => ["All", ...Array.from(new Set(projects.flatMap((p) => p.stack)))],
    []
  );
  const [active, setActive] = useState("All");
  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.stack.includes(active));
  return (
    <main className="container">
      <header className={styles.header}>
        <h1>Selected Work</h1>
        <p className={styles.lead}>
          Product‑minded engineering: small details, big outcomes.
        </p>
      </header>
      <FilterBar filters={allTags} active={active} setActive={setActive} />
      <section
        className="grid"
        style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}
      >
        {filtered.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </section>
    </main>
  );
}
