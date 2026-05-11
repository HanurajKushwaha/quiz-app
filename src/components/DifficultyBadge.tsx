'use client';

interface DifficultyBadgeProps {
  level: "easy" | "medium" | "hard";
}

const labelMap = {
  easy: { label: "Easy", styles: "bg-emerald-500/10 text-emerald-300" },
  medium: { label: "Medium", styles: "bg-cyan-500/10 text-cyan-300" },
  hard: { label: "Hard", styles: "bg-fuchsia-500/10 text-fuchsia-300" },
};

export function DifficultyBadge({ level }: DifficultyBadgeProps) {
  const meta = labelMap[level];
  return <span className={`rounded-full px-2 xs:px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] ${meta.styles}`}>{meta.label}</span>;
}
