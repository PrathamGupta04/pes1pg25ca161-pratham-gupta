import type { Metadata } from "next";
import BlogCard from "@/components/BlogCard";
import { getAllPosts } from "@/lib/posts";
import styles from "./blog.module.css";

export const metadata: Metadata = {
  title: "Blog | Simple Blog Website",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div>
      <h1 className={styles.heading}>Blog Home</h1>
      <p className={styles.sub}>All posts ({posts.length})</p>
      <div className={styles.grid}>
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
