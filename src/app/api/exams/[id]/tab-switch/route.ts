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
  const attempt = await prisma.examAttempt.findUnique({
    where: { userId_examId: { userId: user.id, examId: id } },
  });

  if (!attempt || attempt.status !== "IN_PROGRESS") {
    return NextResponse.json({ error: "No active attempt" }, { status: 400 });
  }

  const updated = await prisma.examAttempt.update({
    where: { id: attempt.id },
    data: { tabSwitchCount: { increment: 1 } },
  });

  if (updated.tabSwitchCount >= 5) {
    await prisma.examAttempt.update({
      where: { id: attempt.id },
      data: { status: "FLAGGED", flagged: true },
    });
    return NextResponse.json({ warning: "Exam auto-submitted due to excessive tab switches", autoSubmit: true });
  }

  return NextResponse.json({
    tabSwitchCount: updated.tabSwitchCount,
    warning: `Warning ${updated.tabSwitchCount}/5: Tab switching detected. Your exam may be flagged.`,
  });
}
