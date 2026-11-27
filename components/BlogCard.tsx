import Link from "next/link";
import type { Post } from "@/lib/posts";
import styles from "./BlogCard.module.css";

type Props = {
  post: Post;
};

export default function BlogCard({ post }: Props) {
  return (
    <Link href={`/blog/${post.slug}`} className={styles.card}>
      <h2 className={styles.title}>{post.title}</h2>
      <p className={styles.date}>
        {post.date} | {post.author}
      </p>
      <p className={styles.summary}>{post.summary}</p>
      <span className={styles.more}>Read more</span>
    </Link>
  );
}
