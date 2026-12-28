export const instant = false;
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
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
      course: { select: { title: true } },
      questions: { orderBy: { orderIndex: "asc" } },
    },
  });

  if (!exam) redirect("/calendar");

  const existingAttempt = await prisma.examAttempt.findUnique({
    where: { userId_examId: { userId: user.id, examId: id } },
    include: { answers: true },
  });

  const now = new Date();
  const examStartable = now >= exam.scheduledAt;
  const alreadySubmitted =
    existingAttempt && existingAttempt.status !== "IN_PROGRESS";

  if (alreadySubmitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-10">
          <div
            className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
              (existingAttempt.score ?? 0) >= exam.passingScore
                ? "bg-green-100"
                : "bg-red-100"
            }`}
          >
            <span className="text-3xl">
              {(existingAttempt.score ?? 0) >= exam.passingScore ? "🎉" : "📝"}
            </span>
          </div>
          <h1 className="text-2xl font-bold mb-2">Exam Completed</h1>
          <p className="text-gray-500 mb-4">
            {exam.title} &middot; {exam.course.title}
          </p>
          <div className="text-5xl font-bold mb-2">
            <span
              className={
                (existingAttempt.score ?? 0) >= exam.passingScore
                  ? "text-green-600"
                  : "text-red-500"
              }
            >
              {existingAttempt.score}%
            </span>
          </div>
          <p className="text-gray-500">
            Passing score: {exam.passingScore}% &middot;{" "}
            {(existingAttempt.score ?? 0) >= exam.passingScore
              ? "Passed"
              : "Not passed"}
          </p>
          {existingAttempt.flagged && (
            <div className="mt-4 bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
              This attempt was flagged for suspicious activity (
              {existingAttempt.tabSwitchCount} tab switches detected).
            </div>
          )}
        </div>
      </div>
    );
  }

  if (!examStartable) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-10">
          <h1 className="text-2xl font-bold mb-2">{exam.title}</h1>
          <p className="text-gray-500 mb-6">{exam.course.title}</p>
          <div className="text-lg text-gray-600">
            Exam starts on{" "}
            <span className="font-semibold">
              {exam.scheduledAt.toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
          <p className="mt-4 text-sm text-gray-400">
            Duration: {exam.duration} minutes &middot; {exam.questions.length}{" "}
            questions &middot; Passing: {exam.passingScore}%
          </p>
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
      courseTitle={exam.course.title}
      duration={exam.duration}
      questions={questions}
      hasExistingAttempt={!!existingAttempt}
    />
  );
}
