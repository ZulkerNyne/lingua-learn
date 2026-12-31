import { prisma } from "./db";

export async function checkAndUpdateCourseCompletion(userId: string, courseId: string) {
  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      lectures: { select: { id: true } },
      exams: { where: { isActive: true }, select: { id: true, passingScore: true } },
    },
  });
  if (!course) return;

  const totalLectures = course.lectures.length;
  const completedLectures = await prisma.lessonCompletion.count({
    where: {
      userId,
      lectureId: { in: course.lectures.map((l) => l.id) },
    },
  });

  if (completedLectures < totalLectures) return;

  for (const exam of course.exams) {
    const passingAttempt = await prisma.examAttempt.findFirst({
      where: {
        userId,
        examId: exam.id,
        status: { in: ["SUBMITTED", "FLAGGED"] },
        score: { gte: exam.passingScore },
      },
    });
    if (!passingAttempt) return;
  }

  await prisma.enrollment.updateMany({
    where: { userId, courseId, status: { not: "COMPLETED" } },
    data: { status: "COMPLETED" },
  });
}
