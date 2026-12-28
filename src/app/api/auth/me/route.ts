import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }
  return NextResponse.json({ user });
}

export async function PATCH(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { name, nationality, language, phone } = await request.json();

  const updated = await prisma.user.update({
    where: { id: user.id },
    data: {
      ...(name && { name }),
      ...(nationality !== undefined && { nationality }),
      ...(language !== undefined && { language }),
      ...(phone !== undefined && { phone }),
    },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      nationality: true,
      language: true,
      phone: true,
    },
  });

  return NextResponse.json({ user: updated });
}
