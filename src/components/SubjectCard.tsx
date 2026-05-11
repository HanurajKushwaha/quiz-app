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
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-950/80 p-6 shadow-xl shadow-slate-950/20 backdrop-blur-2xl"
    >
      <div className={`inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br ${subject.accent} text-white shadow-lg shadow-slate-950/30`}>
        <Icon className="h-7 w-7" />
      </div>
      <div className="mt-6 space-y-4">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Subject</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">{subject.title}</h3>
        </div>
        <p className="text-sm leading-6 text-slate-300">{subject.description}</p>
      </div>
      <Link
        href={`/quiz?subject=${subject.slug}`}
        className="mt-8 inline-flex w-full items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-3 text-sm font-semibold text-cyan-300 transition hover:border-cyan-300/50 hover:bg-cyan-400/15"
      >
        Start Quiz
      </Link>
    </motion.article>
  );
}
