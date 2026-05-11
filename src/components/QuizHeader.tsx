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
    <section className="mb-10 rounded-[2rem] border border-white/10 bg-slate-950/90 p-8 shadow-2xl shadow-slate-950/20">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">{subject.toUpperCase()} Quiz</p>
          <h1 className="text-4xl font-semibold text-white">Adaptive quiz session</h1>
          <p className="max-w-2xl text-base leading-8 text-slate-300">Answer questions, track performance, and adapt your path every five answers.</p>
        </div>
        <div className="grid gap-3 text-slate-200 sm:grid-cols-3">
          <div className="rounded-3xl bg-white/5 p-4 text-center">
            <p className="text-xs uppercase tracking-[0.26em] text-slate-400">Score</p>
            <p className="mt-2 text-2xl font-semibold text-white">{score}</p>
          </div>
          <div className="rounded-3xl bg-white/5 p-4 text-center">
            <p className="text-xs uppercase tracking-[0.26em] text-slate-400">Streak</p>
            <p className="mt-2 text-2xl font-semibold text-white">{streak}</p>
          </div>
          <div className="rounded-3xl bg-white/5 p-4 text-center">
            <p className="text-xs uppercase tracking-[0.26em] text-slate-400">Accuracy</p>
            <p className="mt-2 text-2xl font-semibold text-white">{accuracy}%</p>
          </div>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <DifficultyBadge level={difficulty} />
      </div>
    </section>
  );
}
