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
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-zinc-900">
          {now.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </h3>
        <Link href="/calendar" className="text-xs text-[#40BF93] font-medium hover:underline">View all</Link>
      </div>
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
  courseResults: {
    courseId: string; courseTitle: string;
    exams: { title: string; score: number; passed: boolean; flagged: boolean }[];
  }[];
}

const cardColors = ["#FFF8E1", "#EDE7F6", "#FCE4EC", "#E0F2F1", "#E3F2FD", "#FFF3E0"];
const iconColors = ["#F59E0B", "#7C3AED", "#EC4899", "#10B981", "#3B82F6", "#F97316"];

export default function DashboardClient({
  userName, enrollmentCount, upcomingExamCount, completedCount, avgScore, enrollments, upcomingExams, courseResults,
}: DashboardClientProps) {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Greeting */}
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <p className="text-sm text-zinc-500">Welcome back</p>
        <h1 className="text-2xl font-extrabold text-zinc-900 mt-1">Assalamu Alaikum, {userName}!</h1>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Enrolled Courses", value: enrollmentCount, bg: "#FFF8E1", color: "#F59E0B", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" },
          { label: "Upcoming Exams", value: upcomingExamCount, bg: "#EDE7F6", color: "#7C3AED", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" },
          { label: "Completed", value: completedCount, bg: "#E0F2F1", color: "#10B981", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
          { label: "Avg Score", value: avgScore > 0 ? `${avgScore}%` : "—", bg: "#FCE4EC", color: "#EC4899", icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" },
        ].map((stat, i) => (
          <motion.div key={stat.label} custom={i} initial="hidden" animate="visible" variants={fadeUp}
            className="bg-white rounded-2xl border border-zinc-200 p-5 hover:shadow-md transition-all">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: stat.bg }}>
              <svg className="w-5 h-5" style={{ color: stat.color }} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d={stat.icon} />
              </svg>
            </div>
            <div className="text-2xl font-extrabold text-zinc-900">{stat.value}</div>
            <div className="text-xs text-zinc-500 mt-0.5">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Courses */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-zinc-900">My Courses</h2>
            <Link href="/courses" className="text-xs text-[#40BF93] font-medium hover:underline">View all</Link>
          </div>
          {enrollments.length === 0 ? (
            <div className="bg-white rounded-2xl border border-zinc-200 p-10 text-center">
              <p className="text-zinc-400 text-sm mb-4">No courses enrolled yet</p>
              <Link href="/courses" className="inline-block px-5 py-2 bg-zinc-900 text-white rounded-lg text-sm font-semibold hover:bg-zinc-800 transition">Browse Courses</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {enrollments.map((enrollment, i) => (
                <motion.div key={enrollment.id} custom={i} initial="hidden" animate="visible" variants={fadeUp}>
                  <Link href={`/courses/${enrollment.courseId}`}
                    className="flex items-center gap-4 bg-white rounded-2xl border border-zinc-200 p-4 hover:border-[#40BF93]/40 hover:shadow-md transition-all group">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: cardColors[enrollment.colorIndex % cardColors.length] }}>
                      <svg className="w-6 h-6" style={{ color: iconColors[enrollment.colorIndex % iconColors.length] }} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-zinc-900 group-hover:text-[#40BF93] transition text-sm">{enrollment.courseTitle}</h3>
                      <p className="text-xs text-zinc-400 mt-0.5">{enrollment.lectureCount} lectures &middot; Semester {enrollment.semester}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 ${
                      enrollment.status === "COMPLETED" ? "bg-[#E0F2F1] text-[#10B981]" : "bg-[#EDE7F6] text-[#7C3AED]"
                    }`}>{enrollment.status === "COMPLETED" ? "Completed" : "Active"}</span>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <div className="space-y-5">
          <motion.div initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.4 }}>
            <MiniCalendar />
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, duration: 0.4 }}>
            <div className="bg-white rounded-2xl border border-zinc-200 p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-zinc-900">Upcoming Exams</h3>
                <Link href="/calendar" className="text-xs text-[#40BF93] font-medium hover:underline">View all</Link>
              </div>
              {upcomingExams.length === 0 ? (
                <p className="text-xs text-zinc-400 py-4 text-center">No upcoming exams</p>
              ) : (
                <div className="space-y-2.5">
                  {upcomingExams.map((exam, i) => (
                    <Link key={exam.id} href={`/exams/${exam.id}`}
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-zinc-50 transition group">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                        style={{ backgroundColor: cardColors[i % cardColors.length] }}>
                        <svg className="w-5 h-5" style={{ color: iconColors[i % iconColors.length] }} fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-semibold text-zinc-900 group-hover:text-[#40BF93] transition truncate">{exam.title}</h4>
                        <p className="text-[10px] text-zinc-400">
                          {new Date(exam.scheduledAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })} &middot; {exam.duration}m
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Course Results */}
      {courseResults.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
          <h2 className="text-base font-bold text-zinc-900 mb-4">My Results</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {courseResults.map((data, i) => {
              const allPassed = data.exams.every((e) => e.passed && !e.flagged);
              const anyFlagged = data.exams.some((e) => e.flagged);
              const avg = Math.round(data.exams.reduce((s, e) => s + e.score, 0) / data.exams.length);
              const statusColor = anyFlagged ? "#EF4444" : allPassed ? "#10B981" : "#F59E0B";
              const statusLabel = anyFlagged ? "Flagged" : allPassed ? "Passed" : "In Progress";
              return (
                <motion.div key={data.courseId} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                  className="bg-white rounded-2xl border border-zinc-200 overflow-hidden hover:shadow-md transition-all">
                  <div className="px-5 py-3 flex items-center justify-between" style={{ backgroundColor: cardColors[i % cardColors.length] }}>
                    <span className="text-sm font-semibold text-zinc-900">{data.courseTitle}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: statusColor }}>{statusLabel}</span>
                  </div>
                  <div className="p-5">
                    <div className="text-3xl font-extrabold text-zinc-900 mb-3">{avg}%</div>
                    <div className="space-y-2">
                      {data.exams.map((ex, j) => (
                        <div key={j} className="flex items-center justify-between text-sm">
                          <span className="text-zinc-500">{ex.title}</span>
                          <span className="font-semibold" style={{ color: ex.flagged ? "#EF4444" : ex.passed ? "#10B981" : "#EF4444" }}>
                            {ex.flagged ? "Flagged" : `${ex.score}%`}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}
