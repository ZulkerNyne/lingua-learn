"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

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

function CircleProgress({ score, size = 100, strokeWidth = 8 }: { score: number; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;
  const circleRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const el = circleRef.current;
    if (!el) return;
    el.style.strokeDashoffset = `${circumference}`;
    requestAnimationFrame(() => {
      el.style.transition = "stroke-dashoffset 1s ease-out";
      el.style.strokeDashoffset = `${offset}`;
    });
  }, [circumference, offset]);

  const color = score >= 90 ? "#0D9488" : score >= 60 ? "#F59E0B" : "#EF4444";

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} stroke="#F4F4F5" strokeWidth={strokeWidth} fill="none" />
        <circle
          ref={circleRef}
          cx={size / 2} cy={size / 2} r={radius}
          stroke={color} strokeWidth={strokeWidth} fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xl font-semibold tabular-nums" style={{ color }}>{score}%</span>
      </div>
    </div>
  );
}

export default function ResultsClient({ courses }: { courses: CourseResult[] }) {
  return (
    <div className="max-w-[1100px]">
      <div className="mb-6">
        <h1 className="text-lg font-semibold text-[#09090B] tracking-tight">Results</h1>
        <p className="text-xs text-[#71717A] mt-0.5">Your scores, exam results, and certificates for enrolled courses</p>
      </div>

      {courses.length === 0 ? (
        <div className="bg-white border border-[#E4E4E7] p-12 text-center">
          <p className="text-sm text-[#71717A] mb-3">No enrolled courses yet</p>
          <Link href="/courses" className="inline-block px-4 py-2 bg-[#09090B] text-white text-xs font-semibold hover:bg-[#27272A] transition">
            Browse Academy
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {courses.map((course) => (
            <div key={course.courseId} className="bg-white border border-[#E4E4E7] overflow-hidden">
              <div className="p-5 flex flex-col md:flex-row gap-5">
                {/* Score circle */}
                <div className="flex flex-col items-center justify-center md:w-32 shrink-0">
                  <CircleProgress score={course.totalScore ?? 0} />
                  <p className="text-[10px] font-medium uppercase tracking-wider text-[#A1A1AA] mt-2">
                    {course.totalScore !== null
                      ? course.totalScore >= 90 ? "Distinction" : course.totalScore >= 75 ? "Merit" : course.totalScore >= 60 ? "Pass" : "Below Passing"
                      : "No Exams"}
                  </p>
                </div>

                {/* Course details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <Link href={`/courses/${course.courseId}`} className="text-sm font-semibold text-[#09090B] hover:text-[#0D9488] transition">
                        {course.courseTitle}
                      </Link>
                      <div className="flex items-center gap-3 mt-1 text-[11px] text-[#A1A1AA]">
                        <span>Attendance: {course.attendedCount}/{course.totalLectures}</span>
                        <span className="w-0.5 h-0.5 rounded-full bg-[#D4D4D8]" />
                        <span>Exams: {course.examResults.filter(e => e.bestScore !== null).length}/{course.examResults.length}</span>
                      </div>
                    </div>
                    {course.courseCompleted && (
                      <span className="text-[10px] font-medium uppercase tracking-wider px-1.5 py-0.5 bg-[#F0FDF4] text-[#15803D]">
                        Completed
                      </span>
                    )}
                  </div>

                  {/* Exam rows */}
                  {course.examResults.length > 0 && (
                    <div className="border border-[#F4F4F5] divide-y divide-[#F4F4F5]">
                      {course.examResults.map((exam) => (
                        <div key={exam.examId} className="flex items-center justify-between py-2.5 px-3">
                          <span className="text-xs text-[#71717A]">{exam.examTitle}</span>
                          <div className="flex items-center gap-2.5">
                            {exam.bestScore !== null ? (
                              <>
                                <span className={`text-xs font-semibold tabular-nums ${exam.passed ? "text-[#0D9488]" : "text-[#EF4444]"}`}>
                                  {exam.bestScore}%
                                </span>
                                <span className={`text-[10px] font-medium uppercase tracking-wider px-1.5 py-0.5 ${
                                  exam.passed ? "bg-[#F0FDF4] text-[#15803D]" : "bg-[#FEF2F2] text-[#EF4444]"
                                }`}>
                                  {exam.passed ? "Pass" : "Fail"}
                                </span>
                              </>
                            ) : (
                              <span className="text-[11px] text-[#D4D4D8]">Not taken</span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Certificate */}
                  {course.courseCompleted && course.passingAttemptId && (
                    <div className="mt-3 pt-3 border-t border-[#F4F4F5] flex items-center justify-between">
                      <span className="text-[11px] font-medium text-[#71717A]">Certificate of Completion</span>
                      <a href={`/api/certificates/${course.passingAttemptId}`} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-[#09090B] hover:bg-[#27272A] text-white px-3 py-1.5 text-[11px] font-semibold transition">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3" />
                        </svg>
                        Download
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
