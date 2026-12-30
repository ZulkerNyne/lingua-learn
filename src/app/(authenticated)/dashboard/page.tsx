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
          exams: {
            where: { isActive: true, scheduledAt: { gte: new Date() } },
            orderBy: { scheduledAt: "asc" },
            take: 1,
          },
        },
      },
    },
  });

  const upcomingExams = await prisma.exam.findMany({
    where: {
      courseId: { in: enrollments.map((e) => e.courseId) },
      isActive: true,
      scheduledAt: { gte: new Date() },
    },
    include: { course: { select: { title: true } } },
    orderBy: { scheduledAt: "asc" },
    take: 5,
  });

  const completedCount = enrollments.filter((e) => e.status === "COMPLETED").length;

  const attempts = await prisma.examAttempt.findMany({
    where: { userId: user.id, status: { in: ["SUBMITTED", "FLAGGED"] } },
    include: {
      exam: {
        select: {
          title: true,
          passingScore: true,
          course: { select: { id: true, title: true } },
        },
      },
    },
    orderBy: { submittedAt: "desc" },
  });

  const totalLectures = enrollments.reduce((s, e) => s + e.course._count.lectures, 0);
  const avgScore = attempts.length > 0
    ? Math.round(attempts.reduce((s, a) => s + (a.score ?? 0), 0) / attempts.length)
    : 0;

  const courseResultMap = new Map<
    string,
    { courseTitle: string; exams: { title: string; score: number; passed: boolean; flagged: boolean }[] }
  >();
  for (const a of attempts) {
    const cid = a.exam.course.id;
    if (!courseResultMap.has(cid)) {
      courseResultMap.set(cid, { courseTitle: a.exam.course.title, exams: [] });
    }
    courseResultMap.get(cid)!.exams.push({
      title: a.exam.title,
      score: a.score ?? 0,
      passed: (a.score ?? 0) >= a.exam.passingScore,
      flagged: a.status === "FLAGGED",
    });
  }

  return (
    <DashboardClient
      userName={user.name}
      enrollmentCount={enrollments.length}
      upcomingExamCount={upcomingExams.length}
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
      upcomingExams={upcomingExams.map((e) => ({
        id: e.id,
        title: e.title,
        courseTitle: e.course.title,
        scheduledAt: e.scheduledAt.toISOString(),
        duration: e.duration,
      }))}
      courseResults={Array.from(courseResultMap.entries()).map(([cid, data]) => ({
        courseId: cid,
        courseTitle: data.courseTitle,
        exams: data.exams,
      }))}
    />
  );
}
