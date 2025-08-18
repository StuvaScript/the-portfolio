import styles from "./Contact.module.css";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function Contact() {
  useDocumentTitle("Contact");
  return (
    <main className="container">
      <header className={styles.header}>
        <h1>Contact</h1>
        <p className={styles.lead}>
          Open to junior frontend roles, apprenticeships, and freelance.
        </p>
      </header>
      <form
        className={`card ${styles.form}`}
        action="https://formspree.io/f/your-id"
        method="POST"
      >
        <label>
          <span>Name</span>
          <input name="name" type="text" required />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" required />
        </label>
        <label>
          <span>Message</span>
          <textarea name="message" rows="6" required />
        </label>
        <button className="btn primary" type="submit">
          Send
        </button>
        <p className={styles.note}>Prefer email? you@domain.com</p>
      </form>
    </main>
  );
}
