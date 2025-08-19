import { NavLink, Link, useLocation } from "react-router-dom";
import styles from "./Header.module.css";
import ThemeToggle from "./ThemeToggle.jsx";

export default function Header() {
  const { pathname } = useLocation();

  return (
    <header className={styles.header} aria-label="Primary">
      <div className="container">
        <div className={styles.row}>
          <Link to="/" className={styles.brand} aria-label="Home">
            <span className={styles.dot} aria-hidden>
              ●
            </span>{" "}
            Stu MacLeod
          </Link>
          <nav className={styles.nav}>
            <NavLink
              to="/work"
              className={({ isActive }) =>
                isActive ? styles.active : undefined
              }
            >
              Work
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? styles.active : undefined
              }
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? styles.active : undefined
              }
            >
              Contact
            </NavLink>
          </nav>
          <div className={styles.actions}>
            <ThemeToggle />
            {pathname !== "/contact" && (
              <NavLink to="/contact" className="btn primary">
                Hire Me
              </NavLink>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
