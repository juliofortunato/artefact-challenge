import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = { title: "Taskly" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="container">
            <Link href="/">Taskly</Link>
          </div>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
