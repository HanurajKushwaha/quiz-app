'use client';

import { FeatureCard } from "@/components/FeatureCard";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { SubjectGrid } from "@/components/SubjectGrid";
import { Database, Cpu, Sparkles, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950">
      <Navbar />
      <section className="mx-auto w-full max-w-7xl px-3 sm:px-6 py-6 sm:py-10 lg:py-14">
        <HeroSection />
        <div className="mt-10 sm:mt-16 space-y-6 sm:space-y-8">
          <div className="rounded-2xl sm:rounded-[2rem] border border-white/10 bg-slate-950/80 p-4 sm:p-6 lg:p-8 shadow-2xl shadow-slate-950/20">
            <div className="mb-6 sm:mb-8 flex flex-col gap-3 sm:gap-4">
              <div>
                <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-cyan-300/70">Core features</p>
                <h2 className="mt-2 sm:mt-3 text-xl sm:text-3xl font-semibold text-white">Designed for fast learning and better retention.</h2>
              </div>
              <p className="text-xs sm:text-sm lg:text-base text-slate-300">Experience responsive adaptive quizzes, built with modular components and backend-ready architecture.</p>
            </div>
            <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <FeatureCard title="Adaptive Difficulty" description="Questions shift to match your recent performance after every five answers." icon={Sparkles} />
              <FeatureCard title="Insightful Feedback" description="Instant explanations make every question a learning moment." icon={ShieldCheck} />
              <FeatureCard title="Subject Library" description="Choose from 15+ subjects across theory and practical domains." icon={Database} />
              <FeatureCard title="Live Progress" description="Real-time charts and analytics keep your learning visible." icon={Cpu} />
            </div>
          </div>
          <div>
            <div className="mb-6 sm:mb-8 flex flex-col gap-2">
              <div>
                <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-cyan-300/70">Subjects</p>
                <h2 className="mt-2 sm:mt-3 text-xl sm:text-3xl font-semibold text-white">Select a topic and launch your adaptive quiz.</h2>
              </div>
            </div>
            <SubjectGrid />
          </div>
        </div>
      </section>
    </main>
  );
}
