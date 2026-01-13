import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Analytics } from "@vercel/analytics/react";

export const metadata: Metadata = {
  title: "LeetCode Habit Tracker - Build Your Coding Habit",
  description: "Track your LeetCode progress, maintain streaks, and build consistent coding habits with achievements and beautiful visualizations.",
  keywords: ["leetcode", "habit tracker", "coding", "programming", "streak", "achievements"],
  authors: [{ name: "LeetTrack Team" }],
  openGraph: {
    title: "LeetCode Habit Tracker",
    description: "Build your coding habit with streak tracking, achievements, and habit strength scoring",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "LeetCode Habit Tracker",
    description: "Build your coding habit with streak tracking and achievements",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f59e0b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ErrorBoundary>{children}</ErrorBoundary>
        <Analytics />
      </body>
    </html>
  );
}

