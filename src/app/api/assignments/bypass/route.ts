import { NextRequest, NextResponse } from "next/server";

const BYPASS_PASSWORD = process.env.BYPASS_ENROLL_PASSWORD || "letmein2027";

export async function POST(request: NextRequest) {
  const { password } = await request.json();

  if (password !== BYPASS_PASSWORD) {
    return NextResponse.json({ error: "Wrong password" }, { status: 403 });
  }

  return NextResponse.json({ success: true });
}
