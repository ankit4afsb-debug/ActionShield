import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Action Shield — Simulate before you commit",
  description: "Preview the consequences of high-stakes agent actions before committing them.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
