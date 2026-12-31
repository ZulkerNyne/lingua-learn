export const instant = false;
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import CalendarView from "./CalendarView";

export default async function CalendarPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const enrollments = await prisma.enrollment.findMany({
    where: { userId: user.id },
    select: { courseId: true },
  });

  const exams = await prisma.exam.findMany({
    where: {
      courseId: { in: enrollments.map((e) => e.courseId) },
      isActive: true,
    },
    include: {
      course: { select: { title: true } },
      attempts: { where: { userId: user.id } },
    },
    orderBy: { scheduledAt: "asc" },
  });

  const events = exams.map((exam) => ({
    id: exam.id,
    title: `${exam.title} (${exam.course.title})`,
    date: exam.scheduledAt.toISOString(),
    duration: exam.duration,
    courseTitle: exam.course.title,
    hasAttempt: exam.attempts.length > 0,
    score: exam.attempts[0]?.score ?? null,
    status: exam.attempts[0]?.status ?? null,
  }));

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-zinc-900">Exam Schedule</h1>
        <p className="text-sm text-zinc-500 mt-1">Track your upcoming exams and results</p>
      </div>
      <CalendarView events={events} />
    </div>
  );
}
