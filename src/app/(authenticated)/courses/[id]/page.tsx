export const instant = false;
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import EnrollButton from "./EnrollButton";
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
      exams: { where: { isActive: true }, orderBy: { scheduledAt: "asc" } },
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

  return (
    <div>
      {/* Back link + enrollment bar */}
      <div className="max-w-7xl mx-auto mb-4 flex items-center justify-between">
        <Link href="/courses" className="text-xs text-zinc-500 hover:text-[#40BF93] flex items-center gap-1 transition">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Courses
        </Link>
        <div className="flex items-center gap-3">
          <span className="text-xs text-zinc-400">Semester {course.semester}</span>
          <span className="text-xs text-zinc-300">|</span>
          <span className="text-xs text-zinc-400">{course._count.enrollments} students</span>
          {!isEnrolled && (
            <EnrollButton courseId={id} price={course.price} />
          )}
          {isEnrolled && (
            <span className="text-xs text-[#40BF93] font-medium flex items-center gap-1 bg-[#E0F2F1] px-3 py-1.5 rounded-full">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Enrolled
            </span>
          )}
        </div>
      </div>

      {/* Main course content — Zad Academy style */}
      <CourseContent
        courseTitle={course.title}
        courseDescription={course.description}
        lectures={course.lectures}
        resources={course.resources}
        completions={completions}
        isEnrolled={isEnrolled}
      />

      {/* Exams Section */}
      {course.exams.length > 0 && (
        <div className="max-w-7xl mx-auto mt-6 lg:pl-[280px]">
          <div className="bg-white rounded-xl border border-zinc-200">
            <div className="px-5 py-3 border-b border-zinc-200 bg-[#FCE4EC]">
              <h2 className="text-sm font-semibold text-zinc-900">Exams</h2>
            </div>
            <div className="divide-y divide-zinc-100">
              {course.exams.map((exam) => (
                <Link
                  key={exam.id}
                  href={`/exams/${exam.id}`}
                  className="flex items-center justify-between px-5 py-4 hover:bg-zinc-50 transition"
                >
                  <div>
                    <h3 className="text-sm font-medium text-zinc-900">{exam.title}</h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      {new Date(exam.scheduledAt).toLocaleDateString("en-US", {
                        weekday: "short", month: "short", day: "numeric",
                        hour: "2-digit", minute: "2-digit",
                      })}
                    </p>
                  </div>
                  <span className="text-xs text-zinc-400">{exam.duration} min</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
