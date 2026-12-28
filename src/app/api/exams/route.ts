import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const enrollments = await prisma.enrollment.findMany({
    where: { userId: user.id },
    select: { courseId: true },
  });

  const courseIds = enrollments.map((e) => e.courseId);

  const exams = await prisma.exam.findMany({
    where: { courseId: { in: courseIds }, isActive: true },
    include: {
      course: { select: { title: true } },
      attempts: { where: { userId: user.id } },
    },
    orderBy: { scheduledAt: "asc" },
  });

  return NextResponse.json({ exams });
}
