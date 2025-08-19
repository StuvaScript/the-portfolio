import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.row}>
          <p>
            © {new Date().getFullYear()} Stu MacLeod. Built with React + Vite.
          </p>
          <ul className={styles.links} aria-label="Social links">
            <li>
              <a
                href="https://github.com/yourname"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/yourname"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a href="/resume.pdf" target="_blank" rel="noreferrer">
                Resume
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
