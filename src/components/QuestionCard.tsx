'use client';

import { motion } from "framer-motion";
import type { QuizQuestion } from "@/types/quiz";
import { DifficultyBadge } from "@/components/DifficultyBadge";

interface QuestionCardProps {
  question: QuizQuestion;
  index: number;
  total: number;
}

export function QuestionCard({ question, index, total }: QuestionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="rounded-[2rem] border border-white/10 bg-slate-950/90 p-8 shadow-2xl shadow-slate-950/20"
    >
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.26em] text-slate-500">Question {index + 1} / {total}</p>
          <h2 className="mt-3 text-2xl font-semibold text-white">{question.topic}</h2>
        </div>
        <DifficultyBadge level={question.difficulty} />
      </div>
      <p className="text-lg leading-8 text-slate-200">{question.question}</p>
    </motion.div>
  );
}
