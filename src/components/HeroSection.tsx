'use client';

import { motion } from "framer-motion";
import { ArrowRight, Cpu, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 bg-slate-950/80 p-6 sm:p-8 lg:p-12 shadow-2xl shadow-cyan-500/10">
      <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-r from-cyan-500/30 via-slate-900/0 to-fuchsia-500/20 blur-3xl" />
      <div className="relative grid gap-6 sm:gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <p className="mb-3 sm:mb-4 inline-flex items-center gap-2 rounded-full bg-cyan-500/15 px-3 sm:px-4 py-2 text-xs sm:text-sm uppercase tracking-[0.3em] text-cyan-300">
            <Sparkles className="h-3 w-3 sm:h-4 sm:w-4" /> Adaptive Learning
          </p>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
            AI-powered quiz paths for every learner.
          </h1>
          <p className="mt-4 sm:mt-6 max-w-2xl text-sm sm:text-base lg:text-lg leading-7 sm:leading-8 text-slate-300">
            Jump into responsive quizzes that adjust difficulty automatically, track your progress, and surface weak topics in real time.
          </p>
          <div className="mt-6 sm:mt-10 flex flex-col gap-2 sm:gap-3">
            <Link href="/quiz?subject=dbms" className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:scale-[1.01] hover:bg-cyan-300">
              Start DBMS Quiz
              <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
            </Link>
            <Link href="/subjects" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-white transition hover:border-cyan-400/40 hover:bg-white/10">
              Browse Subjects
            </Link>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 bg-slate-900/90 p-4 sm:p-6 lg:p-8 shadow-2xl shadow-slate-950/40">
          <div className="grid gap-4 sm:gap-6">
            <div className="rounded-2xl sm:rounded-3xl bg-white/5 p-4 sm:p-5 backdrop-blur-xl">
              <div className="flex items-start sm:items-center gap-3 sm:gap-4 text-slate-200">
                <Cpu className="h-6 w-6 sm:h-8 sm:w-8 text-cyan-300 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-slate-400">Adaptive Engine</p>
                  <p className="mt-1 text-xs sm:text-base font-medium leading-snug">Difficulty adjusts every 5 questions.</p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl sm:rounded-3xl bg-white/5 p-4 sm:p-5 backdrop-blur-xl">
              <div className="flex items-start sm:items-center gap-3 sm:gap-4 text-slate-200">
                <ShieldCheck className="h-6 w-6 sm:h-8 sm:w-8 text-fuchsia-300 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-slate-400">Feedback Loop</p>
                  <p className="mt-1 text-xs sm:text-base font-medium leading-snug">Instant explanations keep learning fast.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
