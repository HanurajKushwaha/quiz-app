import { create } from "zustand";
import type { Difficulty, QuizQuestion, QuizSubmissionAnswer, QuizSubmissionResult } from "@/types/quiz";
import { evaluatePerformance, getNextDifficulty } from "@/services/adaptiveEngine";
import { generateQuiz, submitQuiz } from "@/services/quizService";

export interface QuizAnswerState {
  questionId: number;
  selected: string;
  correct: boolean;
  topic: string;
}

export interface QuizHistoryItem {
  subject: string;
  score: number;
  difficulty: Difficulty;
  date: string;
}

export interface QuizAnalytics {
  accuracy: number;
  weakTopics: string[];
  difficultyProgress: Difficulty[];
  history: QuizHistoryItem[];
}

interface QuizState {
  subject: string | null;
  status: "idle" | "loading" | "success" | "error";
  errorMessage: string;
  questions: QuizQuestion[];
  currentIndex: number;
  selectedOption: string | null;
  difficulty: Difficulty;
  score: number;
  streak: number;
  progress: number;
  performanceHistory: boolean[];
  answers: QuizAnswerState[];
  analytics: QuizAnalytics;
  submissionResult: QuizSubmissionResult | null;
  quizComplete: boolean;
  isBatchLoading: boolean;
  batchSize: number;
  maxQuestions: number;
  loadQuiz: (subject: string) => Promise<void>;
  selectOption: (option: string) => void;
  nextQuestion: () => Promise<void>;
  prevQuestion: () => void;
  submitQuizAnswers: () => Promise<void>;
  resetQuiz: () => void;
  retry: () => void;
}

