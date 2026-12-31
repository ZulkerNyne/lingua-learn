export const instant = false;

import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [enrollments, examAttempts, submissions, lessonCompletions, contributions] = await Promise.all([
    prisma.enrollment.findMany({
      where: { userId: user.id },
      include: { course: { select: { title: true, description: true } } },
    }),
    prisma.examAttempt.findMany({
      where: { userId: user.id },
      include: { exam: { select: { title: true, courseId: true } } },
      orderBy: { startedAt: "desc" },
    }),
    prisma.submission.findMany({
      where: { userId: user.id },
      include: { assignment: { select: { title: true, course: { select: { title: true } } } } },
      orderBy: { submittedAt: "desc" },
    }),
    prisma.lessonCompletion.findMany({
      where: { userId: user.id },
      include: { lecture: { select: { title: true } } },
    }),
    prisma.contribution.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const exportData = {
    exportedAt: new Date().toISOString(),
    student: {
      name: user.name,
      email: user.email,
    },
    enrollments: enrollments.map(e => ({
      course: e.course.title,
      status: e.status,
      enrolledAt: e.enrolledAt,
    })),
    examResults: examAttempts.map(a => ({
      exam: a.exam.title,
      score: a.score,
      status: a.status,
      tabSwitches: a.tabSwitchCount,
      date: a.startedAt,
    })),
    assignments: submissions.map(s => ({
      assignment: s.assignment.title,
      course: s.assignment.course.title,
      type: s.type,
      content: s.content,
      imageUrls: s.imageUrls,
      status: s.status,
      feedback: s.feedback,
      grade: s.grade,
      submittedAt: s.submittedAt,
    })),
    attendance: lessonCompletions.map(c => ({
      lesson: c.lecture.title,
      attended: c.attended,
      completedAt: c.completedAt,
    })),
    contributions: contributions.map(c => ({
      amount: `$${(c.amount / 100).toFixed(2)}`,
      status: c.status,
      month: c.month,
      year: c.year,
      date: c.createdAt,
    })),
  };

  return new NextResponse(JSON.stringify(exportData, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="lingualearn-data-${user.name.replace(/\s+/g, "-").toLowerCase()}-${new Date().toISOString().split("T")[0]}.json"`,
    },
  });
}
