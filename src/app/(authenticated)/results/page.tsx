export const instant = false;
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import ResultsClient from "./ResultsClient";

export default async function ResultsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const enrollments = await prisma.enrollment.findMany({
    where: { userId: user.id },
    include: {
      course: {
        include: {
          lectures: { select: { id: true } },
          exams: {
            where: { isActive: true },
            select: { id: true, title: true, passingScore: true },
          },
        },
      },
    },
  });

  const courseIds = enrollments.map((e) => e.courseId);

  const attempts = await prisma.examAttempt.findMany({
    where: {
      userId: user.id,
      status: { in: ["SUBMITTED", "FLAGGED"] },
      exam: { courseId: { in: courseIds } },
    },
    include: {
      exam: { select: { id: true, courseId: true, title: true, passingScore: true } },
    },
    orderBy: { submittedAt: "desc" },
  });

  const completions = await prisma.lessonCompletion.findMany({
    where: {
      userId: user.id,
      attended: true,
      lecture: { courseId: { in: courseIds } },
    },
    select: { lectureId: true, lecture: { select: { courseId: true } } },
  });

  const courseResults = enrollments.map((enrollment) => {
    const course = enrollment.course;
    const courseAttempts = attempts.filter((a) => a.exam.courseId === course.id);
    const courseCompletions = completions.filter(
      (c) => c.lecture.courseId === course.id
    );

    const examResults = course.exams.map((exam) => {
      const examAttempts = courseAttempts.filter((a) => a.exam.id === exam.id);
      const best = examAttempts.length > 0
        ? examAttempts.reduce((b, a) => ((a.score ?? 0) > (b.score ?? 0) ? a : b))
        : null;
      return {
        examId: exam.id,
        examTitle: exam.title,
        passingScore: exam.passingScore,
        bestScore: best?.score ?? null,
        passed: best ? (best.score ?? 0) >= exam.passingScore : false,
        bestAttemptId: best?.id ?? null,
      };
    });

    const examsWithScores = examResults.filter((r) => r.bestScore !== null);
    const totalScore =
      examsWithScores.length > 0
        ? Math.round(
            examsWithScores.reduce((s, r) => s + (r.bestScore ?? 0), 0) /
              examsWithScores.length
          )
        : null;

    const attendedCount = courseCompletions.length;
    const totalLectures = course.lectures.length;
    const allExamsPassed =
      examResults.length > 0 && examResults.every((r) => r.passed);
    const allAttended = totalLectures > 0 && attendedCount === totalLectures;
    const courseCompleted = allExamsPassed && allAttended;
    const passingAttemptId = allExamsPassed
      ? examResults.find((r) => r.bestAttemptId)?.bestAttemptId ?? null
      : null;

    return {
      courseId: course.id,
      courseTitle: course.title,
      totalScore,
      attendedCount,
      totalLectures,
      courseCompleted,
      passingAttemptId,
      examResults,
    };
  });

  return <ResultsClient courses={courseResults} />;
}
