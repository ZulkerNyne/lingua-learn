"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface ExamResult {
  examId: string;
  examTitle: string;
  passingScore: number;
  bestScore: number | null;
  passed: boolean;
  bestAttemptId: string | null;
}

interface CourseResult {
  courseId: string;
  courseTitle: string;
  totalScore: number | null;
  attendedCount: number;
  totalLectures: number;
  courseCompleted: boolean;
  passingAttemptId: string | null;
  examResults: ExamResult[];
}

function CircleProgress({ score, size = 120, strokeWidth = 10 }: { score: number; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 90 ? "#10B981" : score >= 60 ? "#F59E0B" : "#EF4444";

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} stroke="#F4F4F5" strokeWidth={strokeWidth} fill="none" />
        <motion.circle
          cx={size / 2} cy={size / 2} r={radius}
          stroke={color} strokeWidth={strokeWidth} fill="none"
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: [0, 0, 0.2, 1] as const }}
          strokeDasharray={circumference}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl font-extrabold" style={{ color }}>{score}%</span>
      </div>
    </div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.45, ease: [0, 0, 0.2, 1] as const },
  }),
};

export default function ResultsClient({ courses }: { courses: CourseResult[] }) {
  return (
    <div className="max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="text-2xl font-extrabold text-zinc-900 mb-1">My Results</h1>
        <p className="text-sm text-zinc-500 mb-6">View your scores, exam results, and certificates for enrolled courses</p>
      </motion.div>

      {courses.length === 0 ? (
        <div className="bg-white rounded-2xl border border-zinc-200 p-10 text-center">
          <p className="text-zinc-400 text-sm mb-4">No enrolled courses yet</p>
          <Link href="/courses" className="inline-block px-5 py-2 bg-zinc-900 text-white rounded-lg text-sm font-semibold hover:bg-zinc-800 transition">
            Browse Courses
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {courses.map((course, i) => (
            <motion.div key={course.courseId} custom={i} initial="hidden" animate="visible" variants={fadeUp}
              className="bg-white border border-zinc-200 border-l-4 border-l-violet-500 overflow-hidden hover:shadow-sm transition-all">
              <div className="p-6 flex flex-col md:flex-row gap-6">
                {/* Circle graph */}
                <div className="flex flex-col items-center justify-center md:w-40 shrink-0">
                  <CircleProgress score={course.totalScore ?? 0} />
                  <p className="text-xs text-zinc-500 mt-2 font-medium">
                    {course.totalScore !== null
                      ? course.totalScore >= 90 ? "Distinction" : course.totalScore >= 75 ? "Merit" : course.totalScore >= 60 ? "Pass" : "Below Passing"
                      : "No exams taken"}
                  </p>
                </div>

                {/* Course info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <Link href={`/courses/${course.courseId}`} className="text-lg font-bold text-zinc-900 hover:text-[#40BF93] transition">
                        {course.courseTitle}
                      </Link>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-zinc-400">
                          Attendance: {course.attendedCount}/{course.totalLectures}
                        </span>
                        <span className="text-xs text-zinc-300">|</span>
                        <span className="text-xs text-zinc-400">
                          Exams: {course.examResults.filter(e => e.bestScore !== null).length}/{course.examResults.length}
                        </span>
                      </div>
                    </div>
                    {course.courseCompleted && (
                      <span className="px-2 py-0.5 text-xs font-bold bg-emerald-50 text-emerald-700 border-l-2 border-emerald-500">
                        Completed
                      </span>
                    )}
                  </div>

                  {/* Exam results table */}
                  {course.examResults.length > 0 && (
                    <div className="space-y-2">
                      {course.examResults.map((exam) => (
                        <div key={exam.examId} className="flex items-center justify-between py-2 px-3 rounded-lg bg-zinc-50">
                          <span className="text-sm text-zinc-700">{exam.examTitle}</span>
                          <div className="flex items-center gap-3">
                            {exam.bestScore !== null ? (
                              <>
                                <span className={`text-sm font-bold ${exam.passed ? "text-[#10B981]" : "text-red-500"}`}>
                                  {exam.bestScore}%
                                </span>
                                <span className={`text-[10px] font-semibold px-2 py-0.5 border-l-2 ${
                                  exam.passed ? "bg-emerald-50 text-emerald-700 border-emerald-500" : "bg-red-50 text-red-600 border-red-500"
                                }`}>
                                  {exam.passed ? "Passed" : "Failed"}
                                </span>
                              </>
                            ) : (
                              <span className="text-xs text-zinc-300">Not taken</span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Certificate */}
                  {course.courseCompleted && course.passingAttemptId && (
                    <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-[#C8961E] font-medium">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                        </svg>
                        Certificate of Completion
                      </div>
                      <a
                        href={`/api/certificates/${course.passingAttemptId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-[#C8961E] hover:bg-[#A67B15] text-white px-4 py-1.5 rounded-lg text-xs font-semibold transition"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3" />
                        </svg>
                        Download
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
