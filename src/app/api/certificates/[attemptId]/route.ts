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
          course: { select: { title: true, lectures: { select: { id: true } } } },
        },
      },
    },
  });

  if (!attempt) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (attempt.userId !== user.id && user.role !== "ADMIN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (attempt.status !== "SUBMITTED" || (attempt.score ?? 0) < attempt.exam.passingScore) {
    return NextResponse.json({ error: "Certificate not available" }, { status: 400 });
  }

  const completedDate = (attempt.submittedAt ?? new Date()).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric",
  }).toUpperCase();

  const courseCode = attempt.exam.course.title.substring(0, 2).toUpperCase();
  const year = new Date(attempt.submittedAt ?? Date.now()).getFullYear();
  const certId = `LL-${courseCode}-${year}-${attempt.id.slice(-4).toUpperCase()}`;
  const lessonCount = attempt.exam.course.lectures.length;
  const score = attempt.score ?? 0;
  const grade = score >= 90 ? "PASS WITH DISTINCTION" : score >= 75 ? "PASS WITH MERIT" : "PASS";

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 850 1100" width="850" height="1100">
  <defs>
    <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#C8961E"/>
      <stop offset="50%" stop-color="#E0C060"/>
      <stop offset="100%" stop-color="#C8961E"/>
    </linearGradient>
    <linearGradient id="sealGold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#D4A830"/>
      <stop offset="100%" stop-color="#8B6914"/>
    </linearGradient>
  </defs>

  <!-- Dark navy background -->
  <rect width="850" height="1100" fill="#1B2838"/>

  <!-- Inner cream panel -->
  <rect x="35" y="35" width="780" height="1030" fill="#FEFCF4"/>

  <!-- Gold double border -->
  <rect x="35" y="35" width="780" height="1030" fill="none" stroke="#C8961E" stroke-width="3"/>
  <rect x="50" y="50" width="750" height="1000" fill="none" stroke="#C8961E" stroke-width="1.5"/>

  <!-- Corner ornaments -->
  <g fill="#C8961E">
    <rect x="43" y="43" width="20" height="3"/><rect x="43" y="43" width="3" height="20"/>
    <rect x="787" y="43" width="20" height="3" transform="translate(1594 86) scale(-1 1)"/><rect x="807" y="43" width="3" height="20"/>
    <rect x="43" y="1057" width="20" height="3"/><rect x="43" y="1042" width="3" height="20"/>
    <rect x="807" y="1057" width="20" height="3" transform="translate(1594 2114) scale(-1 1)"/><rect x="807" y="1042" width="3" height="20"/>
  </g>

  <!-- LL Monogram Logo -->
  <g transform="translate(425, 120)">
    <text font-family="Georgia, 'Times New Roman', serif" font-size="52" fill="url(#goldGrad)" text-anchor="middle" font-style="italic" font-weight="bold" y="0">LL</text>
    <text font-family="Georgia, 'Times New Roman', serif" font-size="8" fill="#C8961E" text-anchor="middle" letter-spacing="4" y="22">LINGUALEARN</text>
    <text font-family="Georgia, 'Times New Roman', serif" font-size="6.5" fill="#8B7355" text-anchor="middle" letter-spacing="2" y="34">ONLINE ISLAMIC STUDIES LMS</text>
  </g>

  <!-- Certificate of Achievement -->
  <text x="425" y="200" font-family="Georgia, 'Times New Roman', serif" font-size="42" fill="url(#goldGrad)" text-anchor="middle" letter-spacing="3" font-weight="bold">CERTIFICATE</text>
  <text x="425" y="235" font-family="Georgia, 'Times New Roman', serif" font-size="24" fill="url(#goldGrad)" text-anchor="middle" font-style="italic">of</text>
  <text x="425" y="280" font-family="Georgia, 'Times New Roman', serif" font-size="36" fill="url(#goldGrad)" text-anchor="middle" letter-spacing="5" font-weight="bold">ACHIEVEMENT</text>

  <!-- This is to certify -->
  <text x="425" y="340" font-family="Georgia, 'Times New Roman', serif" font-size="13" fill="#5A5A5A" text-anchor="middle" letter-spacing="2">THIS IS TO CERTIFY THAT:</text>

  <!-- Student Name -->
  <text x="425" y="410" font-family="Georgia, 'Times New Roman', serif" font-size="40" fill="#1B2838" text-anchor="middle" font-weight="bold" letter-spacing="3">${escapeXml(attempt.user.name.toUpperCase())}</text>

  <!-- Gold line under name -->
  <line x1="150" y1="430" x2="700" y2="430" stroke="url(#goldGrad)" stroke-width="1.5"/>

  <!-- Description -->
  <text x="425" y="475" font-family="Georgia, 'Times New Roman', serif" font-size="11" fill="#5A5A5A" text-anchor="middle" letter-spacing="2">HAS SUCCESSFULLY COMPLETED THE PROCTORED</text>
  <text x="425" y="495" font-family="Georgia, 'Times New Roman', serif" font-size="11" fill="#5A5A5A" text-anchor="middle" letter-spacing="2">EXAMINATION &amp; QUALIFIED IN:</text>

  <!-- Course title -->
  <text x="425" y="545" font-family="Georgia, 'Times New Roman', serif" font-size="22" fill="#C8961E" text-anchor="middle" letter-spacing="2" font-weight="bold">${escapeXml(attempt.exam.course.title.toUpperCase())}</text>

  <!-- Course description -->
  <text x="425" y="580" font-family="Georgia, 'Times New Roman', serif" font-size="10" fill="#6B6B6B" text-anchor="middle">A comprehensive course verified with academic integrity</text>
  <text x="425" y="596" font-family="Georgia, 'Times New Roman', serif" font-size="10" fill="#6B6B6B" text-anchor="middle">under strict proctored examination.</text>

  <!-- Grade -->
  <text x="425" y="645" font-family="Georgia, 'Times New Roman', serif" font-size="13" fill="#1B2838" text-anchor="middle" letter-spacing="2" font-weight="bold">GRADE: ${grade} (${score}%)</text>
  <text x="425" y="665" font-family="Georgia, 'Times New Roman', serif" font-size="11" fill="#5A5A5A" text-anchor="middle" letter-spacing="1">${lessonCount} LESSONS • PROCTORED EXAMINATION</text>

  <!-- Gold seal -->
  <g transform="translate(185, 820)">
    <circle cx="0" cy="0" r="45" fill="url(#sealGold)" opacity="0.9"/>
    <circle cx="0" cy="0" r="38" fill="none" stroke="#E0C060" stroke-width="1"/>
    <circle cx="0" cy="0" r="35" fill="none" stroke="#E0C060" stroke-width="0.5"/>
    ${Array.from({length: 24}, (_, i) => {
      const angle = (i * 15 * Math.PI) / 180;
      const x1 = Math.cos(angle) * 42;
      const y1 = Math.sin(angle) * 42;
      const x2 = Math.cos(angle) * 48;
      const y2 = Math.sin(angle) * 48;
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#E0C060" stroke-width="2"/>`;
    }).join("")}
    <text x="0" y="-12" font-family="Georgia, serif" font-size="6" fill="#FFF8E1" text-anchor="middle" letter-spacing="1">LINGUALEARN</text>
    <text x="0" y="2" font-family="Georgia, serif" font-size="14" fill="#FFF8E1" text-anchor="middle" font-weight="bold" font-style="italic">LL</text>
    <text x="0" y="14" font-family="Georgia, serif" font-size="5" fill="#FFF8E1" text-anchor="middle" letter-spacing="0.5">PROCTORED EXAM</text>
    <text x="0" y="22" font-family="Georgia, serif" font-size="5" fill="#FFF8E1" text-anchor="middle" letter-spacing="0.5">VERIFIED • CERTIFIED</text>
  </g>

  <!-- Signatures -->
  <g transform="translate(540, 760)">
    <text x="0" y="0" font-family="'Brush Script MT', 'Segoe Script', cursive" font-size="24" fill="#1B2838">Abdul-Karim</text>
    <line x1="-40" y1="10" x2="140" y2="10" stroke="#1B2838" stroke-width="0.8"/>
    <text x="50" y="28" font-family="Georgia, serif" font-size="8" fill="#1B2838" text-anchor="middle" letter-spacing="1">SHEIKH DR. ABDUL-KARIM AL-AZHARI</text>
    <text x="50" y="40" font-family="Georgia, serif" font-size="7" fill="#6B6B6B" text-anchor="middle" font-style="italic">Dean of Islamic Studies</text>
  </g>

  <g transform="translate(540, 850)">
    <text x="0" y="0" font-family="'Brush Script MT', 'Segoe Script', cursive" font-size="24" fill="#1B2838">Tariq Hash</text>
    <line x1="-40" y1="10" x2="140" y2="10" stroke="#1B2838" stroke-width="0.8"/>
    <text x="50" y="28" font-family="Georgia, serif" font-size="8" fill="#1B2838" text-anchor="middle" letter-spacing="1">DR. TARIQ AL-HASHIMI</text>
    <text x="50" y="40" font-family="Georgia, serif" font-size="7" fill="#6B6B6B" text-anchor="middle" font-style="italic">Academic Director, LinguaLearn</text>
  </g>

  <!-- Certificate ID and Date -->
  <text x="185" y="920" font-family="Georgia, serif" font-size="8" fill="#1B2838" text-anchor="middle" letter-spacing="1">CERTIFICATE ID: ${certId}</text>
  <text x="185" y="936" font-family="Georgia, serif" font-size="8" fill="#1B2838" text-anchor="middle" letter-spacing="1">DATE: ${completedDate}</text>
</svg>`;

  return new NextResponse(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Content-Disposition": `inline; filename="certificate-${certId}.svg"`,
    },
  });
}

function escapeXml(str: string): string {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
