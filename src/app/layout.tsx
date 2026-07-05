import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "FocusFlow — Pomodoro Timer",
  description:
    "A Pomodoro focus timer built with Next.js, TypeScript, and Tailwind CSS. Customizable focus and break intervals with session tracking.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
