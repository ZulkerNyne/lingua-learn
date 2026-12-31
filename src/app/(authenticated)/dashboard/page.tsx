export const instant = false;
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import DashboardClient from "./DashboardClient";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const enrollments = await prisma.enrollment.findMany({
    where: { userId: user.id },
    include: {
      course: {
        include: {
          _count: { select: { lectures: true } },
        },
      },
    },
  });

  // Upcoming exams this week
  const now = new Date();
  const endOfWeek = new Date(now);
  endOfWeek.setDate(now.getDate() + 7);

  const upcomingExamsThisWeek = await prisma.exam.findMany({
    where: {
      courseId: { in: enrollments.map((e) => e.courseId) },
      isActive: true,
      scheduledAt: { gte: now, lte: endOfWeek },
    },
    include: { course: { select: { title: true } } },
    orderBy: { scheduledAt: "asc" },
  });

  const completedCount = enrollments.filter((e) => e.status === "COMPLETED").length;

  const attempts = await prisma.examAttempt.findMany({
    where: { userId: user.id, status: { in: ["SUBMITTED", "FLAGGED"] } },
    select: { score: true },
  });

  const totalLectures = enrollments.reduce((s, e) => s + e.course._count.lectures, 0);
  const avgScore = attempts.length > 0
    ? Math.round(attempts.reduce((s, a) => s + (a.score ?? 0), 0) / attempts.length)
    : 0;

  return (
    <DashboardClient
      userName={user.name}
      enrollmentCount={enrollments.length}
      upcomingExamCount={upcomingExamsThisWeek.length}
      completedCount={completedCount}
      totalLectures={totalLectures}
      avgScore={avgScore}
      enrollments={enrollments.map((e, i) => ({
        id: e.id,
        courseId: e.courseId,
        status: e.status,
        courseTitle: e.course.title,
        lectureCount: e.course._count.lectures,
        semester: e.course.semester,
        colorIndex: i % 6,
      }))}
      upcomingExams={upcomingExamsThisWeek.map((e) => ({
        id: e.id,
        title: e.title,
        courseTitle: e.course.title,
        scheduledAt: e.scheduledAt.toISOString(),
        duration: e.duration,
      }))}
    />
  );
}
