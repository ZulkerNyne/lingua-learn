export const instant = false;
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") redirect("/dashboard");

  const [totalStudents, totalCourses, totalExams, totalEnrollments, recentAttempts] =
    await Promise.all([
      prisma.user.count({ where: { role: "STUDENT" } }),
      prisma.course.count(),
      prisma.exam.count(),
      prisma.enrollment.count(),
      prisma.examAttempt.findMany({
        take: 10,
        orderBy: { startedAt: "desc" },
        include: {
          user: { select: { name: true, email: true } },
          exam: { select: { title: true } },
        },
      }),
    ]);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-secondary">Admin Dashboard</h1>
          <p className="text-sm text-muted mt-1">Manage courses, exams, and student data</p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/admin/courses/new"
            className="px-5 py-2.5 bg-primary text-white rounded-full text-sm font-medium hover:bg-primary-dark transition shadow-md shadow-primary/30 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Course
          </Link>
          <Link
            href="/admin/exams/new"
            className="px-5 py-2.5 bg-secondary text-white rounded-full text-sm font-medium hover:bg-secondary-light transition shadow-md flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Exam
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Students", value: totalStudents, icon: "👤", bg: "bg-purple-50", border: "border-purple-200", text: "text-primary" },
          { label: "Courses", value: totalCourses, icon: "📚", bg: "bg-pink-50", border: "border-pink-200", text: "text-pink-600" },
          { label: "Exams", value: totalExams, icon: "📝", bg: "bg-sky-50", border: "border-sky-200", text: "text-sky" },
          { label: "Enrollments", value: totalEnrollments, icon: "🎓", bg: "bg-amber-50", border: "border-amber-200", text: "text-accent" },
        ].map((stat) => (
          <div key={stat.label} className={`${stat.bg} rounded-2xl border ${stat.border} p-5 hover:shadow-md transition-shadow`}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted">{stat.label}</span>
              <span className="text-xl">{stat.icon}</span>
            </div>
            <div className={`text-3xl font-bold ${stat.text}`}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Recent Attempts */}
      <div className="bg-white rounded-2xl border border-purple-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-purple-100">
          <h2 className="text-lg font-semibold text-secondary">Recent Exam Attempts</h2>
        </div>
        {recentAttempts.length === 0 ? (
          <div className="p-8 text-center">
            <span className="text-3xl mb-2 block">📝</span>
            <p className="text-sm text-muted">No attempts yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-purple-100 bg-purple-50/50">
                  <th className="text-left py-3 px-6 font-semibold text-muted text-xs uppercase tracking-wider">Student</th>
                  <th className="text-left py-3 px-6 font-semibold text-muted text-xs uppercase tracking-wider">Exam</th>
                  <th className="text-left py-3 px-6 font-semibold text-muted text-xs uppercase tracking-wider">Score</th>
                  <th className="text-left py-3 px-6 font-semibold text-muted text-xs uppercase tracking-wider">Status</th>
                  <th className="text-left py-3 px-6 font-semibold text-muted text-xs uppercase tracking-wider">Tab Switches</th>
                  <th className="text-left py-3 px-6 font-semibold text-muted text-xs uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentAttempts.map((a) => (
                  <tr key={a.id} className="border-b border-purple-50 hover:bg-purple-50/30 transition">
                    <td className="py-3 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-primary to-pink-500 rounded-full flex items-center justify-center text-xs font-medium text-white">
                          {a.user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-medium text-secondary">{a.user.name}</div>
                          <div className="text-xs text-muted">{a.user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-6 text-secondary">{a.exam.title}</td>
                    <td className="py-3 px-6 font-bold text-secondary">
                      {a.score !== null ? `${a.score}%` : "—"}
                    </td>
                    <td className="py-3 px-6">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          a.status === "FLAGGED"
                            ? "bg-danger-light text-danger"
                            : a.status === "SUBMITTED"
                            ? "bg-success-light text-success"
                            : "bg-sky-light text-sky"
                        }`}
                      >
                        {a.status}
                      </span>
                    </td>
                    <td className="py-3 px-6">
                      <span className={a.tabSwitchCount > 0 ? "text-danger font-semibold" : "text-muted"}>
                        {a.tabSwitchCount}
                      </span>
                    </td>
                    <td className="py-3 px-6 text-muted">
                      {new Date(a.startedAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
