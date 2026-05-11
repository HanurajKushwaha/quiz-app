'use client';

import { motion } from "framer-motion";

interface OptionButtonProps {
  option: string;
  active: boolean;
  disabled?: boolean;
  onSelect: () => void;
}

export function OptionButton({ option, active, disabled, onSelect }: OptionButtonProps) {
  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.01 } : undefined}
      whileTap={!disabled ? { scale: 0.98 } : undefined}
      type="button"
      disabled={disabled}
      onClick={onSelect}
      className={`w-full rounded-2xl sm:rounded-3xl border px-3 sm:px-5 py-2 sm:py-4 text-left text-xs sm:text-sm font-medium transition ${
        active
          ? "border-cyan-400 bg-cyan-500/10 text-cyan-200"
          : "border-white/10 bg-slate-950/80 text-slate-200 hover:border-cyan-400/20 hover:bg-white/5"
      } ${disabled ? "cursor-not-allowed opacity-70" : "cursor-pointer"}`}
    >
      {option}
    </motion.button>
  );
}
