import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const course = await prisma.course.findUnique({
    where: { id },
    include: {
      lectures: { orderBy: { orderIndex: "asc" } },
      resources: true,
      exams: { where: { isActive: true }, orderBy: { scheduledAt: "asc" } },
      _count: { select: { enrollments: true } },
    },
  });

  if (!course) {
    return NextResponse.json({ error: "Course not found" }, { status: 404 });
  }

  return NextResponse.json({ course });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();

  const updated = await prisma.course.update({
    where: { id },
    data: {
      title: body.title,
      description: body.description,
      semester: body.semester,
      price: body.price,
      isFree: body.price === 0,
      category: body.category,
    },
  });

  // Update lectures if provided
  if (body.lectures && Array.isArray(body.lectures)) {
    for (const lec of body.lectures) {
      if (lec.id) {
        await prisma.lecture.update({
          where: { id: lec.id },
          data: {
            title: lec.title,
            description: lec.description,
            youtubeUrl: lec.youtubeUrl,
            orderIndex: lec.orderIndex,
          },
        });
      } else {
        await prisma.lecture.create({
          data: {
            courseId: id,
            title: lec.title,
            description: lec.description || "",
            youtubeUrl: lec.youtubeUrl || null,
            orderIndex: lec.orderIndex,
          },
        });
      }
    }
  }

  // Update exam placement if provided
  if (body.exams && Array.isArray(body.exams)) {
    for (const exam of body.exams) {
      if (exam.id) {
        await prisma.exam.update({
          where: { id: exam.id },
          data: { afterLecture: exam.afterLecture },
        });
      }
    }
  }

  return NextResponse.json({ course: updated });
}
