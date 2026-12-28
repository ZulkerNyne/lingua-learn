import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const exam = await prisma.exam.findUnique({ where: { id } });
  if (!exam) {
    return NextResponse.json({ error: "Exam not found" }, { status: 404 });
  }

  const existing = await prisma.examAttempt.findUnique({
    where: { userId_examId: { userId: user.id, examId: id } },
  });

  if (existing) {
    return NextResponse.json({ attempt: existing });
  }

  const attempt = await prisma.examAttempt.create({
    data: { userId: user.id, examId: id },
  });

  return NextResponse.json({ attempt }, { status: 201 });
}
