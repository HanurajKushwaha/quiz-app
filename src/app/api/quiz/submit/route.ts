import { NextResponse } from "next/server";
import { mockQuestions } from "@/data/mockQuestions";
import type { QuizSubmissionRequest, QuizSubmissionResult } from "@/types/quiz";

export async function POST(request: Request) {
  const body = (await request.json()) as QuizSubmissionRequest;

  const questionMap = mockQuestions.reduce<Record<number, typeof mockQuestions[number]>>((map, question) => {
    map[question.id] = question;
    return map;
  }, {});

  const detail = body.answers.map((answer) => {
    const question = questionMap[answer.questionId];
    const correct = question?.correctAnswer === answer.selected;
    return {
      questionId: answer.questionId,
      correct,
      topic: question?.topic ?? "General",
    };
  });

  const correct = detail.filter((item) => item.correct).length;
  const total = detail.length;
  const weakTopics = Array.from(
    new Set(detail.filter((item) => !item.correct).map((item) => item.topic)),
  ).slice(0, 4);

  const result: QuizSubmissionResult = {
    total,
    correct,
    accuracy: total ? Math.round((correct / total) * 100) : 0,
    weakTopics,
    detail,
  };

  return NextResponse.json(result);
}
