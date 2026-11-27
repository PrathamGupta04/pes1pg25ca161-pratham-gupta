import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 6, padding: 32, textAlign: "center" }}>
      <h1>404 - Post Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link href="/blog" style={{ color: "#0b5ed7" }}>
        Go back to Blog
      </Link>
    </div>
  );
}
