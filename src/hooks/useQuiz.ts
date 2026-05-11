'use client';

import { useEffect, useMemo, useState } from "react";
import { useQuizStore } from "@/store/quizStore";
import type { QuizQuestion } from "@/types/quiz";

export function useQuiz() {
  const [subjectParam, setSubjectParam] = useState("dbms");
  const [timer, setTimer] = useState(25);

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    setSubjectParam(searchParams.get("subject") ?? "dbms");
  }, []);

  const {
    subject,
    status,
    errorMessage,
    questions,
    currentIndex,
    selectedOption,
    difficulty,
    score,
    streak,
    progress,
    analytics,
    submissionResult,
    quizComplete,
    isBatchLoading,
    loadQuiz,
    selectOption,
    nextQuestion,
    prevQuestion,
    submitQuizAnswers,
    retry,
  } = useQuizStore();

  useEffect(() => {
    void loadQuiz(subjectParam);
  }, [loadQuiz, subjectParam]);

  useEffect(() => {
    setTimer(25);
  }, [currentIndex]);

  useEffect(() => {
    if (status !== "success") return;
    if (timer <= 0) {
      void nextQuestion();
      return;
    }

    const timeout = window.setTimeout(() => {
      setTimer((value) => value - 1);
    }, 1000);

    return () => window.clearTimeout(timeout);
  }, [timer, status, nextQuestion]);

  const currentQuestion: QuizQuestion | null = useMemo(() => {
    return questions[currentIndex] ?? null;
  }, [questions, currentIndex]);

  return {
    subject: subject ?? subjectParam,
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
    questionCount: questions.length,
    loadQuiz,
    selectOption,
    nextQuestion,
    prevQuestion,
    submitQuizAnswers,
    retry,
  };
}
