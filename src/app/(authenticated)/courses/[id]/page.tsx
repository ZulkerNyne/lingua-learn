export const instant = false;
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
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
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-[#2c3e50] to-[#34495e] rounded-xl p-8 text-white mb-6">
            <div className="text-sm text-white/60 mb-2">
              Semester {course.semester}
            </div>
            <h1 className="text-3xl font-bold mb-3">{course.title}</h1>
            <p className="text-white/80">{course.description}</p>
            <div className="flex items-center gap-6 mt-4 text-sm text-white/60">
              <span>{course.lectures.length} Lectures</span>
              <span>{course._count.enrollments} Students</span>
              <span>{course.exams.length} Exams</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Lectures</h2>
            {course.lectures.length === 0 ? (
              <p className="text-gray-500">No lectures added yet.</p>
            ) : (
              <div className="space-y-3">
                {course.lectures.map((lecture, i) => (
                  <div
                    key={lecture.id}
                    className="flex items-center gap-4 p-4 rounded-lg border border-gray-100 hover:bg-gray-50 transition"
                  >
                    <div className="w-8 h-8 bg-[#d4a017]/10 text-[#d4a017] rounded-full flex items-center justify-center font-semibold text-sm">
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">{lecture.title}</h3>
                      {lecture.description && (
                        <p className="text-gray-500 text-sm mt-0.5">
                          {lecture.description}
                        </p>
                      )}
                    </div>
                    {isEnrolled && lecture.videoUrl && (
                      <span className="text-[#d4a017] text-sm">Watch</span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {course.exams.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-semibold mb-4">Exams</h2>
              <div className="space-y-3">
                {course.exams.map((exam) => (
                  <div
                    key={exam.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-gray-100"
                  >
                    <div>
                      <h3 className="font-medium">{exam.title}</h3>
                      <p className="text-gray-500 text-sm mt-0.5">
                        {new Date(exam.scheduledAt).toLocaleDateString("en-US", {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                    <span className="text-sm text-gray-400">
                      {exam.duration} min
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-6">
            {isEnrolled ? (
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-semibold text-lg">You&apos;re Enrolled</h3>
                <p className="text-gray-500 text-sm mt-1">
                  Access all lectures and resources
                </p>
              </div>
            ) : (
              <>
                <div className="text-center mb-4">
                  {course.price > 0 ? (
                    <div className="text-3xl font-bold text-[#d4a017]">
                      ${(course.price / 100).toFixed(2)}
                    </div>
                  ) : (
                    <div className="text-2xl font-bold text-green-600">
                      Free
                    </div>
                  )}
                </div>
                <EnrollButton courseId={id} price={course.price} />
              </>
            )}

            {course.resources.length > 0 && (
              <div className="mt-6 pt-6 border-t border-gray-100">
                <h3 className="font-semibold mb-3">Resources</h3>
                <div className="space-y-2">
                  {course.resources.map((r) => (
                    <div
                      key={r.id}
                      className="flex items-center gap-2 text-sm text-gray-600"
                    >
                      <span>📄</span>
                      <span>{r.title}</span>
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
