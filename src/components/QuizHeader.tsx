'use client';

import { DifficultyBadge } from "@/components/DifficultyBadge";

interface QuizHeaderProps {
  subject: string;
  score: number;
  streak: number;
  accuracy: number;
  difficulty: "easy" | "medium" | "hard";
}

export function QuizHeader({ subject, score, streak, accuracy, difficulty }: QuizHeaderProps) {
  return (
    <section className="mb-6 sm:mb-8 lg:mb-10 rounded-xl sm:rounded-[2rem] border border-white/10 bg-slate-950/90 p-4 sm:p-6 lg:p-8 shadow-2xl shadow-slate-950/20">
      <div className="flex flex-col gap-4 sm:gap-6 lg:gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2 sm:space-y-3">
          <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-cyan-300/80">{subject.toUpperCase()} Quiz</p>
          <h1 className="text-xl sm:text-2xl lg:text-4xl font-semibold text-white">Adaptive quiz session</h1>
          <p className="max-w-2xl text-xs sm:text-sm lg:text-base leading-6 sm:leading-7 lg:leading-8 text-slate-300">Answer questions, track performance, and adapt your path every five answers.</p>
        </div>
        <div className="grid gap-2 sm:gap-3 text-slate-200 grid-cols-3 sm:grid-cols-3">
          <div className="rounded-2xl sm:rounded-3xl bg-white/5 p-3 sm:p-4 text-center">
            <p className="text-xs uppercase tracking-[0.26em] text-slate-400">Score</p>
            <p className="mt-1 sm:mt-2 text-lg sm:text-2xl font-semibold text-white">{score}</p>
          </div>
          <div className="rounded-2xl sm:rounded-3xl bg-white/5 p-3 sm:p-4 text-center">
            <p className="text-xs uppercase tracking-[0.26em] text-slate-400">Streak</p>
            <p className="mt-1 sm:mt-2 text-lg sm:text-2xl font-semibold text-white">{streak}</p>
          </div>
          <div className="rounded-2xl sm:rounded-3xl bg-white/5 p-3 sm:p-4 text-center">
            <p className="text-xs uppercase tracking-[0.26em] text-slate-400">Accuracy</p>
            <p className="mt-1 sm:mt-2 text-lg sm:text-2xl font-semibold text-white">{accuracy}%</p>
          </div>
        </div>
      </div>
      <div className="mt-4 sm:mt-6 lg:mt-8 flex flex-wrap items-center gap-2 sm:gap-3">
        <DifficultyBadge level={difficulty} />
      </div>
    </section>
  );
}
