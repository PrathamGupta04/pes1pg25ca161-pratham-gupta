import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Simple Blog Website",
  description: "Simple blog made with Next.js for WAF-II EL-4",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteNav />
        <main className="container">{children}</main>
        <footer style={{ textAlign: "center", padding: "20px", fontSize: "13px", color: "#777" }}>
          PES1PG25CA161 - Pratham Gupta
        </footer>
      </body>
    </html>
  );
}
