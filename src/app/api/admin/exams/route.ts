import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { courseId, title, description, scheduledAt, duration, passingScore, questions } =
    await request.json();

  const exam = await prisma.exam.create({
    data: {
      courseId,
      title,
      description,
      scheduledAt: new Date(scheduledAt),
      duration,
      passingScore: passingScore || 60,
      questions: {
        create: questions.map(
          (
            q: { text: string; type: string; options: string[]; correctAnswer: string; points: number },
            i: number
          ) => ({
            text: q.text,
            type: q.type || "MCQ",
            options: q.options,
            correctAnswer: q.correctAnswer,
            points: q.points || 1,
            orderIndex: i + 1,
          })
        ),
      },
    },
    include: { questions: true },
  });

  return NextResponse.json({ exam }, { status: 201 });
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const exams = await prisma.exam.findMany({
    include: {
      course: { select: { title: true } },
      _count: { select: { questions: true, attempts: true } },
    },
    orderBy: { scheduledAt: "desc" },
  });

  return NextResponse.json({ exams });
}
