import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <section className={styles.hero}>
      <h1>Welcome to My Blog</h1>
      <p>
        This blog has short articles about Next.js topics that I learned in the Web Application
        Frameworks course.
      </p>
      <Link href="/blog" className={styles.button}>
        Go to Blog
      </Link>
    </section>
  );
}
