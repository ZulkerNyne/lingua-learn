export const instant = false;
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import ProfileForm from "./ProfileForm";

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const enrollments = await prisma.enrollment.findMany({
    where: { userId: user.id },
    include: { course: { select: { title: true, semester: true } } },
  });

  const attempts = await prisma.examAttempt.findMany({
    where: { userId: user.id },
    include: {
      exam: {
        select: { title: true, passingScore: true, course: { select: { title: true } } },
      },
    },
    orderBy: { startedAt: "desc" },
  });

  const courseColors = [
    "from-purple-500 to-indigo-500",
    "from-pink-500 to-rose-500",
    "from-sky-500 to-cyan-500",
    "from-amber-500 to-orange-500",
    "from-emerald-500 to-teal-500",
    "from-violet-500 to-purple-500",
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-secondary">Profile</h1>
        <p className="text-sm text-muted mt-1">Manage your account and view your progress</p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-2xl border border-purple-100 overflow-hidden mb-6 shadow-sm">
        <div className="h-28 bg-gradient-to-r from-primary via-purple-500 to-pink-500 relative">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-2 right-10 w-20 h-20 border-2 border-white/30 rounded-full" />
            <div className="absolute bottom-0 right-32 w-12 h-12 border-2 border-white/20 rounded-full" />
          </div>
        </div>
        <div className="px-6 pb-6">
          <div className="flex items-end gap-4 -mt-10 mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-pink-500 rounded-2xl flex items-center justify-center text-white text-3xl font-bold border-4 border-white shadow-lg">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="pb-1">
              <h2 className="text-xl font-bold text-secondary">{user.name}</h2>
              <p className="text-sm text-muted">{user.email}</p>
            </div>
          </div>
          <ProfileForm user={user} />
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "Courses", value: enrollments.length, icon: "📚", bg: "bg-purple-50", border: "border-purple-200" },
          { label: "Exams Taken", value: attempts.length, icon: "📝", bg: "bg-pink-50", border: "border-pink-200" },
          {
            label: "Avg Score",
            value: attempts.length > 0 ? Math.round(attempts.reduce((s, a) => s + (a.score ?? 0), 0) / attempts.length) + "%" : "—",
            icon: "📊",
            bg: "bg-sky-50",
            border: "border-sky-200",
          },
        ].map((s) => (
          <div key={s.label} className={`${s.bg} rounded-2xl border ${s.border} p-4`}>
            <div className="flex items-center gap-2 mb-2">
              <span>{s.icon}</span>
              <span className="text-xs text-muted">{s.label}</span>
            </div>
            <div className="text-2xl font-bold text-secondary">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Courses */}
        <div className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-secondary mb-4">Enrolled Courses</h3>
          {enrollments.length === 0 ? (
            <div className="text-center py-6">
              <span className="text-3xl mb-2 block">📚</span>
              <p className="text-sm text-muted">No enrollments yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {enrollments.map((e, i) => (
                <div
                  key={e.id}
                  className="flex items-center justify-between py-3 border-b border-purple-50 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 bg-gradient-to-br ${courseColors[i % courseColors.length]} rounded-xl flex items-center justify-center shadow-sm`}>
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-secondary">{e.course.title}</span>
                  </div>
                  <span className="text-xs text-muted bg-purple-50 px-2.5 py-1 rounded-full">Sem {e.course.semester}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Exam History */}
        <div className="bg-white rounded-2xl border border-purple-100 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-secondary mb-4">Exam History</h3>
          {attempts.length === 0 ? (
            <div className="text-center py-6">
              <span className="text-3xl mb-2 block">📝</span>
              <p className="text-sm text-muted">No exams taken yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {attempts.map((a) => {
                const passed = (a.score ?? 0) >= a.exam.passingScore;
                return (
                  <div
                    key={a.id}
                    className="flex items-center justify-between py-3 border-b border-purple-50 last:border-0"
                  >
                    <div>
                      <span className="text-sm font-medium text-secondary">{a.exam.title}</span>
                      <span className="text-xs text-muted ml-2">{a.exam.course.title}</span>
                    </div>
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        a.status === "FLAGGED"
                          ? "bg-danger-light text-danger"
                          : passed
                          ? "bg-success-light text-success"
                          : "bg-danger-light text-danger"
                      }`}
                    >
                      {a.status === "FLAGGED" ? "Flagged" : passed ? `${a.score}% Passed` : `${a.score}% Failed`}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
