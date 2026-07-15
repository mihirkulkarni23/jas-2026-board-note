import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WisdmLabs Services Division — AMJ 2026 Review & JAS 2026 Execution Plan",
  description:
    "Board update, 14 July 2026 — AMJ 2026 review and JAS 2026 execution plan for the WisdmLabs Services Division.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
