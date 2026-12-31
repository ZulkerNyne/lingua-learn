export const instant = false;
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import MyCoursesClient from "./MyCoursesClient";

export default async function MyCoursesPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const enrollments = await prisma.enrollment.findMany({
    where: { userId: user.id },
    include: {
      course: {
        include: {
          _count: { select: { lectures: true, exams: true } },
        },
      },
    },
    orderBy: { enrolledAt: "desc" },
  });

  const lessonCompletions = await prisma.lessonCompletion.findMany({
    where: { userId: user.id },
    select: { lectureId: true },
  });

  const completedLectureIds = new Set(lessonCompletions.map((lc) => lc.lectureId));

  const coursesWithProgress = enrollments.map((e, i) => {
    const totalLectures = e.course._count.lectures;
    let completedLectures = 0;
    return {
      id: e.courseId,
      title: e.course.title,
      description: e.course.description,
      category: e.course.category || "islamic-studies",
      lectureCount: totalLectures,
      examCount: e.course._count.exams,
      semester: e.course.semester,
      status: e.status,
      enrolledAt: e.enrolledAt.toISOString(),
      colorIndex: i % 6,
      price: e.course.price,
      isFree: e.course.isFree,
      imageUrl: e.course.imageUrl,
    };
  });

  return <MyCoursesClient courses={coursesWithProgress} />;
}
