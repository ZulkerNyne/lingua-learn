export const instant = false;
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import Link from "next/link";
import { redirect } from "next/navigation";
import DashboardIllustration from "@/components/illustrations/DashboardIllustration";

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

  const courseColors = [
    "from-purple-500 to-indigo-500",
    "from-pink-500 to-rose-500",
    "from-sky-500 to-cyan-500",
    "from-amber-500 to-orange-500",
    "from-emerald-500 to-teal-500",
    "from-violet-500 to-purple-500",
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Banner - Elearn.com style */}
      <div className="bg-gradient-to-r from-secondary via-secondary-light to-secondary rounded-2xl p-6 lg:p-8 mb-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full blur-3xl" />
        </div>
        <div className="relative flex items-center justify-between">
          <div className="flex-1">
            <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">
              Assalamu Alaikum, {user.name}!
            </h1>
            <p className="text-white/60 max-w-md">
              Continue your Islamic learning journey. Track your progress and prepare for upcoming exams.
            </p>
            <Link
              href="/courses"
              className="inline-block mt-4 px-6 py-2.5 bg-primary text-white rounded-full text-sm font-medium hover:bg-primary-dark transition shadow-lg shadow-primary/30"
            >
              Get Started
            </Link>
          </div>
          <div className="hidden lg:block w-64">
            <DashboardIllustration className="w-full" />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          {
            label: "Enrolled Courses",
            value: enrollments.length,
            icon: "📚",
            bg: "bg-purple-50",
            border: "border-purple-200",
            text: "text-primary",
          },
          {
            label: "Upcoming Exams",
            value: upcomingExams.length,
            icon: "📅",
            bg: "bg-sky-50",
            border: "border-sky-200",
            text: "text-sky",
          },
          {
            label: "Completed",
            value: completedCount,
            icon: "✅",
            bg: "bg-green-50",
            border: "border-green-200",
            text: "text-success",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`${stat.bg} rounded-2xl border ${stat.border} p-5 hover:shadow-md transition-shadow`}
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xl">{stat.icon}</span>
              <span className="text-sm text-muted">{stat.label}</span>
            </div>
            <div className={`text-3xl font-bold ${stat.text}`}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid lg:grid-cols-5 gap-6">
        {/* Courses — 3 cols */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-secondary">My Courses</h2>
            <Link href="/courses" className="text-sm text-primary font-medium hover:underline">
              View all
            </Link>
          </div>

          {enrollments.length === 0 ? (
            <div className="bg-white rounded-2xl border border-purple-100 p-10 text-center">
              <span className="text-4xl mb-3 block">📚</span>
              <p className="text-muted text-sm mb-4">No courses yet</p>
              <Link
                href="/courses"
                className="inline-block px-5 py-2 bg-primary text-white rounded-full text-sm font-medium hover:bg-primary-dark transition"
              >
                Browse Courses
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {enrollments.map((enrollment, i) => (
                <Link
                  key={enrollment.id}
                  href={`/courses/${enrollment.courseId}`}
                  className="flex items-center gap-4 bg-white rounded-2xl border border-purple-100 p-4 hover:border-primary/30 hover:shadow-md transition-all group"
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${courseColors[i % courseColors.length]} rounded-xl flex items-center justify-center shrink-0 shadow-md`}>
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-secondary group-hover:text-primary transition">
                      {enrollment.course.title}
                    </h3>
                    <p className="text-sm text-muted">
                      {enrollment.course._count.lectures} lectures &middot; Semester{" "}
                      {enrollment.course.semester}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium shrink-0 ${
                      enrollment.status === "COMPLETED"
                        ? "bg-success-light text-success"
                        : "bg-primary-light text-primary"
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
            <h2 className="text-lg font-semibold text-secondary">Upcoming Exams</h2>
            <Link href="/calendar" className="text-sm text-primary font-medium hover:underline">
              Calendar
            </Link>
          </div>

          {upcomingExams.length === 0 ? (
            <div className="bg-white rounded-2xl border border-purple-100 p-10 text-center">
              <span className="text-4xl mb-3 block">📅</span>
              <p className="text-muted text-sm">No upcoming exams</p>
            </div>
          ) : (
            <div className="space-y-3">
              {upcomingExams.map((exam) => (
                <Link
                  key={exam.id}
                  href={`/exams/${exam.id}`}
                  className="block bg-white rounded-2xl border border-purple-100 p-4 hover:border-primary/30 hover:shadow-md transition-all"
                >
                  <h3 className="font-semibold text-secondary text-sm">
                    {exam.title}
                  </h3>
                  <p className="text-xs text-muted mt-1">{exam.course.title}</p>
                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex items-center gap-1.5 text-xs text-muted">
                      <span>📅</span>
                      {new Date(exam.scheduledAt).toLocaleDateString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      })}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted">
                      <span>⏱️</span>
                      {exam.duration} min
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Course Results */}
      {courseResultMap.size > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-secondary mb-4">My Results</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from(courseResultMap.entries()).map(([cid, data]) => {
              const allPassed = data.exams.every((e) => e.passed && !e.flagged);
              const anyFlagged = data.exams.some((e) => e.flagged);
              const avg = Math.round(
                data.exams.reduce((s, e) => s + e.score, 0) / data.exams.length
              );
              return (
                <div key={cid} className="bg-white rounded-2xl border border-purple-100 overflow-hidden hover:shadow-md transition-shadow">
                  <div
                    className={`px-5 py-3 text-sm font-semibold text-white ${
                      anyFlagged
                        ? "bg-gradient-to-r from-red-500 to-rose-500"
                        : allPassed
                        ? "bg-gradient-to-r from-emerald-500 to-teal-500"
                        : "bg-gradient-to-r from-amber-500 to-orange-500"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{data.courseTitle}</span>
                      <span className="text-xs opacity-80">
                        {anyFlagged ? "Flagged" : allPassed ? "Passed" : "In Progress"}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="text-3xl font-bold text-secondary mb-3">{avg}%</div>
                    <div className="space-y-2">
                      {data.exams.map((ex, i) => (
                        <div key={i} className="flex items-center justify-between text-sm">
                          <span className="text-muted">{ex.title}</span>
                          <span className={`font-medium ${ex.flagged ? "text-danger" : ex.passed ? "text-success" : "text-danger"}`}>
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
