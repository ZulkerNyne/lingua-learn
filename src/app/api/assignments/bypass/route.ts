import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  if (!process.env.BYPASS_ENROLL_PASSWORD) {
    return NextResponse.json({ error: "Bypass disabled" }, { status: 404 });
  }

  const { password } = await request.json();

  if (password !== process.env.BYPASS_ENROLL_PASSWORD) {
    return NextResponse.json({ error: "Wrong password" }, { status: 403 });
  }

  return NextResponse.json({ success: true });
}
