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
          _count: { select: { lectures: true, exams: true } },
          lectures: {
            select: { id: true, title: true, orderIndex: true },
            orderBy: { orderIndex: "asc" },
          },
        },
      },
    },
  });

  const now = new Date();
  const endOfWeek = new Date(now);
  endOfWeek.setDate(now.getDate() + 7);

  const upcomingExam = await prisma.exam.findFirst({
    where: {
      courseId: { in: enrollments.map((e) => e.courseId) },
      isActive: true,
      scheduledAt: { gte: now },
    },
    include: { course: { select: { title: true } } },
    orderBy: { scheduledAt: "asc" },
  });

  const completedCount = enrollments.filter((e) => e.status === "COMPLETED").length;

  const lessonCompletions = await prisma.lessonCompletion.findMany({
    where: { userId: user.id },
    select: { lectureId: true, completedAt: true },
  });
  const completedLectureIds = new Set(lessonCompletions.map((lc) => lc.lectureId));

  const recentAttempts = await prisma.examAttempt.findMany({
    where: { userId: user.id, status: { in: ["SUBMITTED", "FLAGGED"] } },
    include: { exam: { select: { title: true, course: { select: { title: true } } } } },
    orderBy: { submittedAt: "desc" },
    take: 5,
  });

  const totalLectures = enrollments.reduce((s, e) => s + e.course._count.lectures, 0);
  const completedLectures = enrollments.reduce(
    (s, e) => s + e.course.lectures.filter((l) => completedLectureIds.has(l.id)).length,
    0
  );
  const overallProgress = totalLectures > 0 ? Math.round((completedLectures / totalLectures) * 100) : 0;

  let continueLesson: { courseTitle: string; courseId: string; lessonTitle: string; lessonNumber: number; totalLessons: number } | null = null;
  for (const e of enrollments) {
    if (e.status === "COMPLETED") continue;
    const nextLesson = e.course.lectures.find((l) => !completedLectureIds.has(l.id));
    if (nextLesson) {
      const lessonIndex = e.course.lectures.indexOf(nextLesson);
      continueLesson = {
        courseTitle: e.course.title,
        courseId: e.courseId,
        lessonTitle: nextLesson.title,
        lessonNumber: lessonIndex + 1,
        totalLessons: e.course.lectures.length,
      };
      break;
    }
  }

  return (
    <DashboardClient
      userName={user.name}
      enrollmentCount={enrollments.length}
      completedCount={completedCount}
      overallProgress={overallProgress}
      upcomingExam={upcomingExam ? {
        title: upcomingExam.title,
        courseTitle: upcomingExam.course.title,
        scheduledAt: upcomingExam.scheduledAt.toISOString(),
        duration: upcomingExam.duration,
      } : null}
      continueLesson={continueLesson}
      enrollments={enrollments.map((e) => {
        const completed = e.course.lectures.filter((l) => completedLectureIds.has(l.id)).length;
        const total = e.course._count.lectures;
        const nextLesson = e.course.lectures.find((l) => !completedLectureIds.has(l.id));
        return {
          id: e.id,
          courseId: e.courseId,
          status: e.status,
          courseTitle: e.course.title,
          completedLectures: completed,
          totalLectures: total,
          progress: total > 0 ? Math.round((completed / total) * 100) : 0,
          nextLessonTitle: nextLesson?.title ?? null,
          enrolledAt: e.enrolledAt.toISOString(),
        };
      })}
      recentActivity={recentAttempts.map((a) => ({
        id: a.id,
        examTitle: a.exam.title,
        courseTitle: a.exam.course.title,
        score: a.score ?? 0,
        passed: (a.score ?? 0) >= 60,
        submittedAt: a.submittedAt?.toISOString() ?? a.startedAt.toISOString(),
      }))}
    />
  );
}
