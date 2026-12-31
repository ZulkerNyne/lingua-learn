"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.45, ease: [0, 0, 0.2, 1] as const },
  }),
};

function MiniCalendar() {
  const now = new Date();
  const dayNames = ["S", "M", "T", "W", "T", "F", "S"];
  const month = now.getMonth();
  const year = now.getFullYear();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = now.getDate();
  const days: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  return (
    <div className="bg-white rounded-2xl border border-zinc-200 p-5">
      <h3 className="text-sm font-semibold text-zinc-900 mb-3">
        {now.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
      </h3>
      <div className="grid grid-cols-7 gap-0.5 text-center">
        {dayNames.map((d, i) => (
          <div key={i} className="text-[10px] font-semibold text-zinc-400 py-1">{d}</div>
        ))}
        {days.map((day, i) => (
          <div key={i} className={`text-[11px] py-1.5 rounded-lg ${
            day === today ? "bg-[#40BF93] text-white font-bold" : day ? "text-zinc-600 hover:bg-zinc-50" : ""
          }`}>{day || ""}</div>
        ))}
      </div>
    </div>
  );
}

interface DashboardClientProps {
  userName: string;
  enrollmentCount: number;
  upcomingExamCount: number;
  completedCount: number;
  totalLectures: number;
  avgScore: number;
  enrollments: {
    id: string; courseId: string; status: string; courseTitle: string;
    lectureCount: number; semester: number; colorIndex: number;
  }[];
  upcomingExams: {
    id: string; title: string; courseTitle: string; scheduledAt: string; duration: number;
  }[];
}

const statColors = [
  { bg: "#EDE7F6", color: "#7C3AED", dot: "bg-[#7C3AED]" },
  { bg: "#E0F2F1", color: "#10B981", dot: "bg-[#10B981]" },
  { bg: "#FFF8E1", color: "#F59E0B", dot: "bg-[#F59E0B]" },
];

const courseColors = [
  { bg: "bg-gradient-to-br from-purple-100 to-purple-50", accent: "text-purple-600" },
  { bg: "bg-gradient-to-br from-emerald-100 to-emerald-50", accent: "text-emerald-600" },
  { bg: "bg-gradient-to-br from-amber-100 to-amber-50", accent: "text-amber-600" },
  { bg: "bg-gradient-to-br from-blue-100 to-blue-50", accent: "text-blue-600" },
  { bg: "bg-gradient-to-br from-pink-100 to-pink-50", accent: "text-pink-600" },
  { bg: "bg-gradient-to-br from-teal-100 to-teal-50", accent: "text-teal-600" },
];

export default function DashboardClient({
  userName, enrollmentCount, completedCount, enrollments, upcomingExams,
}: DashboardClientProps) {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Greeting */}
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <p className="text-sm text-zinc-500">Welcome back</p>
        <h1 className="text-2xl font-extrabold text-zinc-900 mt-1">Assalamu Alaikum, {userName}!</h1>
      </motion.div>

      {/* Overview Stats — Eduvi style */}
      <motion.div custom={0} initial="hidden" animate="visible" variants={fadeUp}
        className="bg-white rounded-2xl border border-zinc-200 p-6">
        <h2 className="text-base font-bold text-zinc-900 mb-4">Overview</h2>
        <div className="grid grid-cols-3 gap-6">
          {[
            { label: "Courses Enrolled", value: enrollmentCount, ...statColors[0] },
            { label: "Courses Completed", value: completedCount, ...statColors[1] },
            { label: "Certificates Earned", value: completedCount, ...statColors[2] },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-3">
              <div className={`${stat.dot} w-2 h-2 rounded-full shrink-0`} />
              <div>
                <div className="text-2xl font-extrabold text-zinc-900">{stat.value}</div>
                <div className="text-xs text-zinc-500">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Course You're Taking — table style */}
        <motion.div custom={1} initial="hidden" animate="visible" variants={fadeUp} className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-zinc-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-zinc-900">Courses You&apos;re Taking</h2>
              <Link href="/my-courses" className="text-xs text-[#40BF93] font-medium hover:underline">View all</Link>
            </div>
            {enrollments.length === 0 ? (
              <div className="py-10 text-center">
                <p className="text-zinc-400 text-sm mb-4">No courses enrolled yet</p>
                <Link href="/courses" className="inline-block px-5 py-2 bg-zinc-900 text-white rounded-lg text-sm font-semibold hover:bg-zinc-800 transition">Browse Academy</Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-[11px] uppercase tracking-wider text-zinc-400 border-b border-zinc-100">
                      <th className="pb-3 font-semibold">Course Title</th>
                      <th className="pb-3 font-semibold">Lectures</th>
                      <th className="pb-3 font-semibold">Semester</th>
                      <th className="pb-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enrollments.map((enrollment, i) => (
                      <tr key={enrollment.id} className="border-b border-zinc-50 last:border-0 group">
                        <td className="py-3">
                          <Link href={`/courses/${enrollment.courseId}`}
                            className="flex items-center gap-3 group-hover:text-[#40BF93] transition">
                            <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${courseColors[i % courseColors.length].bg}`}>
                              <svg className={`w-4 h-4 ${courseColors[i % courseColors.length].accent}`} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                              </svg>
                            </div>
                            <span className="text-sm font-medium text-zinc-900 group-hover:text-[#40BF93] transition">{enrollment.courseTitle}</span>
                          </Link>
                        </td>
                        <td className="py-3 text-sm text-zinc-500">{enrollment.lectureCount}</td>
                        <td className="py-3 text-sm text-zinc-500">{enrollment.semester}</td>
                        <td className="py-3">
                          <span className={`px-2 py-0.5 text-[11px] font-semibold border-l-2 ${
                            enrollment.status === "COMPLETED" ? "border-emerald-500 text-emerald-700 bg-emerald-50" : "border-violet-500 text-violet-700 bg-violet-50"
                          }`}>{enrollment.status === "COMPLETED" ? "Completed" : "In Progress"}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </motion.div>

        {/* Right Sidebar */}
        <div className="space-y-5">
          {/* Upcoming Exams */}
          <motion.div initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.4 }}>
            <div className="bg-white rounded-2xl border border-zinc-200 p-5">
              <h3 className="text-sm font-semibold text-zinc-900 mb-3">Upcoming Exams</h3>
              {upcomingExams.length === 0 ? (
                <div className="py-6 text-center">
                  <div className="w-12 h-12 bg-[#E0F2F1] rounded-xl flex items-center justify-center mx-auto mb-2">
                    <svg className="w-6 h-6 text-[#40BF93]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-xs font-medium text-zinc-700">No exams this week</p>
                  <p className="text-[10px] text-zinc-400 mt-0.5">Enjoy your study time!</p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {upcomingExams.map((exam, i) => (
                    <Link key={exam.id} href={`/exams/${exam.id}`}
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-zinc-50 transition group">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${courseColors[i % courseColors.length].bg}`}>
                        <svg className={`w-5 h-5 ${courseColors[i % courseColors.length].accent}`} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-semibold text-zinc-900 group-hover:text-[#40BF93] transition truncate">{exam.title}</h4>
                        <p className="text-[10px] text-zinc-400">{exam.courseTitle} &middot; {exam.duration}m</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>

          {/* Calendar */}
          <motion.div initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, duration: 0.4 }}>
            <MiniCalendar />
          </motion.div>

          {/* Quick links */}
          <motion.div initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7, duration: 0.4 }}>
            <div className="bg-white rounded-2xl border border-zinc-200 p-5">
              <h3 className="text-sm font-semibold text-zinc-900 mb-3">Quick Links</h3>
              <div className="space-y-2">
                <Link href="/results" className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-zinc-50 transition text-xs text-zinc-600 hover:text-[#40BF93]">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  View My Results
                </Link>
                <Link href="/my-courses" className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-zinc-50 transition text-xs text-zinc-600 hover:text-[#40BF93]">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342" />
                  </svg>
                  My Courses
                </Link>
                <Link href="/contributions" className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-zinc-50 transition text-xs text-zinc-600 hover:text-[#40BF93]">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  Contribute
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
