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
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <div className="flex gap-3">
          <Link
            href="/admin/courses/new"
            className="px-5 py-2.5 bg-[#d4a017] text-white rounded-lg font-medium hover:bg-[#b8860b] transition"
          >
            + New Course
          </Link>
          <Link
            href="/admin/exams/new"
            className="px-5 py-2.5 bg-[#2c3e50] text-white rounded-lg font-medium hover:opacity-90 transition"
          >
            + New Exam
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-6 mb-10">
        {[
          { label: "Students", value: totalStudents, color: "text-blue-600" },
          { label: "Courses", value: totalCourses, color: "text-[#d4a017]" },
          { label: "Exams", value: totalExams, color: "text-green-600" },
          { label: "Enrollments", value: totalEnrollments, color: "text-purple-600" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
          >
            <div className={`text-3xl font-bold ${stat.color}`}>
              {stat.value}
            </div>
            <div className="text-gray-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Exam Attempts</h2>
        {recentAttempts.length === 0 ? (
          <p className="text-gray-500">No attempts yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-3 px-2 font-medium text-gray-500">
                    Student
                  </th>
                  <th className="text-left py-3 px-2 font-medium text-gray-500">
                    Exam
                  </th>
                  <th className="text-left py-3 px-2 font-medium text-gray-500">
                    Score
                  </th>
                  <th className="text-left py-3 px-2 font-medium text-gray-500">
                    Status
                  </th>
                  <th className="text-left py-3 px-2 font-medium text-gray-500">
                    Tab Switches
                  </th>
                  <th className="text-left py-3 px-2 font-medium text-gray-500">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentAttempts.map((a) => (
                  <tr key={a.id} className="border-b border-gray-50">
                    <td className="py-3 px-2">
                      <div>{a.user.name}</div>
                      <div className="text-xs text-gray-400">
                        {a.user.email}
                      </div>
                    </td>
                    <td className="py-3 px-2">{a.exam.title}</td>
                    <td className="py-3 px-2 font-medium">
                      {a.score !== null ? `${a.score}%` : "—"}
                    </td>
                    <td className="py-3 px-2">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          a.status === "FLAGGED"
                            ? "bg-red-100 text-red-700"
                            : a.status === "SUBMITTED"
                            ? "bg-green-100 text-green-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {a.status}
                      </span>
                    </td>
                    <td className="py-3 px-2">
                      <span
                        className={
                          a.tabSwitchCount > 0
                            ? "text-red-500 font-medium"
                            : ""
                        }
                      >
                        {a.tabSwitchCount}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-gray-400">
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
