'use client';

import { Navbar } from "@/components/Navbar";
import { SubjectGrid } from "@/components/SubjectGrid";

export default function SubjectsPage() {
  return (
    <main className="min-h-screen bg-slate-950">
      <Navbar />
      <div className="mx-auto w-full max-w-7xl px-3 sm:px-6 py-6 sm:py-10 lg:py-14">
        <div className="mb-8 sm:mb-10 max-w-3xl space-y-2 sm:space-y-3">
          <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-cyan-300/80">Quiz Library</p>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-semibold text-white">Find your next subject and test your knowledge.</h1>
          <p className="text-xs sm:text-sm lg:text-base leading-6 sm:leading-8 text-slate-300">Choose a topic, launch an adaptive quiz, and let the engine tailor questions to your current pace.</p>
        </div>
        <SubjectGrid />
      </div>
    </main>
  );
}
