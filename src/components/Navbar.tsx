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
      className="sticky top-0 z-30 w-full border-b border-white/10 bg-slate-950/90 backdrop-blur-xl"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-3 py-3 sm:gap-6 sm:px-6 sm:py-4 md:py-4">
        <Link href="/" className="flex items-center gap-2 sm:gap-3 text-lg sm:text-xl font-semibold text-white">
          <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-cyan-300" />
          <span className="hidden xs:inline">AI Quiz Pulse</span>
          <span className="inline xs:hidden">AQ</span>
        </Link>
        <nav className="hidden items-center gap-1 text-xs sm:text-sm text-slate-300 md:flex">
          <Link href="/" className="rounded-full px-3 sm:px-4 py-2 transition hover:bg-white/10 hover:text-white">
            Home
          </Link>
          <Link href="/subjects" className="rounded-full px-3 sm:px-4 py-2 transition hover:bg-white/10 hover:text-white">
            Subjects
          </Link>
          <Link href="/quiz?subject=dbms" className="rounded-full px-3 sm:px-4 py-2 transition hover:bg-white/10 hover:text-white">
            Quiz
          </Link>
          <Link href="/dashboard" className="rounded-full px-3 sm:px-4 py-2 transition hover:bg-white/10 hover:text-white">
            Dashboard
          </Link>
        </nav>
        <motion.div
          animate={{ rotate: [0, 8, -8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="hidden h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/10 bg-cyan-400/10 text-cyan-300 md:flex"
        >
          <Trophy className="h-5 w-5" />
        </motion.div>
      </div>
    </motion.header>
  );
}
