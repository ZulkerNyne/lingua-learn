import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { lectureId } = await req.json();
  if (!lectureId) return NextResponse.json({ error: "Missing lectureId" }, { status: 400 });

  const lecture = await prisma.lecture.findUnique({
    where: { id: lectureId },
    select: { courseId: true },
  });
  if (!lecture) return NextResponse.json({ error: "Lecture not found" }, { status: 404 });

  const enrollment = await prisma.enrollment.findUnique({
    where: { userId_courseId: { userId: user.id, courseId: lecture.courseId } },
  });
  if (!enrollment) return NextResponse.json({ error: "Not enrolled" }, { status: 403 });

  const completion = await prisma.lessonCompletion.upsert({
    where: { userId_lectureId: { userId: user.id, lectureId } },
    create: { userId: user.id, lectureId, attended: true },
    update: { attended: true },
  });

  return NextResponse.json({ success: true, completion });
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const completions = await prisma.lessonCompletion.findMany({
    where: { userId: user.id, attended: true },
    select: { lectureId: true, completedAt: true },
  });

  return NextResponse.json(completions);
}
