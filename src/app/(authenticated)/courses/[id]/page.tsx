export const instant = false;
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import EnrollButton from "./EnrollButton";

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

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Hero */}
          <div className="bg-gradient-to-br from-[#1a2332] to-[#2d4052] rounded-xl p-8 text-white">
            <div className="text-xs text-white/50 uppercase tracking-wider mb-3">
              Semester {course.semester}
            </div>
            <h1 className="text-2xl font-bold mb-3">{course.title}</h1>
            <p className="text-white/70 text-sm leading-relaxed">{course.description}</p>
            <div className="flex items-center gap-5 mt-5 text-xs text-white/40">
              <span className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {course.lectures.length} Lectures
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                {course._count.enrollments} Students
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                {course.exams.length} Exams
              </span>
            </div>
          </div>

          {/* Lectures */}
          <div className="bg-white rounded-xl border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-[#1a2332]">Lectures</h2>
            </div>
            {course.lectures.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-sm text-gray-500">No lectures added yet.</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {course.lectures.map((lecture, i) => (
                  <div
                    key={lecture.id}
                    className="flex items-center gap-4 px-6 py-4 hover:bg-[#f8fafc] transition"
                  >
                    <div className="w-8 h-8 bg-[#c8961e]/10 text-[#c8961e] rounded-lg flex items-center justify-center font-semibold text-xs">
                      {i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-[#1a2332]">{lecture.title}</h3>
                      {lecture.description && (
                        <p className="text-xs text-gray-400 mt-0.5 truncate">{lecture.description}</p>
                      )}
                    </div>
                    {isEnrolled && lecture.videoUrl && (
                      <span className="text-xs text-[#c8961e] font-medium flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                        </svg>
                        Watch
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Exams */}
          {course.exams.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-100">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="text-lg font-semibold text-[#1a2332]">Exams</h2>
              </div>
              <div className="divide-y divide-gray-50">
                {course.exams.map((exam) => (
                  <Link
                    key={exam.id}
                    href={`/exams/${exam.id}`}
                    className="flex items-center justify-between px-6 py-4 hover:bg-[#f8fafc] transition"
                  >
                    <div>
                      <h3 className="text-sm font-medium text-[#1a2332]">{exam.title}</h3>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {new Date(exam.scheduledAt).toLocaleDateString("en-US", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                    <span className="text-xs text-gray-400">{exam.duration} min</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div>
          <div className="bg-white rounded-xl border border-gray-100 p-6 sticky top-6">
            {isEnrolled ? (
              <div className="text-center">
                <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <svg className="w-7 h-7 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-semibold text-[#1a2332]">You&apos;re Enrolled</h3>
                <p className="text-xs text-gray-500 mt-1">
                  Access all lectures and resources
                </p>
              </div>
            ) : (
              <>
                <div className="text-center mb-5">
                  {course.price > 0 ? (
                    <div className="text-3xl font-bold text-[#c8961e]">
                      ${(course.price / 100).toFixed(2)}
                    </div>
                  ) : (
                    <div className="text-xl font-bold text-emerald-600 bg-emerald-50 py-2 rounded-lg">
                      Free Course
                    </div>
                  )}
                </div>
                <EnrollButton courseId={id} price={course.price} />
              </>
            )}

            {course.resources.length > 0 && (
              <div className="mt-6 pt-6 border-t border-gray-100">
                <h3 className="text-sm font-semibold text-[#1a2332] mb-3">Resources</h3>
                <div className="space-y-2">
                  {course.resources.map((r) => (
                    <div
                      key={r.id}
                      className="flex items-center gap-2 text-sm text-gray-500"
                    >
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                      <span className="text-xs">{r.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
