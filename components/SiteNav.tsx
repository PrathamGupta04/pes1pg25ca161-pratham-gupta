import Link from "next/link";
import styles from "./SiteNav.module.css";

export default function SiteNav() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.logo}>
          My Blog
        </Link>
        <div className={styles.links}>
          <Link href="/">Home</Link>
          <Link href="/blog">Blog</Link>
        </div>
      </nav>
    </header>
  );
}
