'use client';

import Link from "next/link";
import { motion } from "framer-motion";
import type { SubjectItem } from "@/data/subjects";

interface SubjectCardProps {
  subject: SubjectItem;
}

export function SubjectCard({ subject }: SubjectCardProps) {
  const Icon = subject.icon;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="group overflow-hidden rounded-xl sm:rounded-2xl lg:rounded-3xl border border-white/10 bg-slate-950/80 p-4 sm:p-5 lg:p-6 shadow-xl shadow-slate-950/20 backdrop-blur-2xl"
    >
      <div className={`inline-flex h-12 sm:h-14 lg:h-16 w-12 sm:w-14 lg:w-16 items-center justify-center rounded-2xl sm:rounded-3xl bg-gradient-to-br ${subject.accent} text-white shadow-lg shadow-slate-950/30`}>
        <Icon className="h-6 sm:h-7 w-6 sm:w-7" />
      </div>
      <div className="mt-4 sm:mt-5 lg:mt-6 space-y-3 sm:space-y-4">
        <div>
          <p className="text-xs sm:text-xs lg:text-sm uppercase tracking-[0.2em] text-slate-500">Subject</p>
          <h3 className="mt-1 sm:mt-2 text-lg sm:text-xl lg:text-2xl font-semibold text-white">{subject.title}</h3>
        </div>
        <p className="text-xs sm:text-sm lg:text-sm leading-5 sm:leading-6 text-slate-300">{subject.description}</p>
      </div>
      <Link
        href={`/quiz?subject=${subject.slug}`}
        className="mt-4 sm:mt-5 lg:mt-8 inline-flex w-full items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-cyan-300 transition hover:border-cyan-300/50 hover:bg-cyan-400/15"
      >
        Start Quiz
      </Link>
    </motion.article>
  );
}
