export const instant = false;

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const sessions = await prisma.tarbiyahSession.findMany({
    where: { isActive: true },
    orderBy: { orderIndex: "asc" },
  });
  return NextResponse.json(sessions);
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const session = await prisma.tarbiyahSession.create({
    data: {
      title: body.title,
      speaker: body.speaker,
      description: body.description,
      youtubeUrl: body.youtubeUrl,
      date: body.date,
      type: body.type || "Islamic Lecture",
      orderIndex: body.orderIndex || 0,
    },
  });
  return NextResponse.json(session);
}

export async function PUT(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const session = await prisma.tarbiyahSession.update({
    where: { id: body.id },
    data: {
      title: body.title,
      speaker: body.speaker,
      description: body.description,
      youtubeUrl: body.youtubeUrl,
      date: body.date,
      type: body.type,
      orderIndex: body.orderIndex,
      isActive: body.isActive,
    },
  });
  return NextResponse.json(session);
}

export async function DELETE(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await req.json();
  await prisma.tarbiyahSession.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
