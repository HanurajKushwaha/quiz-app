'use client';

interface TimerProps {
  seconds: number;
}

export function Timer({ seconds }: TimerProps) {
  return (
    <div className="inline-flex items-center gap-3 rounded-3xl bg-slate-950/90 px-4 py-3 text-sm text-slate-200 shadow-lg shadow-slate-950/20">
      <span className="inline-flex h-10 min-w-[2.5rem] items-center justify-center rounded-full bg-white/5 text-lg font-semibold text-cyan-300">
        {seconds}
      </span>
      <div>
        <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Timer</p>
        <p className="text-sm text-slate-300">Answer before time runs out.</p>
      </div>
    </div>
  );
}
