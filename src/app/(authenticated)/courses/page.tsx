export const instant = false;
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import CoursesClient from "./CoursesClient";

export default async function CoursesPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const courses = await prisma.course.findMany({
    where: { isActive: true },
    include: {
      _count: { select: { lectures: true, enrollments: true } },
      enrollments: { where: { userId: user.id } },
    },
    orderBy: { semester: "asc" },
  });

  const semesters = [...new Set(courses.map((c) => c.semester))].sort();

  return (
    <CoursesClient
      courses={courses.map((c) => ({
        id: c.id,
        title: c.title,
        description: c.description,
        semester: c.semester,
        price: c.price,
        imageUrl: c.imageUrl,
        lectureCount: c._count.lectures,
        enrollmentCount: c._count.enrollments,
        isEnrolled: c.enrollments.length > 0,
      }))}
      semesters={semesters}
    />
  );
}
