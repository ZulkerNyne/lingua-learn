import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const courses = await prisma.course.findMany({
    where: { isActive: true },
    include: {
      _count: { select: { lectures: true, enrollments: true } },
    },
    orderBy: { semester: "asc" },
  });

  return NextResponse.json({ courses });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const data = await request.json();
  const course = await prisma.course.create({ data });
  return NextResponse.json({ course }, { status: 201 });
}
