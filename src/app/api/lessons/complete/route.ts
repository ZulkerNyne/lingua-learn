export const instant = false;

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import { checkAndUpdateCourseCompletion } from "@/lib/course-completion";

export async function POST(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const payload = await verifyToken(token);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { lectureId } = body;

  const lecture = await prisma.lecture.findUnique({
    where: { id: lectureId },
    select: { courseId: true },
  });
  if (!lecture) return NextResponse.json({ error: "Lecture not found" }, { status: 404 });

  const completion = await prisma.lessonCompletion.upsert({
    where: {
      userId_lectureId: {
        userId: payload.userId,
        lectureId,
      },
    },
    update: {},
    create: {
      userId: payload.userId,
      lectureId,
    },
  });

  await checkAndUpdateCourseCompletion(payload.userId, lecture.courseId);

  return NextResponse.json(completion);
}

export async function GET(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const payload = await verifyToken(token);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const courseId = searchParams.get("courseId");

  const where: Record<string, unknown> = { userId: payload.userId };
  if (courseId) {
    where.lecture = { courseId };
  }

  const completions = await prisma.lessonCompletion.findMany({
    where,
    include: { lecture: { select: { id: true, title: true, courseId: true } } },
  });

  return NextResponse.json(completions);
}
