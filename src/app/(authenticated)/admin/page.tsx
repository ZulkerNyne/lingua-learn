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
          <h1 className="text-2xl font-bold text-[#1a2332]">Admin Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Manage courses, exams, and student data</p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/admin/courses/new"
            className="px-4 py-2 bg-[#c8961e] text-white rounded-lg text-sm font-medium hover:bg-[#a67c17] transition flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Course
          </Link>
          <Link
            href="/admin/exams/new"
            className="px-4 py-2 bg-[#1a2332] text-white rounded-lg text-sm font-medium hover:bg-[#243447] transition flex items-center gap-2"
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
          { label: "Students", value: totalStudents, icon: "👤", color: "text-blue-600 bg-blue-50" },
          { label: "Courses", value: totalCourses, icon: "📚", color: "text-[#c8961e] bg-[#c8961e]/10" },
          { label: "Exams", value: totalExams, icon: "📝", color: "text-emerald-600 bg-emerald-50" },
          { label: "Enrollments", value: totalEnrollments, icon: "🎓", color: "text-purple-600 bg-purple-50" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-500">{stat.label}</span>
              <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm ${stat.color}`}>
                {stat.icon}
              </span>
            </div>
            <div className="text-3xl font-bold text-[#1a2332]">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Recent Attempts */}
      <div className="bg-white rounded-xl border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-[#1a2332]">Recent Exam Attempts</h2>
        </div>
        {recentAttempts.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-sm text-gray-500">No attempts yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-[#f8fafc]">
                  <th className="text-left py-3 px-6 font-medium text-gray-500 text-xs uppercase tracking-wider">Student</th>
                  <th className="text-left py-3 px-6 font-medium text-gray-500 text-xs uppercase tracking-wider">Exam</th>
                  <th className="text-left py-3 px-6 font-medium text-gray-500 text-xs uppercase tracking-wider">Score</th>
                  <th className="text-left py-3 px-6 font-medium text-gray-500 text-xs uppercase tracking-wider">Status</th>
                  <th className="text-left py-3 px-6 font-medium text-gray-500 text-xs uppercase tracking-wider">Tab Switches</th>
                  <th className="text-left py-3 px-6 font-medium text-gray-500 text-xs uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentAttempts.map((a) => (
                  <tr key={a.id} className="border-b border-gray-50 hover:bg-[#f8fafc] transition">
                    <td className="py-3 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-xs font-medium text-gray-500">
                          {a.user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-medium text-[#1a2332]">{a.user.name}</div>
                          <div className="text-xs text-gray-400">{a.user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-6 text-gray-600">{a.exam.title}</td>
                    <td className="py-3 px-6 font-semibold text-[#1a2332]">
                      {a.score !== null ? `${a.score}%` : "—"}
                    </td>
                    <td className="py-3 px-6">
                      <span
                        className={`px-2 py-1 rounded-md text-xs font-medium ${
                          a.status === "FLAGGED"
                            ? "bg-red-50 text-red-600"
                            : a.status === "SUBMITTED"
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-blue-50 text-blue-600"
                        }`}
                      >
                        {a.status}
                      </span>
                    </td>
                    <td className="py-3 px-6">
                      <span className={a.tabSwitchCount > 0 ? "text-red-500 font-medium" : "text-gray-400"}>
                        {a.tabSwitchCount}
                      </span>
                    </td>
                    <td className="py-3 px-6 text-gray-400">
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
