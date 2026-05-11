'use client';

import Link from "next/link";
import { useMemo } from "react";
import { ChevronLeft, ArrowRight, RefreshCcw } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { QuestionCard } from "@/components/QuestionCard";
import { OptionButton } from "@/components/OptionButton";
import { ProgressBar } from "@/components/ProgressBar";
import { Timer } from "@/components/Timer";
import { DifficultyBadge } from "@/components/DifficultyBadge";
import { QuizHeader } from "@/components/QuizHeader";
import { ResultCard } from "@/components/ResultCard";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { useQuiz } from "@/hooks/useQuiz";

export default function QuizPage() {
  const {
    subject,
    status,
    errorMessage,
    currentQuestion,
    selectedOption,
    difficulty,
    score,
    streak,
    progress,
    analytics,
    submissionResult,
    quizComplete,
    isBatchLoading,
    timer,
    currentIndex,
    questionCount,
    selectOption,
    nextQuestion,
    prevQuestion,
    submitQuizAnswers,
    retry,
  } = useQuiz();

  const isLastQuestion = currentIndex + 1 >= 10;
  const explanationVisible = currentQuestion !== null && selectedOption !== null;

  const headerLabel = useMemo(() => {
    return subject ? subject.toUpperCase() : "Adaptive Quiz";
  }, [subject]);

  return (
    <main className="min-h-screen bg-slate-950">
      <Navbar />
      <div className="mx-auto w-full max-w-7xl px-3 sm:px-6 py-4 sm:py-6 lg:py-10">
        <QuizHeader subject={headerLabel} score={score} streak={streak} accuracy={analytics.accuracy} difficulty={difficulty} />

        {(status === "loading" || isBatchLoading) && <LoadingSkeleton />}

        {status === "error" && (
          <div className="rounded-xl sm:rounded-[2rem] border border-rose-500/20 bg-rose-500/10 p-6 sm:p-8 lg:p-10 text-slate-100 shadow-lg shadow-rose-500/10">
            <p className="text-lg sm:text-xl font-semibold">Something went wrong.</p>
            <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-slate-200">{errorMessage || "Unable to load the quiz."}</p>
            <button onClick={retry} className="mt-4 sm:mt-6 inline-flex items-center gap-2 sm:gap-3 rounded-full bg-rose-500 px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-white transition hover:bg-rose-400">
              <RefreshCcw className="h-3 w-3 sm:h-4 sm:w-4" /> Retry
            </button>
          </div>
        )}

        {submissionResult ? (
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1fr_0.8fr]">
            <ResultCard result={submissionResult} />
            <div className="rounded-xl sm:rounded-[2rem] border border-white/10 bg-slate-950/90 p-6 sm:p-8 text-slate-200 shadow-2xl shadow-slate-950/20">
              <h2 className="mb-4 sm:mb-6 text-xl sm:text-2xl font-semibold text-white">Next steps</h2>
              <p className="mb-4 sm:mb-6 text-xs sm:text-sm text-slate-300">Review weak topics and return to the dashboard to see analytics for your recent run.</p>
              <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-4 sm:px-5 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
                View Dashboard <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
              </Link>
            </div>
          </div>
        ) : currentQuestion ? (
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1fr_0.8fr]">
            <div className="space-y-4 sm:space-y-6">
              <div className="rounded-xl sm:rounded-[2rem] border border-white/10 bg-slate-950/90 p-4 sm:p-6 shadow-2xl shadow-slate-950/20">
                <div className="mb-4 sm:mb-5 flex flex-col gap-3 sm:gap-4">
                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Progress</p>
                    <ProgressBar value={progress} />
                  </div>
                  <div className="flex flex-col xs:flex-row xs:items-center xs:justify-between gap-2 xs:gap-3">
                    <Timer seconds={timer} />
                    <DifficultyBadge level={difficulty} />
                  </div>
                </div>
                <QuestionCard question={currentQuestion} index={currentIndex} total={10} />
              </div>

              <div className="grid gap-2 sm:gap-4">
                {currentQuestion.options.map((option) => (
                  <OptionButton
                    key={option}
                    option={option}
                    active={selectedOption === option}
                    disabled={quizComplete}
                    onSelect={() => selectOption(option)}
                  />
                ))}
              </div>

              <div className="flex flex-col gap-2 sm:gap-3">
                <button
                  onClick={prevQuestion}
                  disabled={currentIndex === 0}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 sm:px-5 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-slate-200 transition hover:border-cyan-400/30 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4" /> Previous
                </button>
                <div className="flex flex-col xs:flex-row gap-2 sm:gap-3">
                  {!isLastQuestion ? (
                    <button
                      onClick={nextQuestion}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-4 sm:px-5 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                    >
                      Next Question
                      <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
                    </button>
                  ) : (
                    <button
                      onClick={submitQuizAnswers}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-fuchsia-500 px-4 sm:px-5 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-white transition hover:bg-fuchsia-400"
                    >
                      Submit Quiz
                    </button>
                  )}
                </div>
              </div>
            </div>

            <aside className="space-y-4 sm:space-y-6 rounded-xl sm:rounded-[2rem] border border-white/10 bg-slate-950/90 p-4 sm:p-6 lg:p-8 shadow-2xl shadow-slate-950/20">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Explanation</p>
                <p className="mt-3 sm:mt-4 min-h-[4rem] sm:min-h-[5rem] text-xs sm:text-sm text-slate-300">{explanationVisible ? currentQuestion.explanation : "Select an option to reveal an explanation and reinforce the concept."}</p>
              </div>
              <div className="rounded-2xl sm:rounded-3xl bg-white/5 p-4 sm:p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Quiz insights</p>
                <div className="mt-3 sm:mt-4 space-y-2 text-xs sm:text-sm text-slate-300">
                  <p>Answered: {currentIndex} / 10</p>
                  <p>Current streak: {streak}</p>
                  <p>Subject: {subject}</p>
                </div>
              </div>
            </aside>
          </div>
        ) : (
          <div className="rounded-xl sm:rounded-[2rem] border border-white/10 bg-slate-950/90 p-8 sm:p-12 text-center text-slate-200 shadow-2xl shadow-slate-950/20">
            <p className="text-lg sm:text-xl font-semibold text-white">No question available yet.</p>
            <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-slate-400">Try refreshing or choose another subject from the subject library.</p>
            <Link href="/subjects" className="mt-6 sm:mt-8 inline-flex items-center gap-2 rounded-full bg-cyan-400 px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
              Browse Subjects
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
