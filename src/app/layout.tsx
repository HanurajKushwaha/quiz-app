import type { Metadata } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "AI Adaptive Quiz Engine",
  description: "A modern frontend for an adaptive quiz engine built with Next.js, TypeScript, Tailwind CSS, Zustand, Framer Motion, and Recharts.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100">{children}</body>
    </html>
  );
}
