'use client';

export function LoadingSkeleton() {
  return (
    <div className="grid gap-6">
      {[...Array(3)].map((_, index) => (
        <div key={index} className="animate-pulse rounded-[2rem] bg-slate-900/90 p-8 shadow-lg shadow-slate-950/20">
          <div className="h-6 w-40 rounded-full bg-slate-800" />
          <div className="mt-6 space-y-4">
            <div className="h-4 w-full rounded-full bg-slate-800" />
            <div className="h-4 w-5/6 rounded-full bg-slate-800" />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="h-14 rounded-3xl bg-slate-800" />
              <div className="h-14 rounded-3xl bg-slate-800" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
