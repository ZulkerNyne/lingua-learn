import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { checkAndUpdateCourseCompletion } from "@/lib/course-completion";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const { answers, tabSwitchCount } = await request.json();

  const attempt = await prisma.examAttempt.findUnique({
    where: { userId_examId: { userId: user.id, examId: id } },
  });

  if (!attempt || attempt.status !== "IN_PROGRESS") {
    return NextResponse.json({ error: "No active attempt" }, { status: 400 });
  }

  const questions = await prisma.question.findMany({
    where: { examId: id },
  });

  let totalScore = 0;
  let maxScore = 0;

  const answerRecords = questions.map((q) => {
    const studentAnswer = answers[q.id] || "";
    const isCorrect = studentAnswer.toLowerCase().trim() === q.correctAnswer.toLowerCase().trim();
    if (isCorrect) totalScore += q.points;
    maxScore += q.points;

    return {
      attemptId: attempt.id,
      questionId: q.id,
      answer: studentAnswer,
      isCorrect,
    };
  });

  await prisma.answer.createMany({ data: answerRecords });

  const scorePercent = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
  const flagged = (tabSwitchCount || 0) > 3;

  const updated = await prisma.examAttempt.update({
    where: { id: attempt.id },
    data: {
      submittedAt: new Date(),
      score: scorePercent,
      status: flagged ? "FLAGGED" : "SUBMITTED",
      tabSwitchCount: tabSwitchCount || 0,
      flagged,
    },
  });

  const exam = await prisma.exam.findUnique({ where: { id }, select: { courseId: true } });
  if (exam) {
    await checkAndUpdateCourseCompletion(user.id, exam.courseId);
  }

  const reviewData = questions.map((q) => {
    const record = answerRecords.find((a) => a.questionId === q.id);
    return {
      questionId: q.id,
      correctAnswer: q.correctAnswer,
      studentAnswer: record?.answer || "",
      isCorrect: record?.isCorrect || false,
    };
  });

  return NextResponse.json({
    attempt: updated,
    score: scorePercent,
    totalQuestions: questions.length,
    correctAnswers: answerRecords.filter((a) => a.isCorrect).length,
    review: reviewData,
  });
}
