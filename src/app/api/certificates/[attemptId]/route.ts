import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ attemptId: string }> }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { attemptId } = await params;

  const attempt = await prisma.examAttempt.findUnique({
    where: { id: attemptId },
    include: {
      user: { select: { name: true, email: true } },
      exam: {
        select: {
          title: true,
          passingScore: true,
          course: { select: { title: true } },
        },
      },
    },
  });

  if (!attempt) {
    return NextResponse.json({ error: "Attempt not found" }, { status: 404 });
  }

  if (attempt.userId !== user.id && user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  if (attempt.status !== "SUBMITTED" || (attempt.score ?? 0) < attempt.exam.passingScore) {
    return NextResponse.json({ error: "Certificate not available — exam not passed" }, { status: 400 });
  }

  const completedDate = attempt.submittedAt
    ? new Date(attempt.submittedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });

  const certId = `LL-${attempt.id.slice(0, 8).toUpperCase()}`;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1056 816" width="1056" height="816">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1a2332"/>
      <stop offset="100%" stop-color="#2d4052"/>
    </linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#c8961e"/>
      <stop offset="100%" stop-color="#e0b040"/>
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="1056" height="816" fill="url(#bg)"/>

  <!-- Inner white area -->
  <rect x="40" y="40" width="976" height="736" rx="12" fill="white"/>

  <!-- Gold border frame -->
  <rect x="56" y="56" width="944" height="704" rx="8" fill="none" stroke="url(#gold)" stroke-width="3"/>

  <!-- Corner ornaments -->
  <circle cx="56" cy="56" r="8" fill="#c8961e"/>
  <circle cx="1000" cy="56" r="8" fill="#c8961e"/>
  <circle cx="56" cy="760" r="8" fill="#c8961e"/>
  <circle cx="1000" cy="760" r="8" fill="#c8961e"/>

  <!-- Logo -->
  <rect x="488" y="90" width="48" height="48" rx="10" fill="#c8961e"/>
  <text x="512" y="124" font-family="Georgia, serif" font-size="28" font-weight="bold" fill="white" text-anchor="middle">L</text>

  <!-- Title -->
  <text x="528" y="180" font-family="Georgia, serif" font-size="16" fill="#c8961e" text-anchor="middle" letter-spacing="6">LINGUALEARN</text>

  <!-- Certificate of -->
  <text x="528" y="230" font-family="Georgia, serif" font-size="14" fill="#64748b" text-anchor="middle" letter-spacing="4">CERTIFICATE OF COMPLETION</text>

  <!-- Decorative line -->
  <line x1="300" y1="250" x2="756" y2="250" stroke="#c8961e" stroke-width="1" opacity="0.4"/>

  <!-- This certifies -->
  <text x="528" y="290" font-family="Georgia, serif" font-size="14" fill="#64748b" text-anchor="middle">This is to certify that</text>

  <!-- Student name -->
  <text x="528" y="340" font-family="Georgia, serif" font-size="36" font-weight="bold" fill="#1a2332" text-anchor="middle">${escapeXml(attempt.user.name)}</text>

  <!-- Underline for name -->
  <line x1="280" y1="355" x2="776" y2="355" stroke="#c8961e" stroke-width="2"/>

  <!-- Description -->
  <text x="528" y="400" font-family="Georgia, serif" font-size="14" fill="#64748b" text-anchor="middle">has successfully completed the examination</text>

  <!-- Exam title -->
  <text x="528" y="440" font-family="Georgia, serif" font-size="24" font-weight="bold" fill="#1a2332" text-anchor="middle">${escapeXml(attempt.exam.title)}</text>

  <!-- Course -->
  <text x="528" y="475" font-family="Georgia, serif" font-size="16" fill="#64748b" text-anchor="middle">in ${escapeXml(attempt.exam.course.title)}</text>

  <!-- Score -->
  <text x="528" y="520" font-family="Georgia, serif" font-size="18" fill="#c8961e" text-anchor="middle">Score: ${attempt.score}%</text>

  <!-- Decorative line -->
  <line x1="300" y1="550" x2="756" y2="550" stroke="#c8961e" stroke-width="1" opacity="0.4"/>

  <!-- Date and ID -->
  <text x="260" y="620" font-family="Georgia, serif" font-size="12" fill="#64748b" text-anchor="middle">Date of Completion</text>
  <text x="260" y="645" font-family="Georgia, serif" font-size="14" font-weight="bold" fill="#1a2332" text-anchor="middle">${completedDate}</text>
  <line x1="160" y1="655" x2="360" y2="655" stroke="#1a2332" stroke-width="1"/>

  <text x="528" y="620" font-family="Georgia, serif" font-size="12" fill="#64748b" text-anchor="middle">Certificate ID</text>
  <text x="528" y="645" font-family="Georgia, serif" font-size="14" font-weight="bold" fill="#1a2332" text-anchor="middle">${certId}</text>
  <line x1="428" y1="655" x2="628" y2="655" stroke="#1a2332" stroke-width="1"/>

  <text x="796" y="620" font-family="Georgia, serif" font-size="12" fill="#64748b" text-anchor="middle">Authorized By</text>
  <text x="796" y="645" font-family="Georgia, serif" font-size="14" font-weight="bold" fill="#1a2332" text-anchor="middle">LinguaLearn Academy</text>
  <line x1="696" y1="655" x2="896" y2="655" stroke="#1a2332" stroke-width="1"/>

  <!-- Footer -->
  <text x="528" y="720" font-family="Georgia, serif" font-size="10" fill="#94a3b8" text-anchor="middle">This certificate verifies the successful completion of the above examination on the LinguaLearn platform.</text>
  <text x="528" y="740" font-family="Georgia, serif" font-size="10" fill="#94a3b8" text-anchor="middle">Verify at lingualearn.com/verify/${certId}</text>
</svg>`;

  return new NextResponse(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Content-Disposition": `inline; filename="certificate-${certId}.svg"`,
    },
  });
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
