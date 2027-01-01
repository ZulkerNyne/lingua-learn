"use client";

import Link from "next/link";
import { BookOpen, GraduationCap, Clock, Award, ArrowRight, Search, Bell, CheckCircle, XCircle } from "lucide-react";

interface DashboardClientProps {
  userName: string;
  enrollmentCount: number;
  completedCount: number;
  overallProgress: number;
  upcomingExam: {
    title: string;
    courseTitle: string;
    scheduledAt: string;
    duration: number;
  } | null;
  continueLesson: {
    courseTitle: string;
    courseId: string;
    lessonTitle: string;
    lessonNumber: number;
    totalLessons: number;
  } | null;
  enrollments: {
    id: string;
    courseId: string;
    status: string;
    courseTitle: string;
    completedLectures: number;
    totalLectures: number;
    progress: number;
    nextLessonTitle: string | null;
    enrolledAt: string;
  }[];
  recentActivity: {
    id: string;
    examTitle: string;
    courseTitle: string;
    score: number;
    passed: boolean;
    submittedAt: string;
  }[];
}

function formatRelative(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function formatExamDate(dateStr: string) {
  const d = new Date(dateStr);
  const now = new Date();
  const diffDays = Math.ceil((d.getTime() - now.getTime()) / 86400000);
  if (diffDays <= 0) return "Today";
  if (diffDays === 1) return "Tomorrow";
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

export default function DashboardClient({
  userName,
  enrollmentCount,
  completedCount,
  overallProgress,
  upcomingExam,
  continueLesson,
  enrollments,
  recentActivity,
}: DashboardClientProps) {
  const examSummary = upcomingExam
    ? `1 proctored exam due ${formatExamDate(upcomingExam.scheduledAt)}`
    : "No upcoming exams";

  return (
    <div className="max-w-[1100px]">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-lg font-semibold text-[#09090B] tracking-tight">
            Welcome back, {userName}
          </h1>
          <p className="text-xs text-[#71717A] mt-0.5">{examSummary}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white border border-[#E4E4E7] px-3 py-1.5 text-xs text-[#71717A] w-56">
            <Search className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Search...</span>
            <kbd className="ml-auto text-[10px] bg-[#F4F4F5] px-1.5 py-0.5 border border-[#E4E4E7] font-mono">Ctrl K</kbd>
          </div>
          <button className="relative p-2 bg-white border border-[#E4E4E7] hover:bg-[#F4F4F5] transition">
            <Bell className="w-4 h-4 text-[#71717A]" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* KPI Stats Row */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white border border-[#E4E4E7] p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#71717A]">Enrolled</span>
            <BookOpen className="w-4 h-4 text-[#A1A1AA]" strokeWidth={1.75} />
          </div>
          <div className="text-2xl font-semibold text-[#09090B] tabular-nums">{enrollmentCount}</div>
          <p className="text-[11px] text-[#71717A] mt-1">{enrollmentCount - completedCount} active</p>
        </div>

        <div className="bg-white border border-[#E4E4E7] p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#71717A]">Completion</span>
            <Clock className="w-4 h-4 text-[#A1A1AA]" strokeWidth={1.75} />
          </div>
          <div className="text-2xl font-semibold text-[#09090B] tabular-nums">{overallProgress}%</div>
          <div className="mt-2 h-1 bg-[#F4F4F5] w-full">
            <div className="h-1 bg-[#0D9488] transition-all" style={{ width: `${overallProgress}%` }} />
          </div>
        </div>

        <div className="bg-white border border-[#E4E4E7] p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#71717A]">Next Exam</span>
            <GraduationCap className="w-4 h-4 text-[#A1A1AA]" strokeWidth={1.75} />
          </div>
          {upcomingExam ? (
            <>
              <div className="text-sm font-semibold text-[#09090B] truncate">{upcomingExam.title}</div>
              <p className="text-[11px] text-[#71717A] mt-1">
                {formatExamDate(upcomingExam.scheduledAt)} &middot; {upcomingExam.duration}min
              </p>
            </>
          ) : (
            <>
              <div className="text-sm font-semibold text-[#09090B]">None scheduled</div>
              <p className="text-[11px] text-[#71717A] mt-1">Enjoy your study time</p>
            </>
          )}
        </div>

        <div className="bg-white border border-[#E4E4E7] p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#71717A]">Certificates</span>
            <Award className="w-4 h-4 text-[#A1A1AA]" strokeWidth={1.75} />
          </div>
          <div className="text-2xl font-semibold text-[#09090B] tabular-nums">{completedCount}</div>
          <p className="text-[11px] text-[#71717A] mt-1">verified &amp; issued</p>
        </div>
      </div>

      {/* Continue Learning Banner */}
      {continueLesson && (
        <div className="bg-[#09090B] text-white p-5 mb-6 flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-wider text-[#A1A1AA] mb-1">Continue Learning</p>
            <h3 className="text-base font-semibold truncate">{continueLesson.courseTitle}</h3>
            <p className="text-sm text-[#A1A1AA] mt-0.5">
              Lesson {continueLesson.lessonNumber} of {continueLesson.totalLessons} &middot; {continueLesson.lessonTitle}
            </p>
          </div>
          <Link
            href={`/courses/${continueLesson.courseId}`}
            className="shrink-0 flex items-center gap-2 bg-[#0D9488] hover:bg-[#0F766E] text-white px-5 py-2.5 text-sm font-semibold transition ml-6"
          >
            Resume Lesson
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </Link>
        </div>
      )}

      {/* Main Grid: Courses + Activity */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Enrolled Courses */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-[#09090B]">Enrolled Courses</h2>
            <Link href="/my-courses" className="text-xs text-[#0D9488] font-medium hover:underline">
              View all
            </Link>
          </div>
          {enrollments.length === 0 ? (
            <div className="bg-white border border-[#E4E4E7] p-10 text-center">
              <p className="text-sm text-[#71717A] mb-3">No courses enrolled yet</p>
              <Link href="/courses" className="inline-block px-4 py-2 bg-[#09090B] text-white text-xs font-semibold hover:bg-[#27272A] transition">
                Browse Academy
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {enrollments.map((e) => (
                <Link
                  key={e.id}
                  href={`/courses/${e.courseId}`}
                  className="bg-white border border-[#E4E4E7] p-4 hover:border-[#0D9488]/40 transition group block"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-sm font-semibold text-[#09090B] group-hover:text-[#0D9488] transition truncate pr-2">
                      {e.courseTitle}
                    </h3>
                    <span className={`text-[10px] font-medium uppercase tracking-wider px-1.5 py-0.5 shrink-0 ${
                      e.status === "COMPLETED"
                        ? "bg-[#F0FDF4] text-[#15803D]"
                        : "bg-[#F4F4F5] text-[#71717A]"
                    }`}>
                      {e.status === "COMPLETED" ? "Completed" : "In Progress"}
                    </span>
                  </div>

                  {e.nextLessonTitle && e.status !== "COMPLETED" && (
                    <p className="text-xs text-[#71717A] mb-3 truncate">
                      Next: {e.nextLessonTitle}
                    </p>
                  )}

                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="flex-1 h-1 bg-[#F4F4F5]">
                      <div
                        className="h-1 bg-[#0D9488] transition-all"
                        style={{ width: `${e.progress}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-medium text-[#71717A] tabular-nums w-8 text-right">{e.progress}%</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-[#A1A1AA] tabular-nums">
                      {e.completedLectures}/{e.totalLectures} Lessons
                    </span>
                    <span className="text-[11px] text-[#A1A1AA]">
                      {formatRelative(e.enrolledAt)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="text-sm font-semibold text-[#09090B] mb-3">Recent Activity</h2>
          {recentActivity.length === 0 ? (
            <div className="bg-white border border-[#E4E4E7] p-6 text-center">
              <p className="text-xs text-[#71717A]">No exam results yet</p>
            </div>
          ) : (
            <div className="bg-white border border-[#E4E4E7] divide-y divide-[#F4F4F5]">
              {recentActivity.map((a) => (
                <div key={a.id} className="p-3 hover:bg-[#FAFAFA] transition">
                  <div className="flex items-start gap-2.5">
                    {a.passed ? (
                      <CheckCircle className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" strokeWidth={1.75} />
                    ) : (
                      <XCircle className="w-4 h-4 text-[#EF4444] shrink-0 mt-0.5" strokeWidth={1.75} />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-[#09090B] truncate">{a.examTitle}</p>
                      <p className="text-[11px] text-[#A1A1AA] truncate">{a.courseTitle}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className={`text-xs font-semibold tabular-nums ${a.passed ? "text-[#0D9488]" : "text-[#EF4444]"}`}>
                        {a.score}%
                      </span>
                      <p className="text-[10px] text-[#A1A1AA]">{formatRelative(a.submittedAt)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quick Links */}
          <div className="mt-4 bg-white border border-[#E4E4E7] divide-y divide-[#F4F4F5]">
            <Link href="/results" className="flex items-center justify-between p-3 text-xs text-[#71717A] hover:text-[#0D9488] hover:bg-[#FAFAFA] transition">
              <span>View All Results</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
            </Link>
            <Link href="/courses" className="flex items-center justify-between p-3 text-xs text-[#71717A] hover:text-[#0D9488] hover:bg-[#FAFAFA] transition">
              <span>Browse Academy</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
            </Link>
            <Link href="/contributions" className="flex items-center justify-between p-3 text-xs text-[#71717A] hover:text-[#0D9488] hover:bg-[#FAFAFA] transition">
              <span>Make a Contribution</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
