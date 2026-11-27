import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import styles from "./post.module.css";

type Props = {
  params: Promise<{ slug: string }>;
};

// build all known blog pages at build time
export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

// unknown slugs should give 404 instead of being generated
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  return { title: post ? post.title : "Post not found" };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className={styles.article}>
      <Link href="/blog" className={styles.back}>
        &larr; Back to Blog
      </Link>
      <h1>{post.title}</h1>
      <p className={styles.meta}>
        {post.date} | {post.author}
      </p>
      {post.body.map((para, index) => (
        <p key={index} className={styles.para}>
          {para}
        </p>
      ))}
    </article>
  );
}
