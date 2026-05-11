import { NextResponse } from "next/server";
import { mockQuestions } from "@/data/mockQuestions";
import type { QuizGenerationRequest } from "@/types/quiz";

function shuffle<T>(items: T[]) {
  return [...items].sort(() => Math.random() - 0.5);
}

export async function POST(request: Request) {
  const body = (await request.json()) as QuizGenerationRequest;
  const count = body.count ?? 5;
  const subject = body.subject || "DBMS";
  const difficulty = body.difficulty || "medium";

  const candidates = mockQuestions.filter(
    (item) => item.subject.toLowerCase() === subject.toLowerCase() && item.difficulty === difficulty,
  );

  const selection = candidates.length
    ? shuffle(candidates).slice(0, count)
    : shuffle(mockQuestions.filter((item) => item.subject.toLowerCase() === subject.toLowerCase())).slice(0, count);

  return NextResponse.json({ questions: selection });
}
