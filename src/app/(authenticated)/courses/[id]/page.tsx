export const instant = false;
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import CourseContent from "./CourseContent";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const { id } = await params;
  const course = await prisma.course.findUnique({
    where: { id },
    include: {
      lectures: { orderBy: { orderIndex: "asc" } },
      resources: true,
      exams: {
        where: { isActive: true },
        orderBy: { scheduledAt: "asc" },
        include: {
          _count: { select: { questions: true } },
        },
      },
      _count: { select: { enrollments: true } },
    },
  });

  if (!course) redirect("/courses");

  const enrollment = await prisma.enrollment.findUnique({
    where: { userId_courseId: { userId: user.id, courseId: id } },
  });

  const isEnrolled = !!enrollment;

  const completions = isEnrolled
    ? await prisma.lessonCompletion.findMany({
        where: { userId: user.id, lectureId: { in: course.lectures.map(l => l.id) } },
        select: { lectureId: true, attended: true },
      })
    : [];

  const attendedCount = completions.filter(c => c.attended).length;
  const totalLectures = course.lectures.length;

  const serializedExams = course.exams.map(e => ({
    id: e.id,
    title: e.title,
    duration: e.duration,
    scheduledAt: e.scheduledAt.toISOString(),
    afterLecture: e.afterLecture,
    _count: e._count,
  }));

  return (
    <div>
      {/* Breadcrumb + metadata */}
      <div className="max-w-[1200px] mx-auto mb-5 flex items-center justify-between">
        <Link href="/courses" className="text-[11px] font-medium text-[#71717A] hover:text-[#09090B] flex items-center gap-1.5 transition">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Courses
        </Link>
        <div className="flex items-center gap-3">
          <span className="text-[11px] text-[#A1A1AA]">Semester {course.semester}</span>
          <span className="text-[11px] text-[#E4E4E7]">&middot;</span>
          <span className="text-[11px] text-[#A1A1AA]">{course._count.enrollments} {course._count.enrollments === 1 ? "Student" : "Students"}</span>
          {isEnrolled && (
            <span className="text-[10px] font-medium text-[#0D9488] flex items-center gap-1 bg-[#F0FDF4] border border-[#BBF7D0] px-2.5 py-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Enrolled
            </span>
          )}
        </div>
      </div>

      {/* Course title */}
      <div className="max-w-[1200px] mx-auto mb-5">
        <h1 className="text-lg font-semibold text-[#09090B] tracking-tight">{course.title}</h1>
        <p className="text-xs text-[#71717A] mt-1 leading-relaxed max-w-2xl">{course.description}</p>
      </div>

      <CourseContent
        courseTitle={course.title}
        courseDescription={course.description}
        lectures={course.lectures}
        resources={course.resources}
        completions={completions}
        isEnrolled={isEnrolled}
        price={course.price}
        courseId={id}
        exams={serializedExams}
        attendedCount={attendedCount}
        totalLectures={totalLectures}
      />
    </div>
  );
}
