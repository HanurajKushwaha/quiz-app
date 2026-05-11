'use client';

import { Navbar } from "@/components/Navbar";
import { SubjectGrid } from "@/components/SubjectGrid";

export default function SubjectsPage() {
  return (
    <main className="min-h-screen bg-slate-950">
      <Navbar />
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="mb-10 max-w-3xl space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Quiz Library</p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl">Find your next subject and test your knowledge.</h1>
          <p className="text-base leading-8 text-slate-300">Choose a topic, launch an adaptive quiz, and let the engine tailor questions to your current pace.</p>
        </div>
        <SubjectGrid />
      </div>
    </main>
  );
}
