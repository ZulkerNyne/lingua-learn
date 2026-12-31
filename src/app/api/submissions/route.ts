export const instant = false;

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { verifyToken } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const payload = await verifyToken(token);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = await prisma.user.findUnique({ where: { id: payload.userId } });

  const where: Record<string, unknown> = {};

  if (user?.role === "ADMIN") {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    if (status) where.status = status;
  } else {
    where.userId = payload.userId;
  }

  const submissions = await prisma.submission.findMany({
    where,
    include: {
      assignment: { include: { course: { select: { title: true } } } },
      user: { select: { id: true, name: true, email: true } },
    },
    orderBy: { submittedAt: "desc" },
  });

  return NextResponse.json(submissions);
}

export async function POST(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const payload = await verifyToken(token);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { assignmentId, type, content, imageUrls } = body;

  const existingCount = await prisma.submission.count({
    where: { userId: payload.userId, assignmentId },
  });

  if (existingCount >= 3) {
    return NextResponse.json(
      { error: "Maximum 3 submissions per assignment. Contact the Muallimah if you need to resubmit." },
      { status: 429 }
    );
  }

  const submission = await prisma.submission.create({
    data: {
      userId: payload.userId,
      assignmentId,
      type: type || "PHOTO",
      content,
      imageUrls: imageUrls || [],
    },
  });

  return NextResponse.json(submission, { status: 201 });
}

export async function PATCH(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const payload = await verifyToken(token);
  if (!payload) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = await prisma.user.findUnique({ where: { id: payload.userId } });
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const { submissionId, status, feedback, grade } = body;

  const submission = await prisma.submission.update({
    where: { id: submissionId },
    data: {
      status,
      feedback,
      grade,
      reviewedAt: new Date(),
    },
  });

  return NextResponse.json(submission);
}
