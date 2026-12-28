export const instant = false;
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const enrollments = await prisma.enrollment.findMany({
    where: { userId: user.id },
    include: {
      course: {
        include: {
          _count: { select: { lectures: true } },
          exams: {
            where: { isActive: true, scheduledAt: { gte: new Date() } },
            orderBy: { scheduledAt: "asc" },
            take: 1,
          },
        },
      },
    },
  });

  const upcomingExams = await prisma.exam.findMany({
    where: {
      courseId: { in: enrollments.map((e) => e.courseId) },
      isActive: true,
      scheduledAt: { gte: new Date() },
    },
    include: { course: { select: { title: true } } },
    orderBy: { scheduledAt: "asc" },
    take: 5,
  });

  const completedCount = enrollments.filter((e) => e.status === "COMPLETED").length;

  const courseResults = await prisma.examAttempt.findMany({
    where: { userId: user.id, status: { in: ["SUBMITTED", "FLAGGED"] } },
    include: {
      exam: {
        select: {
          title: true,
          passingScore: true,
          course: { select: { id: true, title: true } },
        },
      },
    },
    orderBy: { submittedAt: "desc" },
  });

  const courseResultMap = new Map<
    string,
    { courseTitle: string; exams: { title: string; score: number; passed: boolean; flagged: boolean }[] }
  >();
  for (const a of courseResults) {
    const cid = a.exam.course.id;
    if (!courseResultMap.has(cid)) {
      courseResultMap.set(cid, { courseTitle: a.exam.course.title, exams: [] });
    }
    courseResultMap.get(cid)!.exams.push({
      title: a.exam.title,
      score: a.score ?? 0,
      passed: (a.score ?? 0) >= a.exam.passingScore,
      flagged: a.status === "FLAGGED",
    });
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 bg-[#c8961e]/10 rounded-full flex items-center justify-center text-[#c8961e] font-semibold">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#1a2332]">
              Welcome back, {user.name}
            </h1>
            <p className="text-sm text-gray-500">
              Continue your language learning journey
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          {
            label: "Enrolled Courses",
            value: enrollments.length,
            icon: (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            ),
            color: "text-[#c8961e] bg-[#c8961e]/10",
          },
          {
            label: "Upcoming Exams",
            value: upcomingExams.length,
            icon: (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            ),
            color: "text-blue-600 bg-blue-50",
          },
          {
            label: "Completed",
            value: completedCount,
            icon: (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ),
            color: "text-emerald-600 bg-emerald-50",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-xl border border-gray-100 p-5"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${stat.color}`}>
                {stat.icon}
              </div>
              <span className="text-sm text-gray-500">{stat.label}</span>
            </div>
            <div className="text-3xl font-bold text-[#1a2332]">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid lg:grid-cols-5 gap-6">
        {/* Courses — 3 cols */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#1a2332]">My Courses</h2>
            <Link href="/courses" className="text-sm text-[#c8961e] font-medium hover:underline">
              View all
            </Link>
          </div>

          {enrollments.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-100 p-10 text-center">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <p className="text-gray-500 text-sm mb-4">No courses yet</p>
              <Link
                href="/courses"
                className="inline-block px-5 py-2 bg-[#c8961e] text-white rounded-lg text-sm font-medium hover:bg-[#a67c17] transition"
              >
                Browse Courses
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {enrollments.map((enrollment) => (
                <Link
                  key={enrollment.id}
                  href={`/courses/${enrollment.courseId}`}
                  className="flex items-center gap-4 bg-white rounded-xl border border-gray-100 p-4 hover:border-[#c8961e]/30 hover:shadow-sm transition group"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-[#1a2332] to-[#243447] rounded-lg flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-[#c8961e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-[#1a2332] group-hover:text-[#c8961e] transition">
                      {enrollment.course.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {enrollment.course._count.lectures} lectures &middot; Semester{" "}
                      {enrollment.course.semester}
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-md text-xs font-medium shrink-0 ${
                      enrollment.status === "COMPLETED"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-blue-50 text-blue-700"
                    }`}
                  >
                    {enrollment.status === "COMPLETED" ? "Completed" : "Active"}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Exams — 2 cols */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#1a2332]">Upcoming Exams</h2>
            <Link href="/calendar" className="text-sm text-[#c8961e] font-medium hover:underline">
              Calendar
            </Link>
          </div>

          {upcomingExams.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-100 p-10 text-center">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-gray-500 text-sm">No upcoming exams</p>
            </div>
          ) : (
            <div className="space-y-3">
              {upcomingExams.map((exam) => (
                <Link
                  key={exam.id}
                  href={`/exams/${exam.id}`}
                  className="block bg-white rounded-xl border border-gray-100 p-4 hover:border-[#c8961e]/30 hover:shadow-sm transition"
                >
                  <h3 className="font-semibold text-[#1a2332] text-sm">
                    {exam.title}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">{exam.course.title}</p>
                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {new Date(exam.scheduledAt).toLocaleDateString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      })}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {exam.duration} min
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Course Results — Zad Academy style */}
      {courseResultMap.size > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-[#1a2332] mb-4">My Results</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from(courseResultMap.entries()).map(([cid, data]) => {
              const allPassed = data.exams.every((e) => e.passed && !e.flagged);
              const anyFlagged = data.exams.some((e) => e.flagged);
              const avg = Math.round(
                data.exams.reduce((s, e) => s + e.score, 0) / data.exams.length
              );
              return (
                <div
                  key={cid}
                  className="bg-white rounded-xl border border-gray-100 overflow-hidden"
                >
                  <div
                    className={`px-5 py-3 text-sm font-semibold text-white ${
                      anyFlagged
                        ? "bg-red-500"
                        : allPassed
                        ? "bg-emerald-600"
                        : "bg-amber-500"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{data.courseTitle}</span>
                      <span className="text-xs opacity-80">
                        {anyFlagged
                          ? "Flagged"
                          : allPassed
                          ? "Passed"
                          : "In Progress"}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="text-3xl font-bold text-[#1a2332] mb-3">
                      {avg}%
                    </div>
                    <div className="space-y-2">
                      {data.exams.map((ex, i) => (
                        <div key={i} className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">{ex.title}</span>
                          <span
                            className={`font-medium ${
                              ex.flagged
                                ? "text-red-500"
                                : ex.passed
                                ? "text-emerald-600"
                                : "text-red-500"
                            }`}
                          >
                            {ex.flagged ? "Flagged" : `${ex.score}%`}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
