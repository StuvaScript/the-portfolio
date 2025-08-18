import styles from "./FilterBar.module.css";

export default function FilterBar({ filters, active, setActive }) {
  return (
    <div className={styles.wrap} role="toolbar" aria-label="Project filters">
      {filters.map((f) => (
        <button
          key={f}
          className={`${styles.chip} ${active === f ? styles.active : ""}`}
          onClick={() => setActive(f)}
          aria-pressed={active === f}
        >
          {f}
        </button>
      ))}
    </div>
  );
}
