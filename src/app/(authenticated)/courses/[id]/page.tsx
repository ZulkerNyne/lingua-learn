export const instant = false;
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import EnrollButton from "./EnrollButton";
import CourseContent from "./CourseContent";
import CourseProgress from "./CourseProgress";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const { id } = await params;
  const course = await prisma.course.findUnique({
    where: { id },
    include: {
      lectures: { orderBy: { orderIndex: "asc" } },
      resources: true,
      exams: {
        where: { isActive: true },
        orderBy: { scheduledAt: "asc" },
        include: {
          _count: { select: { questions: true } },
        },
      },
      _count: { select: { enrollments: true } },
    },
  });

  if (!course) redirect("/courses");

  const enrollment = await prisma.enrollment.findUnique({
    where: { userId_courseId: { userId: user.id, courseId: id } },
  });

  const isEnrolled = !!enrollment;

  const completions = isEnrolled
    ? await prisma.lessonCompletion.findMany({
        where: { userId: user.id, lectureId: { in: course.lectures.map(l => l.id) } },
        select: { lectureId: true, attended: true },
      })
    : [];

  const examAttempts = isEnrolled
    ? await prisma.examAttempt.findMany({
        where: {
          userId: user.id,
          examId: { in: course.exams.map(e => e.id) },
          status: "SUBMITTED",
        },
        select: {
          id: true,
          examId: true,
          score: true,
          submittedAt: true,
        },
        orderBy: { submittedAt: "desc" },
      })
    : [];

  const examResults = course.exams.map(exam => {
    const attempts = examAttempts.filter(a => a.examId === exam.id);
    const bestAttempt = attempts.length > 0
      ? attempts.reduce((best, a) => (a.score ?? 0) > (best.score ?? 0) ? a : best)
      : null;
    return {
      examId: exam.id,
      examTitle: exam.title,
      passingScore: exam.passingScore,
      bestScore: bestAttempt?.score ?? null,
      bestAttemptId: bestAttempt?.id ?? null,
      passed: bestAttempt ? (bestAttempt.score ?? 0) >= exam.passingScore : false,
    };
  });

  const attendedCount = completions.filter(c => c.attended).length;
  const totalLectures = course.lectures.length;

  const examsWithScores = examResults.filter(r => r.bestScore !== null);
  const totalScore = examsWithScores.length > 0
    ? Math.round(examsWithScores.reduce((sum, r) => sum + (r.bestScore ?? 0), 0) / examsWithScores.length)
    : null;
  const allExamsPassed = examResults.length > 0 && examResults.every(r => r.passed);
  const allAttended = totalLectures > 0 && attendedCount === totalLectures;
  const courseCompleted = allExamsPassed && allAttended;

  const passingAttemptId = allExamsPassed
    ? examResults.find(r => r.bestAttemptId)?.bestAttemptId ?? null
    : null;

  return (
    <div>
      {/* Back link + enrollment bar */}
      <div className="max-w-7xl mx-auto mb-4 flex items-center justify-between">
        <Link href="/courses" className="text-xs text-zinc-500 hover:text-[#40BF93] flex items-center gap-1 transition">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Courses
        </Link>
        <div className="flex items-center gap-3">
          <span className="text-xs text-zinc-400">Semester {course.semester}</span>
          <span className="text-xs text-zinc-300">|</span>
          <span className="text-xs text-zinc-400">{course._count.enrollments} students</span>
          {!isEnrolled && (
            <EnrollButton courseId={id} price={course.price} />
          )}
          {isEnrolled && (
            <span className="text-xs text-[#40BF93] font-medium flex items-center gap-1 bg-[#E0F2F1] px-3 py-1.5 rounded-full">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Enrolled
            </span>
          )}
        </div>
      </div>

      {/* Main course content — Zad Academy style */}
      <CourseContent
        courseTitle={course.title}
        courseDescription={course.description}
        lectures={course.lectures}
        resources={course.resources}
        completions={completions}
        isEnrolled={isEnrolled}
      />

      {/* Progress + Exams Section */}
      {isEnrolled && (
        <div className="max-w-7xl mx-auto mt-6 lg:pl-[280px]">
          <CourseProgress
            courseTitle={course.title}
            attendedCount={attendedCount}
            totalLectures={totalLectures}
            examResults={examResults}
            totalScore={totalScore}
            courseCompleted={courseCompleted}
            passingAttemptId={passingAttemptId}
          />
        </div>
      )}

      {/* Exams List (for taking exams) */}
      {course.exams.length > 0 && (
        <div className="max-w-7xl mx-auto mt-6 lg:pl-[280px]">
          <div className="bg-white rounded-xl border border-zinc-200">
            <div className="px-5 py-3 border-b border-zinc-200 bg-[#FCE4EC]">
              <h2 className="text-sm font-semibold text-zinc-900">Exams</h2>
            </div>
            <div className="divide-y divide-zinc-100">
              {course.exams.map((exam) => {
                const result = examResults.find(r => r.examId === exam.id);
                return (
                  <Link
                    key={exam.id}
                    href={`/exams/${exam.id}`}
                    className="flex items-center justify-between px-5 py-4 hover:bg-zinc-50 transition"
                  >
                    <div>
                      <h3 className="text-sm font-medium text-zinc-900">{exam.title}</h3>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        {new Date(exam.scheduledAt).toLocaleDateString("en-US", {
                          weekday: "short", month: "short", day: "numeric",
                          hour: "2-digit", minute: "2-digit",
                        })}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      {result?.bestScore !== null && result?.bestScore !== undefined && (
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                          result.passed ? "bg-[#E0F2F1] text-[#10B981]" : "bg-red-50 text-red-500"
                        }`}>
                          {result.bestScore}%
                        </span>
                      )}
                      <span className="text-xs text-zinc-400">{exam.duration} min</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
