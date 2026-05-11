'use client';

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export function FeatureCard({ title, description, icon: Icon }: FeatureCardProps) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="rounded-xl sm:rounded-2xl lg:rounded-3xl border border-white/10 bg-slate-950/70 p-4 sm:p-5 lg:p-6 shadow-xl shadow-slate-950/20"
    >
      <div className="mb-3 sm:mb-4 lg:mb-5 inline-flex h-10 sm:h-12 lg:h-14 w-10 sm:w-12 lg:w-14 items-center justify-center rounded-2xl sm:rounded-3xl bg-white/5 text-cyan-300 shadow-lg shadow-cyan-500/10">
        <Icon className="h-5 sm:h-6 lg:h-7 w-5 sm:w-6 lg:w-7" />
      </div>
      <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-white">{title}</h3>
      <p className="mt-2 sm:mt-3 lg:mt-3 text-xs sm:text-sm lg:text-sm leading-6 sm:leading-7 text-slate-300">{description}</p>
    </motion.div>
  );
}
