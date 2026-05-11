export type Difficulty = "easy" | "medium" | "hard";

export interface QuizQuestion {
  id: number;
  subject: string;
  difficulty: Difficulty;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  topic: string;
}

export interface QuizGenerationRequest {
  subject: string;
  difficulty: Difficulty;
  count?: number;
}

export interface QuizSubmissionAnswer {
  questionId: number;
  selected: string;
}

export interface QuizSubmissionRequest {
  subject: string;
  difficulty: Difficulty;
  answers: QuizSubmissionAnswer[];
}

export interface QuizSubmissionResult {
  total: number;
  correct: number;
  accuracy: number;
  weakTopics: string[];
  detail: Array<{
    questionId: number;
    correct: boolean;
    topic: string;
  }>;
}
