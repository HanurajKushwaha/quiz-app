import type {
  Difficulty,
  QuizGenerationRequest,
  QuizSubmissionRequest,
  QuizSubmissionResult,
  QuizQuestion,
} from "@/types/quiz";

const apiUrl = "/api/quiz";

export async function generateQuiz(
  request: QuizGenerationRequest,
): Promise<QuizQuestion[]> {
  const response = await fetch(`${apiUrl}/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Unable to generate quiz questions.");
  }

  const data = await response.json();
  return data.questions as QuizQuestion[];
}

export async function submitQuiz(
  payload: QuizSubmissionRequest,
): Promise<QuizSubmissionResult> {
  const response = await fetch(`${apiUrl}/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Unable to submit quiz responses.");
  }

  return response.json() as Promise<QuizSubmissionResult>;
}
