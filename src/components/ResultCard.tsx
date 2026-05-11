'use client';

import { motion } from "framer-motion";
import type { QuizSubmissionResult } from "@/types/quiz";
import { Trophy } from "lucide-react";

interface ResultCardProps {
  result: QuizSubmissionResult;
}

export function ResultCard({ result }: ResultCardProps) {
  return (
    <motion.div
      initial={{ scale: 0.98, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="rounded-xl sm:rounded-[2rem] border border-white/10 bg-slate-950/90 p-4 sm:p-6 lg:p-8 shadow-2xl shadow-slate-950/15"
    >
      <div className="mb-4 sm:mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 text-white">
        <span className="inline-flex h-12 sm:h-14 w-12 sm:w-14 items-center justify-center rounded-2xl sm:rounded-3xl bg-cyan-400/10 text-cyan-300">
          <Trophy className="h-6 sm:h-7 w-6 sm:w-7" />
        </span>
        <div>
          <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-slate-400">Quiz Summary</p>
          <h3 className="mt-1 sm:mt-2 text-lg sm:text-2xl lg:text-3xl font-semibold">You scored {result.correct} / {result.total}</h3>
        </div>
      </div>
      <div className="grid gap-2 sm:gap-3 lg:gap-4 grid-cols-1 sm:grid-cols-3">
        <div className="rounded-2xl sm:rounded-3xl bg-white/5 p-3 sm:p-4 lg:p-5">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Accuracy</p>
          <p className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-semibold text-white">{result.accuracy}%</p>
        </div>
        <div className="rounded-2xl sm:rounded-3xl bg-white/5 p-3 sm:p-4 lg:p-5">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Weak Topics</p>
          <p className="mt-2 sm:mt-3 text-xs sm:text-sm lg:text-base text-slate-200">{result.weakTopics.length ? result.weakTopics.join(", ") : "Solid performance"}</p>
        </div>
        <div className="rounded-2xl sm:rounded-3xl bg-white/5 p-3 sm:p-4 lg:p-5">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Review</p>
          <p className="mt-2 sm:mt-3 text-xs sm:text-sm lg:text-base text-slate-200">Use explanations to lock in concepts and prepare for the next adaptive round.</p>
        </div>
      </div>
    </motion.div>
  );
}
