'use client';

export function LoadingSkeleton() {
  return (
    <div className="grid gap-4 sm:gap-5 lg:gap-6">
      {[...Array(3)].map((_, index) => (
        <div key={index} className="animate-pulse rounded-xl sm:rounded-2xl lg:rounded-[2rem] bg-slate-900/90 p-4 sm:p-6 lg:p-8 shadow-lg shadow-slate-950/20">
          <div className="h-5 sm:h-6 w-32 sm:w-40 rounded-full bg-slate-800" />
          <div className="mt-4 sm:mt-5 lg:mt-6 space-y-3 sm:space-y-4">
            <div className="h-3 sm:h-4 w-full rounded-full bg-slate-800" />
            <div className="h-3 sm:h-4 w-5/6 rounded-full bg-slate-800" />
            <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2">
              <div className="h-12 sm:h-14 rounded-2xl sm:rounded-3xl bg-slate-800" />
              <div className="h-12 sm:h-14 rounded-2xl sm:rounded-3xl bg-slate-800" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
