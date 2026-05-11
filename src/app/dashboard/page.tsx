'use client';

import { Navbar } from "@/components/Navbar";
import { AnalyticsCard } from "@/components/AnalyticsCard";
import { useQuizStore } from "@/store/quizStore";

export default function DashboardPage() {
  const analytics = useQuizStore((state) => state.analytics);

  return (
    <main className="min-h-screen bg-slate-950">
      <Navbar />
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="mb-10 space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Analytics Dashboard</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Track your adaptive quiz progress.</h1>
          <p className="max-w-3xl text-base leading-8 text-slate-300">Review accuracy, weak topics, and difficulty changes from recent quiz runs.</p>
        </div>
        <AnalyticsCard analytics={analytics} />
      </div>
    </main>
  );
}
