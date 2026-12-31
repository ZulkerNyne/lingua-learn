export const instant = false;
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import Link from "next/link";

const cardColors = ["#FFF8E1", "#EDE7F6", "#FCE4EC", "#E0F2F1"];
const iconColors = ["#F59E0B", "#7C3AED", "#EC4899", "#10B981"];
const icons = [
  "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
  "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
  "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
  "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
];

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") redirect("/dashboard");

  const [totalStudents, totalCourses, totalExams, totalEnrollments, recentAttempts, courses] =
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
      prisma.course.findMany({
        orderBy: { title: "asc" },
        include: {
          _count: { select: { lectures: true, exams: true, enrollments: true } },
        },
      }),
    ]);

  const stats = [
    { label: "Students", value: totalStudents },
    { label: "Courses", value: totalCourses },
    { label: "Exams", value: totalExams },
    { label: "Enrollments", value: totalEnrollments },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-zinc-900">Admin Dashboard</h1>
          <p className="text-sm text-zinc-500 mt-1">Manage courses, exams, and student data</p>
        </div>
        <div className="flex gap-3">
          <Link href="/admin/courses/new"
            className="px-5 py-2.5 bg-zinc-900 text-white rounded-lg text-sm font-semibold hover:bg-zinc-800 transition flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            New Course
          </Link>
          <Link href="/admin/exams/new"
            className="px-5 py-2.5 bg-[#40BF93] text-white rounded-lg text-sm font-semibold hover:bg-[#2d9a73] transition flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            New Exam
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <div key={stat.label} className="bg-white rounded-2xl border border-zinc-200 p-5 hover:shadow-md transition">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: cardColors[i] }}>
              <svg className="w-5 h-5" style={{ color: iconColors[i] }} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d={icons[i]} />
              </svg>
            </div>
            <div className="text-3xl font-extrabold text-zinc-900">{stat.value}</div>
            <div className="text-xs text-zinc-500 mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Course Management */}
      <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden mb-8">
        <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between">
          <h2 className="text-base font-bold text-zinc-900">Manage Courses</h2>
          <Link href="/admin/courses/new" className="text-xs text-[#40BF93] font-medium hover:underline">+ Add New</Link>
        </div>
        <div className="divide-y divide-zinc-50">
          {courses.map((course) => (
            <Link key={course.id} href={`/admin/courses/${course.id}`}
              className="flex items-center justify-between px-6 py-4 hover:bg-zinc-50 transition group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#EDE7F6] rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-[#7C3AED]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-zinc-900 group-hover:text-[#40BF93] transition">{course.title}</h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {course._count.lectures} lectures &middot; {course._count.exams} exams &middot; {course._count.enrollments} students
                    {course.isFree ? " · Free" : ` · $${(course.price / 100).toFixed(0)}`}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-400 group-hover:text-[#40BF93]">
                Edit
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div className="bg-white rounded-2xl border border-zinc-200 p-5 mb-8">
        <h2 className="text-base font-bold text-zinc-900 mb-3">Quick Links</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/assignments" className="px-4 py-2 bg-blue-50 text-blue-700 rounded-xl text-sm font-medium hover:bg-blue-100 transition">
            Manage Assignments
          </Link>
          <Link href="/admin/submissions" className="px-4 py-2 bg-amber-50 text-amber-700 rounded-xl text-sm font-medium hover:bg-amber-100 transition">
            Review Submissions
          </Link>
          <Link href="/admin/tarbiyah" className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-xl text-sm font-medium hover:bg-emerald-100 transition">
            Manage Tarbiyah Sessions
          </Link>
          <Link href="/admin/courses/new" className="px-4 py-2 bg-purple-50 text-purple-700 rounded-xl text-sm font-medium hover:bg-purple-100 transition">
            Add New Course
          </Link>
        </div>
      </div>

      {/* Recent Attempts */}
      <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-zinc-100">
          <h2 className="text-base font-bold text-zinc-900">Recent Exam Attempts</h2>
        </div>
        {recentAttempts.length === 0 ? (
          <p className="p-8 text-center text-sm text-zinc-400">No attempts yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-100 bg-zinc-50">
                  <th className="text-left py-3 px-6 font-semibold text-zinc-400 text-xs uppercase tracking-wider">Student</th>
                  <th className="text-left py-3 px-6 font-semibold text-zinc-400 text-xs uppercase tracking-wider">Exam</th>
                  <th className="text-left py-3 px-6 font-semibold text-zinc-400 text-xs uppercase tracking-wider">Score</th>
                  <th className="text-left py-3 px-6 font-semibold text-zinc-400 text-xs uppercase tracking-wider">Status</th>
                  <th className="text-left py-3 px-6 font-semibold text-zinc-400 text-xs uppercase tracking-wider">Tab Switches</th>
                  <th className="text-left py-3 px-6 font-semibold text-zinc-400 text-xs uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentAttempts.map((a) => (
                  <tr key={a.id} className="border-b border-zinc-50 hover:bg-zinc-50/50 transition">
                    <td className="py-3 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-zinc-900 rounded-full flex items-center justify-center text-xs font-medium text-[#40BF93]">
                          {a.user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-medium text-zinc-900">{a.user.name}</div>
                          <div className="text-xs text-zinc-400">{a.user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-6 text-zinc-700">{a.exam.title}</td>
                    <td className="py-3 px-6 font-bold text-zinc-900">{a.score !== null ? `${a.score}%` : "—"}</td>
                    <td className="py-3 px-6">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        a.status === "FLAGGED" ? "bg-red-50 text-red-500"
                          : a.status === "SUBMITTED" ? "bg-[#E0F2F1] text-[#10B981]"
                          : "bg-[#E3F2FD] text-[#3B82F6]"
                      }`}>{a.status}</span>
                    </td>
                    <td className="py-3 px-6">
                      <span className={a.tabSwitchCount > 0 ? "text-red-500 font-semibold" : "text-zinc-400"}>
                        {a.tabSwitchCount}
                      </span>
                    </td>
                    <td className="py-3 px-6 text-zinc-400">{new Date(a.startedAt).toLocaleDateString()}</td>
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
