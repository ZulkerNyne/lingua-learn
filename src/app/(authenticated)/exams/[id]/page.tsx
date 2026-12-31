export const instant = false;
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import ExamClient from "./ExamClient";

export default async function ExamPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const { id } = await params;
  const exam = await prisma.exam.findUnique({
    where: { id },
    include: {
      course: { select: { id: true, title: true } },
      questions: { orderBy: { orderIndex: "asc" } },
    },
  });

  if (!exam) redirect("/dashboard");

  const existingAttempt = await prisma.examAttempt.findUnique({
    where: { userId_examId: { userId: user.id, examId: id } },
    include: { answers: true },
  });

  const now = new Date();
  const examStartable = now >= exam.scheduledAt;
  const alreadySubmitted =
    existingAttempt && existingAttempt.status !== "IN_PROGRESS";

  if (alreadySubmitted) {
    const passed = (existingAttempt.score ?? 0) >= exam.passingScore;
    return (
      <div className="max-w-lg mx-auto pt-16">
        <div className="bg-white rounded-2xl border border-purple-100 p-8 text-center shadow-sm">
          <div
            className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${
              passed ? "bg-success-light" : "bg-danger-light"
            }`}
          >
            <svg
              className={`w-8 h-8 ${passed ? "text-success" : "text-danger"}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {passed ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              )}
            </svg>
          </div>
          <h1 className="text-xl font-bold text-secondary mb-1">Exam Completed</h1>
          <p className="text-sm text-muted mb-6">
            {exam.title} &middot; {exam.course.title}
          </p>
          <div className="text-5xl font-bold mb-2">
            <span className={passed ? "text-success" : "text-danger"}>
              {existingAttempt.score}%
            </span>
          </div>
          <p className="text-sm text-muted">
            Passing: {exam.passingScore}% &middot;{" "}
            <span className={`font-medium ${passed ? "text-success" : "text-danger"}`}>
              {passed ? "Passed" : "Not passed"}
            </span>
          </p>
          {existingAttempt.flagged && (
            <div className="mt-5 flex items-center gap-2 bg-danger-light text-danger px-4 py-3 rounded-xl text-sm border border-red-200">
              <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              Flagged for suspicious activity ({existingAttempt.tabSwitchCount} tab switches)
            </div>
          )}
          <div className="flex items-center justify-center gap-3 mt-6">
            {passed && !existingAttempt.flagged && (
              <a
                href={`/api/certificates/${existingAttempt.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-primary text-white rounded-full text-sm font-medium hover:bg-primary-dark transition shadow-md shadow-primary/30 flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Certificate
              </a>
            )}
            <Link
              href={`/courses/${exam.courseId}`}
              className="px-5 py-2.5 bg-secondary text-white rounded-full text-sm font-medium hover:bg-secondary-light transition"
            >
              Back to Course
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!examStartable) {
    return (
      <div className="max-w-lg mx-auto pt-16">
        <div className="bg-white rounded-2xl border border-purple-100 p-8 text-center shadow-sm">
          <div className="w-16 h-16 bg-sky-light rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-sky" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-secondary mb-1">{exam.title}</h1>
          <p className="text-sm text-muted mb-6">{exam.course.title}</p>
          <p className="text-sm text-muted mb-2">Exam opens on</p>
          <p className="text-lg font-semibold text-secondary">
            {exam.scheduledAt.toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
          <div className="flex items-center justify-center gap-4 mt-5 text-xs text-muted">
            <span>{exam.duration} min</span>
            <span>&middot;</span>
            <span>{exam.questions.length} questions</span>
            <span>&middot;</span>
            <span>Pass: {exam.passingScore}%</span>
          </div>
          <Link
            href={`/courses/${exam.courseId}`}
            className="inline-block mt-6 px-5 py-2.5 bg-secondary text-white rounded-full text-sm font-medium hover:bg-secondary-light transition"
          >
            Back to Course
          </Link>
        </div>
      </div>
    );
  }

  const questions = exam.questions.map((q) => ({
    id: q.id,
    text: q.text,
    type: q.type,
    options: q.options as string[] | null,
    points: q.points,
    orderIndex: q.orderIndex,
  }));

  return (
    <ExamClient
      examId={id}
      examTitle={exam.title}
      courseId={exam.course.id}
      courseTitle={exam.course.title}
      duration={exam.duration}
      questions={questions}
      hasExistingAttempt={!!existingAttempt}
    />
  );
}
