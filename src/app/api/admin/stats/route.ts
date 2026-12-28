import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const [totalStudents, totalCourses, totalExams, totalEnrollments, recentPayments] =
    await Promise.all([
      prisma.user.count({ where: { role: "STUDENT" } }),
      prisma.course.count(),
      prisma.exam.count(),
      prisma.enrollment.count(),
      prisma.payment.findMany({
        where: { status: "COMPLETED" },
        take: 10,
        orderBy: { createdAt: "desc" },
        include: { user: { select: { name: true, email: true } } },
      }),
    ]);

  return NextResponse.json({
    totalStudents,
    totalCourses,
    totalExams,
    totalEnrollments,
    recentPayments,
  });
}