export const useQuizStore = create<QuizState>((set, get) => ({
  subject: null,
  status: "idle",
  errorMessage: "",
  questions: [],
  currentIndex: 0,
  selectedOption: null,
  difficulty: "medium",
  score: 0,
  streak: 0,
  progress: 0,
  performanceHistory: [],
  answers: [],
  analytics: {
    accuracy: 0,
    weakTopics: [],
    difficultyProgress: ["medium"],
    history: [],
  },
  submissionResult: null,
  quizComplete: false,
  isBatchLoading: false,
  batchSize: 5,
  maxQuestions: 10,
  loadQuiz: async (subject: string) => {
    set({
      status: "loading",
      errorMessage: "",
      subject,
      questions: [],
      currentIndex: 0,
      selectedOption: null,
      difficulty: "medium",
      score: 0,
      streak: 0,
      progress: 0,
      performanceHistory: [],
      answers: [],
      submissionResult: null,
      quizComplete: false,
      isBatchLoading: false,
      analytics: { accuracy: 0, weakTopics: [], difficultyProgress: ["medium"], history: get().analytics.history },
    });
    try {
      const questions = await generateQuiz({ subject, difficulty: "medium", count: 5 });
      set({ questions, status: "success", progress: 0 });
    } catch (error) {
      set({ status: "error", errorMessage: (error as Error)?.message ?? "Unable to start quiz." });
    }
  },
  selectOption: (option: string) => {
    set({ selectedOption: option });
  },
  nextQuestion: async () => {
    const state = get();
    if (state.status === "loading" || state.questions.length === 0) return;

    const currentQuestion = state.questions[state.currentIndex];
    if (!currentQuestion) return;

    const isCorrect = state.selectedOption === currentQuestion.correctAnswer;
    const nextPerformanceHistory = [...state.performanceHistory, isCorrect].slice(-5);
    const nextScore = state.score + (isCorrect ? 1 : 0);
    const nextStreak = isCorrect ? state.streak + 1 : 0;
    const existingAnswers = state.answers.filter((answer) => answer.questionId !== currentQuestion.id);
    const nextAnswers = [
      ...existingAnswers,
      {
        questionId: currentQuestion.id,
        selected: state.selectedOption ?? "",
        correct: isCorrect,
        topic: currentQuestion.topic,
      },
    ];
    const nextIndex = state.currentIndex + 1;
    const nextProgress = Math.round((nextIndex / state.maxQuestions) * 100);
    const nextAnalytics = {
      ...state.analytics,
      accuracy: nextAnswers.length ? Math.round((nextAnswers.filter((answer) => answer.correct).length / nextAnswers.length) * 100) : 0,
      weakTopics: Array.from(new Set(
        nextAnswers.filter((answer) => !answer.correct).map((answer) => answer.topic),
      )).slice(0, 3),
      difficultyProgress: state.analytics.difficultyProgress,
      history: state.analytics.history,
    };

    const shouldLoadNextBatch = nextIndex === state.batchSize && state.questions.length < state.maxQuestions;
    if (shouldLoadNextBatch) {
      set({ status: "loading", isBatchLoading: true });
      const nextDifficulty = getNextDifficulty(state.difficulty, nextPerformanceHistory);
      try {
        const batch = await generateQuiz({ subject: state.subject ?? "DBMS", difficulty: nextDifficulty, count: state.batchSize });
        set({
          score: nextScore,
          streak: nextStreak,
          performanceHistory: nextPerformanceHistory,
          answers: nextAnswers,
          currentIndex: nextIndex,
          selectedOption: null,
          progress: nextProgress,
          questions: [...state.questions, ...batch],
          difficulty: nextDifficulty,
          analytics: {
            ...nextAnalytics,
            difficultyProgress: [...nextAnalytics.difficultyProgress, nextDifficulty],
          },
          status: "success",
          isBatchLoading: false,
        });
      } catch (error) {
        set({ status: "error", errorMessage: (error as Error)?.message ?? "Unable to load more questions.", isBatchLoading: false });
        return;
      }
    } else {
      set({
        score: nextScore,
        streak: nextStreak,
        performanceHistory: nextPerformanceHistory,
        answers: nextAnswers,
        currentIndex: nextIndex,
        selectedOption: null,
        progress: nextProgress,
        analytics: nextAnalytics,
      });
    }

    if (nextIndex >= state.maxQuestions) {
      set({ quizComplete: true });
      await get().submitQuizAnswers();
    }
  },
  prevQuestion: () => {
    const state = get();
    if (state.currentIndex === 0) return;
    set({ currentIndex: state.currentIndex - 1, selectedOption: null });
  },
  submitQuizAnswers: async () => {
    const state = get();
    if (state.answers.length === 0 || !state.subject) return;

    set({ status: "loading", errorMessage: "" });
    const payload = {
      subject: state.subject,
      difficulty: state.difficulty,
      answers: state.answers.map<QuizSubmissionAnswer>((answer) => ({
        questionId: answer.questionId,
        selected: answer.selected,
      })),
    };

    try {
      const result = await submitQuiz(payload);
      const historyItem = {
        subject: state.subject,
        score: state.score,
        difficulty: state.difficulty,
        date: new Date().toLocaleDateString(),
      };
      set({
        submissionResult: result,
        status: "success",
        quizComplete: true,
        analytics: {
          ...state.analytics,
          history: [historyItem, ...state.analytics.history].slice(0, 6),
        },
      });
    } catch (error) {
      set({ status: "error", errorMessage: (error as Error)?.message ?? "Unable to submit answers." });
    }
  },
  resetQuiz: () => {
    set({
      subject: null,
      status: "idle",
      errorMessage: "",
      questions: [],
      currentIndex: 0,
      selectedOption: null,
      difficulty: "medium",
      score: 0,
      streak: 0,
      progress: 0,
      performanceHistory: [],
      answers: [],
      submissionResult: null,
      quizComplete: false,
      isBatchLoading: false,
      analytics: {
        accuracy: 0,
        weakTopics: [],
        difficultyProgress: ["medium"],
        history: get().analytics.history,
      },
    });
  },
  retry: () => {
    const state = get();
    if (state.subject) {
      get().loadQuiz(state.subject);
    } else {
      set({ status: "idle", errorMessage: "", isBatchLoading: false });
    }
  },
}));
