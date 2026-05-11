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
      className="rounded-xl sm:rounded-2xl lg:rounded-[2rem] border border-white/10 bg-slate-950/90 p-4 sm:p-6 lg:p-8 shadow-2xl shadow-slate-950/20"
    >
      <div className="mb-4 sm:mb-5 lg:mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.26em] text-slate-500">Question {index + 1} / {total}</p>
          <h2 className="mt-2 sm:mt-3 text-lg sm:text-2xl font-semibold text-white">{question.topic}</h2>
        </div>
        <div className="flex-shrink-0">
          <DifficultyBadge level={question.difficulty} />
        </div>
      </div>
      <p className="text-sm sm:text-base lg:text-lg leading-6 sm:leading-7 lg:leading-8 text-slate-200">{question.question}</p>
    </motion.div>
  );
}
