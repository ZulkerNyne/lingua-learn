"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ReactNode } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.08, duration: 0.4, ease: "easeOut" as const },
  }),
};

function ProgressRing({ value, size = 80, strokeWidth = 6, color = "#7c3aed" }: { value: number; size?: number; strokeWidth?: number; color?: string }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  return (
    <svg width={size} height={size} className="transform -rotate-90">
      <circle cx={size / 2} cy={size / 2} r={radius} stroke="currentColor" strokeWidth={strokeWidth} fill="none" className="text-purple-100" />
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke={color}
        strokeWidth={strokeWidth}
        fill="none"
        strokeLinecap="round"
        initial={{ strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
        strokeDasharray={circumference}
      />
    </svg>
  );
}

function MiniCalendarWidget() {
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
    <div className="bg-white rounded-2xl border border-purple-100 p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-secondary">
          {now.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </h3>
        <Link href="/calendar" className="text-xs text-primary hover:underline">View all</Link>
      </div>
      <div className="grid grid-cols-7 gap-0.5 text-center">
        {dayNames.map((d, i) => (
          <div key={i} className="text-[10px] font-semibold text-muted py-1">{d}</div>
        ))}
        {days.map((day, i) => (
          <div
            key={i}
            className={`text-[10px] py-1 rounded-md ${
              day === today
                ? "bg-primary text-white font-bold"
                : day
                ? "text-secondary hover:bg-purple-50"
                : ""
            }`}
          >
            {day || ""}
          </div>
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
    id: string;
    courseId: string;
    status: string;
    courseTitle: string;
    lectureCount: number;
    semester: number;
    colorIndex: number;
  }[];
  upcomingExams: {
    id: string;
    title: string;
    courseTitle: string;
    scheduledAt: string;
    duration: number;
  }[];
  courseResults: {
    courseId: string;
    courseTitle: string;
    exams: { title: string; score: number; passed: boolean; flagged: boolean }[];
  }[];
}

const courseGradients = [
  "from-purple-500 to-indigo-600",
  "from-pink-500 to-rose-500",
  "from-sky-500 to-cyan-500",
  "from-amber-500 to-orange-500",
  "from-emerald-500 to-teal-500",
  "from-violet-500 to-purple-600",
];

export default function DashboardClient({
  userName,
  enrollmentCount,
  upcomingExamCount,
  completedCount,
  totalLectures,
  avgScore,
  enrollments,
  upcomingExams,
  courseResults,
}: DashboardClientProps) {
  const progressPercent = enrollmentCount > 0 ? Math.round((completedCount / enrollmentCount) * 100) : 0;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-br from-secondary via-[#2d1b69] to-primary rounded-3xl p-6 lg:p-8 relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <div className="absolute top-[-50%] right-[-20%] w-96 h-96 bg-primary/30 rounded-full blur-3xl" />
          <div className="absolute bottom-[-30%] left-[-10%] w-72 h-72 bg-pink-500/20 rounded-full blur-3xl" />
          <div className="absolute top-10 right-10 w-20 h-20 border border-white/10 rounded-full" />
          <div className="absolute bottom-10 right-40 w-10 h-10 border border-white/10 rounded-full" />
        </div>
        <div className="relative flex items-center justify-between">
          <div className="flex-1">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-primary-light text-sm font-medium mb-2"
            >
              Welcome back
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-2xl lg:text-3xl font-bold text-white mb-2"
            >
              Assalamu Alaikum, {userName}!
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-white/50 max-w-md text-sm"
            >
              Continue your Islamic learning journey. You have {upcomingExamCount} upcoming exam{upcomingExamCount !== 1 ? "s" : ""} and {enrollmentCount} active course{enrollmentCount !== 1 ? "s" : ""}.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 mt-5 px-6 py-2.5 bg-white text-primary rounded-full text-sm font-semibold hover:bg-purple-50 transition shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform"
              >
                Continue Learning
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="hidden lg:flex items-center gap-6"
          >
            <div className="text-center">
              <ProgressRing value={progressPercent} size={100} strokeWidth={8} />
              <div className="absolute inset-0 flex items-center justify-center" style={{ position: "relative", marginTop: -100 }}>
                <div>
                  <div className="text-2xl font-bold text-white">{progressPercent}%</div>
                  <div className="text-[10px] text-white/50">Progress</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Enrolled", value: enrollmentCount, icon: "📚", gradient: "from-purple-500 to-indigo-500" },
          { label: "Upcoming Exams", value: upcomingExamCount, icon: "📝", gradient: "from-pink-500 to-rose-500" },
          { label: "Completed", value: completedCount, icon: "🎓", gradient: "from-emerald-500 to-teal-500" },
          { label: "Avg Score", value: avgScore > 0 ? `${avgScore}%` : "—", icon: "📊", gradient: "from-sky-500 to-cyan-500" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            custom={i}
            initial="hidden"
            animate="visible"
            variants={scaleIn}
            className="bg-white rounded-2xl border border-purple-100 p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-default"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 bg-gradient-to-br ${stat.gradient} rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                <span className="text-lg">{stat.icon}</span>
              </div>
            </div>
            <div className="text-2xl font-bold text-secondary">{stat.value}</div>
            <div className="text-xs text-muted mt-1">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Courses — 2 cols */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-secondary">My Courses</h2>
            <Link href="/courses" className="text-sm text-primary font-medium hover:underline">View all</Link>
          </div>

          {enrollments.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-2xl border border-purple-100 p-10 text-center"
            >
              <span className="text-5xl mb-4 block">📚</span>
              <p className="text-muted text-sm mb-4">No courses enrolled yet</p>
              <Link href="/courses" className="inline-block px-6 py-2.5 bg-primary text-white rounded-full text-sm font-semibold hover:bg-primary-dark transition shadow-md">
                Browse Courses
              </Link>
            </motion.div>
          ) : (
            <div className="space-y-3">
              {enrollments.map((enrollment, i) => (
                <motion.div
                  key={enrollment.id}
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={fadeUp}
                >
                  <Link
                    href={`/courses/${enrollment.courseId}`}
                    className="flex items-center gap-4 bg-white rounded-2xl border border-purple-100 p-4 hover:border-primary/40 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group"
                  >
                    <div className={`w-14 h-14 bg-gradient-to-br ${courseGradients[enrollment.colorIndex]} rounded-2xl flex items-center justify-center shrink-0 shadow-lg group-hover:scale-105 transition-transform`}>
                      <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-secondary group-hover:text-primary transition text-sm">
                        {enrollment.courseTitle}
                      </h3>
                      <p className="text-xs text-muted mt-0.5">
                        {enrollment.lectureCount} lectures &middot; Semester {enrollment.semester}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 ${
                        enrollment.status === "COMPLETED"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-purple-100 text-primary"
                      }`}
                    >
                      {enrollment.status === "COMPLETED" ? "Completed" : "Active"}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Mini Calendar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <MiniCalendarWidget />
          </motion.div>

          {/* Upcoming Exams */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <div className="bg-white rounded-2xl border border-purple-100 p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-secondary">Upcoming Exams</h3>
                <Link href="/calendar" className="text-xs text-primary hover:underline">View all</Link>
              </div>
              {upcomingExams.length === 0 ? (
                <div className="py-4 text-center">
                  <span className="text-2xl block mb-1">📅</span>
                  <p className="text-xs text-muted">No upcoming exams</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {upcomingExams.map((exam, i) => (
                    <Link
                      key={exam.id}
                      href={`/exams/${exam.id}`}
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-purple-50 transition group"
                    >
                      <div className={`w-10 h-10 bg-gradient-to-br ${courseGradients[i % courseGradients.length]} rounded-xl flex items-center justify-center shrink-0 shadow-sm`}>
                        <span className="text-sm text-white">📝</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-semibold text-secondary group-hover:text-primary transition truncate">
                          {exam.title}
                        </h4>
                        <p className="text-[10px] text-muted">
                          {new Date(exam.scheduledAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })} &middot; {exam.duration}m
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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-lg font-semibold text-secondary mb-4">My Results</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {courseResults.map((data, i) => {
              const allPassed = data.exams.every((e) => e.passed && !e.flagged);
              const anyFlagged = data.exams.some((e) => e.flagged);
              const avg = Math.round(
                data.exams.reduce((s, e) => s + e.score, 0) / data.exams.length
              );
              return (
                <motion.div
                  key={data.courseId}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={scaleIn}
                  className="bg-white rounded-2xl border border-purple-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div
                    className={`px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r ${
                      anyFlagged
                        ? "from-red-500 to-rose-500"
                        : allPassed
                        ? "from-emerald-500 to-teal-500"
                        : "from-amber-500 to-orange-500"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{data.courseTitle}</span>
                      <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">
                        {anyFlagged ? "Flagged" : allPassed ? "Passed" : "In Progress"}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="text-3xl font-bold text-secondary mb-3">{avg}%</div>
                    <div className="space-y-2">
                      {data.exams.map((ex, j) => (
                        <div key={j} className="flex items-center justify-between text-sm">
                          <span className="text-muted">{ex.title}</span>
                          <span className={`font-semibold ${ex.flagged ? "text-red-500" : ex.passed ? "text-emerald-600" : "text-red-500"}`}>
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
