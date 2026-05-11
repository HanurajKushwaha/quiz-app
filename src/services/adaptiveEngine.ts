import type { Difficulty } from "@/types/quiz";

export function evaluatePerformance(correctAnswers: boolean[]): "increase" | "decrease" | "same" {
  const correctCount = correctAnswers.filter(Boolean).length;
  if (correctCount >= 4) return "increase";
  if (correctCount <= 2) return "decrease";
  return "same";
}

export function increaseDifficulty(level: Difficulty): Difficulty {
  if (level === "easy") return "medium";
  if (level === "medium") return "hard";
  return "hard";
}

export function decreaseDifficulty(level: Difficulty): Difficulty {
  if (level === "hard") return "medium";
  if (level === "medium") return "easy";
  return "easy";
}

export function getNextDifficulty(current: Difficulty, recentPerformance: boolean[]): Difficulty {
  const signal = evaluatePerformance(recentPerformance);
  if (signal === "increase") return increaseDifficulty(current);
  if (signal === "decrease") return decreaseDifficulty(current);
  return current;
}
