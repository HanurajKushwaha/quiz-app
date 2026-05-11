'use client';

import { Navbar } from "@/components/Navbar";
import { AnalyticsCard } from "@/components/AnalyticsCard";
import { useQuizStore } from "@/store/quizStore";

export default function DashboardPage() {
  const analytics = useQuizStore((state) => state.analytics);

  return (
    <main className="min-h-screen bg-slate-950">
      <Navbar />
      <div className="mx-auto w-full max-w-7xl px-3 sm:px-6 py-6 sm:py-10 lg:py-14">
        <div className="mb-8 sm:mb-10 space-y-2 sm:space-y-3">
          <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-cyan-300/80">Analytics Dashboard</p>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-semibold text-white">Track your adaptive quiz progress.</h1>
          <p className="max-w-3xl text-xs sm:text-sm lg:text-base leading-6 sm:leading-8 text-slate-300">Review accuracy, weak topics, and difficulty changes from recent quiz runs.</p>
        </div>
        <AnalyticsCard analytics={analytics} />
      </div>
    </main>
  );
}
