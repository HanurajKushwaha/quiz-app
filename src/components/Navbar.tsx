'use client';

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Trophy } from "lucide-react";

export function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="sticky top-0 z-30 mx-auto flex w-full max-w-7xl items-center justify-between gap-6 border-b border-white/10 bg-slate-950/90 px-6 py-4 backdrop-blur-xl"
    >
      <Link href="/" className="flex items-center gap-3 text-xl font-semibold text-white">
        <Sparkles className="h-6 w-6 text-cyan-300" />
        AI Quiz Pulse
      </Link>
      <nav className="hidden items-center gap-2 text-sm text-slate-300 md:flex">
        <Link href="/" className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white">
          Home
        </Link>
        <Link href="/subjects" className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white">
          Subjects
        </Link>
        <Link href="/quiz?subject=dbms" className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white">
          Start Quiz
        </Link>
        <Link href="/dashboard" className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white">
          Dashboard
        </Link>
      </nav>
      <motion.div
        animate={{ rotate: [0, 8, -8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="hidden h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-cyan-400/10 text-cyan-300 md:flex"
      >
        <Trophy className="h-5 w-5" />
      </motion.div>
    </motion.header>
  );
}
