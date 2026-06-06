import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Exam Planner",
  description: "PostgreSQL-backed GATE ME, CAT, DA, JAM, gym, revision, mock, and backlog planner"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
