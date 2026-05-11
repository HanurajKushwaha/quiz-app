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
      className="rounded-[2rem] border border-white/10 bg-slate-950/90 p-8 shadow-2xl shadow-slate-950/15"
    >
      <div className="mb-6 flex items-center gap-4 text-white">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-cyan-400/10 text-cyan-300">
          <Trophy className="h-7 w-7" />
        </span>
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Quiz Summary</p>
          <h3 className="mt-2 text-3xl font-semibold">You scored {result.correct} / {result.total}</h3>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl bg-white/5 p-5">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Accuracy</p>
          <p className="mt-3 text-3xl font-semibold text-white">{result.accuracy}%</p>
        </div>
        <div className="rounded-3xl bg-white/5 p-5">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Weak Topics</p>
          <p className="mt-3 text-base text-slate-200">{result.weakTopics.length ? result.weakTopics.join(", ") : "Solid performance"}</p>
        </div>
        <div className="rounded-3xl bg-white/5 p-5">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Review</p>
          <p className="mt-3 text-base text-slate-200">Use explanations to lock in concepts and prepare for the next adaptive round.</p>
        </div>
      </div>
    </motion.div>
  );
}
