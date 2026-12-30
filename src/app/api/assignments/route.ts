export const instant = false;

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { verifyToken } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const payload = await verifyToken(token);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const courseId = searchParams.get("courseId");

  const where: Record<string, unknown> = { isActive: true };
  if (courseId) where.courseId = courseId;

  const assignments = await prisma.assignment.findMany({
    where,
    include: {
      course: { select: { id: true, title: true } },
      submissions: {
        where: { userId: payload.userId },
        select: { id: true, status: true, submittedAt: true, feedback: true, grade: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(assignments);
}

export async function POST(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const payload = await verifyToken(token);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = await prisma.user.findUnique({ where: { id: payload.userId } });
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const { courseId, title, description, type, dueDate } = body;

  const assignment = await prisma.assignment.create({
    data: {
      courseId,
      title,
      description,
      type: type || "PHOTO_UPLOAD",
      dueDate: dueDate ? new Date(dueDate) : null,
    },
  });

  return NextResponse.json(assignment, { status: 201 });
}
